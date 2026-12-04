"use client";

/**
 * Accès aux dossiers côté client.
 *  - SupabaseRepository : base Postgres + Storage, protégés par RLS.
 *  - LocalRepository    : mode démo sans backend (localStorage, fichiers en mémoire).
 */
import { createClient } from "@/lib/supabase/client";
import { STORAGE_BUCKET, isSupabaseConfigured } from "@/lib/supabase/config";
import type { Database } from "@/lib/supabase/database.types";
import { uid } from "@/lib/utils";
import { emptyDossierData } from "./defaults";
import type { Dossier, DossierFile, DossierSummary, FileCategory, FileKind } from "./types";

export interface UploadMeta {
  kind: FileKind;
  category: FileCategory;
}

export type DossierPatch = Partial<Pick<Dossier, "title" | "status" | "currentStep" | "data" | "generated">>;

export interface DossierRepository {
  readonly mode: "supabase" | "demo";
  list(): Promise<DossierSummary[]>;
  get(id: string): Promise<Dossier | null>;
  create(): Promise<Dossier>;
  update(id: string, patch: DossierPatch): Promise<void>;
  /** Crée une nouvelle version (copie données + textes, fichiers partagés) */
  duplicate(id: string): Promise<Dossier>;
  remove(id: string): Promise<void>;
  uploadFile(dossierId: string, file: File, meta: UploadMeta): Promise<DossierFile>;
  updateFile(file: DossierFile, meta: Partial<UploadMeta>): Promise<void>;
  deleteFile(file: DossierFile): Promise<void>;
}

type DossierRow = Database["public"]["Tables"]["dossiers"]["Row"];
type FileRow = Database["public"]["Tables"]["dossier_files"]["Row"];

function toSummary(d: Pick<Dossier, "id" | "title" | "version" | "status" | "currentStep" | "updatedAt" | "createdAt" | "parentId" | "data">): DossierSummary {
  const p = d.data.profile;
  return {
    id: d.id,
    title: d.title,
    version: d.version,
    status: d.status,
    currentStep: d.currentStep,
    updatedAt: d.updatedAt,
    createdAt: d.createdAt,
    parentId: d.parentId,
    personality: d.data.personality,
    athleteName: [p.firstName, p.lastName].filter(Boolean).join(" "),
    sport: p.sport,
  };
}

function safeName(name: string) {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .slice(-80);
}

// ---------------------------------------------------------------------------
// Supabase
// ---------------------------------------------------------------------------

class SupabaseRepository implements DossierRepository {
  readonly mode = "supabase" as const;
  private sb = createClient();

  private rowToDossier(row: DossierRow, files: DossierFile[] = []): Dossier {
    return {
      id: row.id,
      userId: row.user_id,
      title: row.title,
      version: row.version,
      parentId: row.parent_id,
      status: row.status,
      currentStep: row.current_step,
      data: { ...emptyDossierData(), ...row.data },
      generated: row.generated,
      files,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  private rowToFile(row: FileRow): DossierFile {
    return {
      id: row.id,
      dossierId: row.dossier_id,
      kind: row.kind,
      category: row.category,
      name: row.name,
      mimeType: row.mime_type,
      size: row.size,
      storagePath: row.storage_path,
      extractedText: row.extracted_text,
      createdAt: row.created_at,
    };
  }

  private async signFiles(files: DossierFile[]) {
    if (!files.length) return files;
    const { data } = await this.sb.storage
      .from(STORAGE_BUCKET)
      .createSignedUrls(files.map((f) => f.storagePath), 60 * 60);
    return files.map((f, i) => ({ ...f, previewUrl: data?.[i]?.signedUrl ?? undefined }));
  }

  async list() {
    const { data, error } = await this.sb
      .from("dossiers")
      .select("*")
      .order("updated_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((r) => toSummary(this.rowToDossier(r)));
  }

  async get(id: string) {
    const { data: row, error } = await this.sb.from("dossiers").select("*").eq("id", id).maybeSingle();
    if (error) throw error;
    if (!row) return null;
    const { data: fileRows } = await this.sb
      .from("dossier_files")
      .select("*")
      .eq("dossier_id", id)
      .order("created_at");
    const files = await this.signFiles((fileRows ?? []).map((r) => this.rowToFile(r)));
    return this.rowToDossier(row, files);
  }

  async create() {
    const { data, error } = await this.sb
      .from("dossiers")
      .insert({ data: emptyDossierData() })
      .select("*")
      .single();
    if (error) throw error;
    return this.rowToDossier(data);
  }

  async update(id: string, patch: DossierPatch) {
    const { error } = await this.sb
      .from("dossiers")
      .update({
        ...(patch.title !== undefined && { title: patch.title }),
        ...(patch.status !== undefined && { status: patch.status }),
        ...(patch.currentStep !== undefined && { current_step: patch.currentStep }),
        ...(patch.data !== undefined && { data: patch.data }),
        ...(patch.generated !== undefined && { generated: patch.generated }),
      })
      .eq("id", id);
    if (error) throw error;
  }

  async duplicate(id: string) {
    const source = await this.get(id);
    if (!source) throw new Error("Dossier introuvable");
    const rootId = source.parentId ?? source.id;
    const { data: siblings } = await this.sb
      .from("dossiers")
      .select("version")
      .or(`id.eq.${rootId},parent_id.eq.${rootId}`);
    const nextVersion = Math.max(1, ...(siblings ?? []).map((s) => s.version)) + 1;
    const { data, error } = await this.sb
      .from("dossiers")
      .insert({
        title: source.title,
        version: nextVersion,
        parent_id: rootId,
        status: source.generated ? "generated" : "draft",
        current_step: source.currentStep,
        data: source.data,
        generated: source.generated,
      })
      .select("*")
      .single();
    if (error) throw error;
    // Les fichiers Storage sont réutilisés : on duplique seulement les métadonnées
    // en pointant vers une copie du fichier (chemins uniques par dossier).
    const copies: DossierFile[] = [];
    for (const f of source.files) {
      const newPath = f.storagePath.replace(`/${source.id}/`, `/${data.id}/`);
      const { error: copyErr } = await this.sb.storage.from(STORAGE_BUCKET).copy(f.storagePath, newPath);
      if (copyErr) continue;
      const { data: fr } = await this.sb
        .from("dossier_files")
        .insert({
          dossier_id: data.id,
          kind: f.kind,
          category: f.category,
          name: f.name,
          mime_type: f.mimeType,
          size: f.size,
          storage_path: newPath,
          extracted_text: f.extractedText ?? null,
        })
        .select("*")
        .single();
      if (fr) copies.push(this.rowToFile(fr));
    }
    // Remapper la photo de couverture vers sa copie
    const coverIdx = source.files.findIndex((f) => f.id === source.data.coverPhotoId);
    if (coverIdx >= 0 && copies[coverIdx]) {
      await this.update(data.id, { data: { ...source.data, coverPhotoId: copies[coverIdx].id } });
    }
    return this.rowToDossier(data, copies);
  }

  async remove(id: string) {
    const { data: fileRows } = await this.sb.from("dossier_files").select("storage_path").eq("dossier_id", id);
    if (fileRows?.length) await this.sb.storage.from(STORAGE_BUCKET).remove(fileRows.map((f) => f.storage_path));
    const { error } = await this.sb.from("dossiers").delete().eq("id", id);
    if (error) throw error;
  }

  async uploadFile(dossierId: string, file: File, meta: UploadMeta) {
    const {
      data: { user },
    } = await this.sb.auth.getUser();
    if (!user) throw new Error("Session expirée, reconnecte-toi.");
    const path = `${user.id}/${dossierId}/${uid()}-${safeName(file.name)}`;
    const { error: upErr } = await this.sb.storage
      .from(STORAGE_BUCKET)
      .upload(path, file, { contentType: file.type || undefined, upsert: false });
    if (upErr) throw upErr;
    const { data: row, error } = await this.sb
      .from("dossier_files")
      .insert({
        dossier_id: dossierId,
        kind: meta.kind,
        category: meta.category,
        name: file.name,
        mime_type: file.type || "application/octet-stream",
        size: file.size,
        storage_path: path,
      })
      .select("*")
      .single();
    if (error) {
      await this.sb.storage.from(STORAGE_BUCKET).remove([path]);
      throw error;
    }
    const [signed] = await this.signFiles([this.rowToFile(row)]);
    return signed;
  }

  async updateFile(file: DossierFile, meta: Partial<UploadMeta>) {
    const { error } = await this.sb.from("dossier_files").update(meta).eq("id", file.id);
    if (error) throw error;
  }

  async deleteFile(file: DossierFile) {
    await this.sb.storage.from(STORAGE_BUCKET).remove([file.storagePath]);
    const { error } = await this.sb.from("dossier_files").delete().eq("id", file.id);
    if (error) throw error;
  }
}

// ---------------------------------------------------------------------------
// Mode démo (localStorage)
// ---------------------------------------------------------------------------

const LS_KEY = "sponsoring-ai:demo-dossiers";
/** Fichiers en mémoire pour la session (les blobs ne survivent pas au rechargement) */
const memoryFiles = new Map<string, DossierFile>();

class LocalRepository implements DossierRepository {
  readonly mode = "demo" as const;

  private readAll(): Dossier[] {
    try {
      return JSON.parse(localStorage.getItem(LS_KEY) ?? "[]") as Dossier[];
    } catch {
      return [];
    }
  }

  private writeAll(list: Dossier[]) {
    // On ne persiste pas les URLs blob
    const clean = list.map((d) => ({ ...d, files: d.files.map((f) => ({ ...f, previewUrl: undefined })) }));
    localStorage.setItem(LS_KEY, JSON.stringify(clean));
  }

  private hydrate(d: Dossier): Dossier {
    return {
      ...d,
      data: { ...emptyDossierData(), ...d.data },
      files: d.files.map((f) => memoryFiles.get(f.id) ?? f),
    };
  }

  async list() {
    return this.readAll()
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .map(toSummary);
  }

  async get(id: string) {
    const d = this.readAll().find((x) => x.id === id);
    return d ? this.hydrate(d) : null;
  }

  async create() {
    const now = new Date().toISOString();
    const d: Dossier = {
      id: uid(),
      userId: null,
      title: "Mon dossier de sponsoring",
      version: 1,
      parentId: null,
      status: "draft",
      currentStep: 0,
      data: emptyDossierData(),
      generated: null,
      files: [],
      createdAt: now,
      updatedAt: now,
    };
    this.writeAll([...this.readAll(), d]);
    return d;
  }

  async update(id: string, patch: DossierPatch) {
    this.writeAll(
      this.readAll().map((d) => (d.id === id ? { ...d, ...patch, updatedAt: new Date().toISOString() } : d))
    );
  }

  async duplicate(id: string) {
    const all = this.readAll();
    const src = all.find((d) => d.id === id);
    if (!src) throw new Error("Dossier introuvable");
    const rootId = src.parentId ?? src.id;
    const version = Math.max(...all.filter((d) => d.id === rootId || d.parentId === rootId).map((d) => d.version)) + 1;
    const now = new Date().toISOString();
    const copy: Dossier = { ...src, id: uid(), parentId: rootId, version, createdAt: now, updatedAt: now };
    this.writeAll([...all, copy]);
    return this.hydrate(copy);
  }

  async remove(id: string) {
    this.writeAll(this.readAll().filter((d) => d.id !== id));
  }

  async uploadFile(dossierId: string, file: File, meta: UploadMeta) {
    const url = URL.createObjectURL(file);
    const f: DossierFile = {
      id: uid(),
      dossierId,
      kind: meta.kind,
      category: meta.category,
      name: file.name,
      mimeType: file.type,
      size: file.size,
      storagePath: url,
      previewUrl: url,
      createdAt: new Date().toISOString(),
    };
    memoryFiles.set(f.id, f);
    this.writeAll(this.readAll().map((d) => (d.id === dossierId ? { ...d, files: [...d.files, f] } : d)));
    return f;
  }

  async updateFile(file: DossierFile, meta: Partial<UploadMeta>) {
    const m = memoryFiles.get(file.id);
    if (m) memoryFiles.set(file.id, { ...m, ...meta });
    this.writeAll(
      this.readAll().map((d) =>
        d.id === file.dossierId ? { ...d, files: d.files.map((f) => (f.id === file.id ? { ...f, ...meta } : f)) } : d
      )
    );
  }

  async deleteFile(file: DossierFile) {
    memoryFiles.delete(file.id);
    this.writeAll(
      this.readAll().map((d) =>
        d.id === file.dossierId ? { ...d, files: d.files.filter((f) => f.id !== file.id) } : d
      )
    );
  }
}

let repo: DossierRepository | null = null;
export function getRepository(): DossierRepository {
  if (!repo) repo = isSupabaseConfigured ? new SupabaseRepository() : new LocalRepository();
  return repo;
}

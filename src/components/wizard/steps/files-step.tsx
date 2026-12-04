"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import { FileText, ImagePlus, Loader2, Star, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FILE_CATEGORIES } from "@/lib/dossier/defaults";
import type { DocumentCategory, DossierFile, FileCategory, PhotoCategory } from "@/lib/dossier/types";
import type { UploadMeta } from "@/lib/dossier/repository";
import { cn } from "@/lib/utils";
import { Section, Tip } from "../field";
import { useWizard } from "../wizard-context";

const MAX_SIZE = 15 * 1024 * 1024;
const ACCEPT = {
  "image/*": [".jpg", ".jpeg", ".png", ".webp", ".heic", ".svg"],
  "application/pdf": [".pdf"],
  "text/plain": [".txt"],
  "text/markdown": [".md"],
  "text/csv": [".csv"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
};

/** Devine la catégorie depuis le nom du fichier (l'athlète peut corriger) */
function guessMeta(file: File, photoCount: number): UploadMeta {
  const n = file.name.toLowerCase();
  if (file.type.startsWith("image/")) {
    let category: PhotoCategory = photoCount === 0 ? "portrait" : "action";
    if (/logo/.test(n) || file.type === "image/svg+xml") category = "logo";
    else if (/portrait|profil|headshot/.test(n)) category = "portrait";
    else if (/life|style|perso|quotidien/.test(n)) category = "lifestyle";
    else if (/action|course|race|match|compet/.test(n)) category = "action";
    return { kind: "photo", category };
  }
  let category: DocumentCategory = "autre";
  if (/palmar|titre/.test(n)) category = "palmares";
  else if (/r[ée]sultat|classement|result/.test(n)) category = "resultats";
  else if (/bio|cv|pr[ée]sentation/.test(n)) category = "bio";
  else if (/stat|audience|insight/.test(n)) category = "stats";
  else if (/t[ée]moignage|avis|review/.test(n)) category = "temoignages";
  return { kind: "document", category };
}

function formatSize(bytes: number) {
  if (bytes < 1024) return "< 1 Ko";
  return bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} Ko` : `${(bytes / 1024 / 1024).toFixed(1)} Mo`;
}

export function FilesStep() {
  const { dossier, addFiles, updateFile, removeFile, updateData, uploading } = useWizard();
  const photos = dossier.files.filter((f) => f.kind === "photo");
  const docs = dossier.files.filter((f) => f.kind === "document");

  const onDrop = useCallback(
    (accepted: File[], rejected: FileRejection[]) => {
      rejected.forEach((r) =>
        toast.error(`« ${r.file.name} » refusé`, {
          description: r.errors[0]?.code === "file-too-large" ? "15 Mo maximum par fichier." : "Format non pris en charge.",
        })
      );
      let photoCount = photos.length;
      const items = accepted.map((file) => {
        const meta = guessMeta(file, photoCount);
        if (meta.kind === "photo") photoCount++;
        return { file, meta };
      });
      if (items.length) void addFiles(items);
    },
    [addFiles, photos.length]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: ACCEPT,
    maxSize: MAX_SIZE,
    noClick: false,
  });

  return (
    <div className="space-y-6">
      <div
        {...getRootProps()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-all",
          isDragActive ? "border-brand bg-brand/5 scale-[1.01]" : "border-border hover:border-brand/50 hover:bg-accent/50 bg-card"
        )}
      >
        <input {...getInputProps()} aria-label="Ajouter des fichiers" />
        <div className="bg-brand/10 text-brand mb-4 flex size-14 items-center justify-center rounded-2xl">
          {uploading > 0 ? <Loader2 className="size-7 animate-spin" /> : <UploadCloud className="size-7" />}
        </div>
        <p className="text-base font-semibold">
          {uploading > 0
            ? `Envoi de ${uploading} fichier${uploading > 1 ? "s" : ""}…`
            : isDragActive
              ? "Lâche tes fichiers ici"
              : "Glisse tes photos et documents ici"}
        </p>
        <p className="text-muted-foreground mt-1 text-sm">ou clique pour parcourir · JPG, PNG, PDF, DOCX, TXT · 15 Mo max</p>
        <Button type="button" variant="outline" className="mt-5" onClick={(e) => (e.stopPropagation(), open())}>
          <ImagePlus /> Choisir des fichiers
        </Button>
      </div>

      <Section
        title={`Photos (${photos.length})`}
        description="Idéalement : 1 portrait, 2–3 photos d'action, 1 photo lifestyle. Clique sur l'étoile pour choisir la couverture."
      >
        {photos.length === 0 ? (
          <p className="text-muted-foreground text-sm">Aucune photo pour l&apos;instant.</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map((f) => (
              <PhotoCard
                key={f.id}
                file={f}
                isCover={dossier.data.coverPhotoId === f.id}
                onCover={() => updateData((d) => ({ ...d, coverPhotoId: f.id }))}
                onCategory={(category) => updateFile(f, { category })}
                onRemove={() => removeFile(f)}
              />
            ))}
          </ul>
        )}
      </Section>

      <Section
        title={`Documents (${docs.length})`}
        description="Bio, palmarès, CV sportif, résultats, captures de stats, témoignages… On en garde le meilleur pour ton dossier."
      >
        {docs.length === 0 ? (
          <p className="text-muted-foreground text-sm">Aucun document pour l&apos;instant.</p>
        ) : (
          <ul className="divide-y rounded-xl border">
            {docs.map((f) => (
              <li key={f.id} className="flex items-center gap-3 p-3">
                <span className="bg-secondary flex size-10 shrink-0 items-center justify-center rounded-lg">
                  <FileText className="text-muted-foreground size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{f.name}</p>
                  <p className="text-muted-foreground text-xs">{formatSize(f.size)}</p>
                </div>
                <CategorySelect kind="document" value={f.category} onChange={(category) => updateFile(f, { category })} />
                <Button variant="ghost" size="icon" aria-label={`Supprimer ${f.name}`} onClick={() => removeFile(f)}>
                  <Trash2 />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section
        title="Pas de document sous la main ?"
        description="Colle ou tape ici ton palmarès, tes meilleurs résultats ou quelques mots sur toi. Même en vrac : on s'occupe de la mise en forme."
      >
        <Textarea
          rows={6}
          placeholder={"2025 : 3e Championnats de Suisse de trail long\n2024 : Vainqueur d’un trail de 55 km en Valais\nJe cours depuis 8 ans, coach en parallèle…"}
          value={dossier.data.notes}
          onChange={(e) => updateData((d) => ({ ...d, notes: e.target.value }))}
        />
      </Section>

      <Tip>Des photos nettes et lumineuses font toute la différence. Une photo en format paysage fonctionne le mieux en couverture.</Tip>
    </div>
  );
}

function CategorySelect({
  kind,
  value,
  onChange,
}: {
  kind: "photo" | "document";
  value: FileCategory;
  onChange: (v: FileCategory) => void;
}) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as FileCategory)}>
      <SelectTrigger className="h-8 w-[130px] text-xs" aria-label="Catégorie">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {(Object.entries(FILE_CATEGORIES) as [FileCategory, (typeof FILE_CATEGORIES)[FileCategory]][])
          .filter(([, c]) => c.kind === kind)
          .map(([k, c]) => (
            <SelectItem key={k} value={k} className="text-xs">
              {c.label}
            </SelectItem>
          ))}
      </SelectContent>
    </Select>
  );
}

function PhotoCard({
  file,
  isCover,
  onCover,
  onCategory,
  onRemove,
}: {
  file: DossierFile;
  isCover: boolean;
  onCover: () => void;
  onCategory: (c: FileCategory) => void;
  onRemove: () => void;
}) {
  return (
    <li className={cn("group overflow-hidden rounded-xl border bg-card", isCover && "ring-brand ring-2")}>
      <div className="bg-secondary relative aspect-[4/3]">
        {file.previewUrl ? (
          <img src={file.previewUrl} alt={file.name} className="h-full w-full object-cover" />
        ) : (
          <div className="text-muted-foreground flex h-full items-center justify-center text-xs">Aperçu indisponible</div>
        )}
        <div className="absolute top-2 right-2 flex gap-1">
          <Button
            type="button"
            size="icon"
            variant="secondary"
            className={cn("size-8 shadow", isCover && "bg-brand text-brand-foreground hover:bg-brand/90")}
            aria-label={isCover ? "Photo de couverture" : "Utiliser en couverture"}
            aria-pressed={isCover}
            onClick={onCover}
            disabled={file.category === "logo"}
          >
            <Star className={cn(isCover && "fill-current")} />
          </Button>
          <Button type="button" size="icon" variant="secondary" className="size-8 shadow" aria-label="Supprimer" onClick={onRemove}>
            <Trash2 />
          </Button>
        </div>
        {isCover && (
          <span className="bg-brand text-brand-foreground absolute bottom-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold">
            Couverture
          </span>
        )}
      </div>
      <div className="p-2">
        <CategorySelect kind="photo" value={file.category} onChange={onCategory} />
      </div>
    </li>
  );
}

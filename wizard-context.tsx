"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { toast } from "sonner";
import { useAutosave, type SaveStatus } from "@/hooks/use-autosave";
import { getRepository, type UploadMeta } from "@/lib/dossier/repository";
import type { Dossier, DossierData, DossierFile } from "@/lib/dossier/types";
import { validateStep, type StepErrors } from "@/lib/dossier/validation";
import { WIZARD_STEPS } from "./steps-config";

interface WizardContextValue {
  dossier: Dossier;
  step: number;
  errors: StepErrors;
  showErrors: boolean;
  saveStatus: SaveStatus;
  lastSavedAt: Date | null;
  mode: "supabase" | "demo";
  updateData: (updater: (d: DossierData) => DossierData) => void;
  setTitle: (title: string) => void;
  goTo: (step: number) => void;
  next: () => void;
  prev: () => void;
  canAccess: (step: number) => boolean;
  addFiles: (files: { file: File; meta: UploadMeta }[]) => Promise<void>;
  updateFile: (file: DossierFile, meta: Partial<UploadMeta>) => Promise<void>;
  removeFile: (file: DossierFile) => Promise<void>;
  uploading: number;
}

const WizardContext = createContext<WizardContextValue | null>(null);

export function useWizard() {
  const ctx = useContext(WizardContext);
  if (!ctx) throw new Error("useWizard doit être utilisé dans <WizardProvider>");
  return ctx;
}

export function WizardProvider({ initial, children }: { initial: Dossier; children: React.ReactNode }) {
  const repo = getRepository();
  const [dossier, setDossier] = useState<Dossier>(initial);
  const [step, setStep] = useState(Math.min(initial.currentStep, WIZARD_STEPS.length - 1));
  const [showErrors, setShowErrors] = useState(false);
  const [uploading, setUploading] = useState(0);

  // Ce qui est autosauvegardé : données du wizard, titre, étape courante
  const persisted = useMemo(
    () => ({ data: dossier.data, title: dossier.title, currentStep: step }),
    [dossier.data, dossier.title, step]
  );
  const { status: saveStatus, lastSavedAt } = useAutosave(persisted, (v) => repo.update(dossier.id, v));

  const errors = useMemo(() => validateStep(step, dossier), [step, dossier]);

  const updateData = useCallback((updater: (d: DossierData) => DossierData) => {
    setDossier((d) => ({ ...d, data: updater(d.data) }));
  }, []);

  const setTitle = useCallback((title: string) => setDossier((d) => ({ ...d, title })), []);

  const canAccess = useCallback(
    (target: number) => {
      for (let i = 0; i < target; i++) {
        if (Object.keys(validateStep(i, dossier)).length) return false;
      }
      return true;
    },
    [dossier]
  );

  const goTo = useCallback(
    (target: number) => {
      if (target < 0 || target >= WIZARD_STEPS.length) return;
      if (target > step && !canAccess(target)) {
        setShowErrors(true);
        toast.error("Il manque quelques infos avant de continuer.");
        return;
      }
      setShowErrors(false);
      setStep(target);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [step, canAccess]
  );

  const next = useCallback(() => goTo(step + 1), [goTo, step]);
  const prev = useCallback(() => goTo(step - 1), [goTo, step]);

  const addFiles = useCallback(
    async (items: { file: File; meta: UploadMeta }[]) => {
      setUploading((n) => n + items.length);
      await Promise.all(
        items.map(async ({ file, meta }) => {
          try {
            const uploaded = await repo.uploadFile(dossier.id, file, meta);
            setDossier((d) => {
              const files = [...d.files, uploaded];
              // Première photo portrait/action = couverture par défaut
              const coverPhotoId =
                d.data.coverPhotoId ?? (uploaded.kind === "photo" && uploaded.category !== "logo" ? uploaded.id : null);
              return { ...d, files, data: { ...d.data, coverPhotoId } };
            });
          } catch (e) {
            console.error(e);
            toast.error(`Échec de l'envoi de « ${file.name} »`, {
              description: e instanceof Error ? e.message : undefined,
            });
          } finally {
            setUploading((n) => n - 1);
          }
        })
      );
    },
    [repo, dossier.id]
  );

  const updateFile = useCallback(
    async (file: DossierFile, meta: Partial<UploadMeta>) => {
      setDossier((d) => ({ ...d, files: d.files.map((f) => (f.id === file.id ? { ...f, ...meta } : f)) }));
      try {
        await repo.updateFile(file, meta);
      } catch {
        toast.error("Impossible de mettre à jour le fichier");
      }
    },
    [repo]
  );

  const removeFile = useCallback(
    async (file: DossierFile) => {
      setDossier((d) => {
        const files = d.files.filter((f) => f.id !== file.id);
        const coverPhotoId =
          d.data.coverPhotoId === file.id
            ? (files.find((f) => f.kind === "photo" && f.category !== "logo")?.id ?? null)
            : d.data.coverPhotoId;
        return { ...d, files, data: { ...d.data, coverPhotoId } };
      });
      try {
        await repo.deleteFile(file);
      } catch {
        toast.error("Impossible de supprimer le fichier");
      }
    },
    [repo]
  );

  const value: WizardContextValue = {
    dossier,
    step,
    errors,
    showErrors,
    saveStatus,
    lastSavedAt,
    mode: repo.mode,
    updateData,
    setTitle,
    goTo,
    next,
    prev,
    canAccess,
    addFiles,
    updateFile,
    removeFile,
    uploading,
  };

  return <WizardContext.Provider value={value}>{children}</WizardContext.Provider>;
}

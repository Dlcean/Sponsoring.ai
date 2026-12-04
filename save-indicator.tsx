"use client";

import { AlertCircle, Check, CloudUpload, Loader2 } from "lucide-react";
import { useWizard } from "./wizard-context";

export function SaveIndicator() {
  const { saveStatus, mode } = useWizard();
  const suffix = mode === "demo" ? " (local)" : "";
  const map = {
    idle: { icon: Check, text: "Brouillon enregistré", cls: "text-muted-foreground" },
    pending: { icon: CloudUpload, text: "Modifications…", cls: "text-muted-foreground" },
    saving: { icon: Loader2, text: "Enregistrement…", cls: "text-muted-foreground [&>svg]:animate-spin" },
    saved: { icon: Check, text: "Enregistré", cls: "text-success" },
    error: { icon: AlertCircle, text: "Non enregistré, nouvel essai…", cls: "text-destructive" },
  }[saveStatus];
  const Icon = map.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${map.cls}`} aria-live="polite">
      <Icon className="size-3.5" />
      <span className="hidden sm:inline">
        {map.text}
        {suffix}
      </span>
    </span>
  );
}

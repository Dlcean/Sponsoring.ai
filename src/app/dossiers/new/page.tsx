"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { getRepository } from "@/lib/dossier/repository";

export default function NewDossierPage() {
  const router = useRouter();
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    getRepository()
      .create()
      .then((d) => router.replace(`/dossiers/${d.id}`))
      .catch((e) => {
        toast.error("Impossible de créer le dossier", { description: e.message });
        router.replace("/dashboard");
      });
  }, [router]);

  return (
    <div className="text-muted-foreground flex min-h-dvh items-center justify-center gap-2 text-sm">
      <Loader2 className="size-4 animate-spin" /> Préparation de ton dossier…
    </div>
  );
}

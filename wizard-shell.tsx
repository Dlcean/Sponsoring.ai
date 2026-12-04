"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { SaveIndicator } from "./save-indicator";
import { Stepper } from "./stepper";
import { LivePreview } from "./live-preview";
import { WIZARD_STEPS } from "./steps-config";
import { useWizard } from "./wizard-context";
import { ProfileStep } from "./steps/profile-step";
import { FilesStep } from "./steps/files-step";
import { PackagesStep } from "./steps/packages-step";
import { GenerateStep } from "./steps/generate-step";
import { ExportStep } from "./steps/export-step";

const STEP_COMPONENTS = [ProfileStep, FilesStep, PackagesStep, GenerateStep, ExportStep];

export function WizardShell() {
  const { step, next, prev, mode, uploading } = useWizard();
  const current = WIZARD_STEPS[step];
  const StepComponent = STEP_COMPONENTS[step];
  const isLast = step === WIZARD_STEPS.length - 1;

  return (
    <div
      className="min-h-dvh"
      style={{ background: "radial-gradient(ellipse at top, color-mix(in oklab, var(--brand) 7%, transparent), transparent 55%)" }}
    >
      <header className="bg-background/80 sticky top-0 z-30 border-b backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" aria-label="Retour à mes dossiers">
              <Link href="/dashboard">
                <ChevronLeft />
              </Link>
            </Button>
            <Logo />
          </div>
          <div className="flex items-center gap-3">
            {mode === "demo" && (
              <span className="hidden rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800 sm:inline">
                Mode démo
              </span>
            )}
            <SaveIndicator />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-6 pb-32 lg:pb-16">
        <Stepper />

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <main>
            <div className="mb-6">
              <h1 className="text-2xl font-bold sm:text-3xl">{current.title}</h1>
              <p className="text-muted-foreground mt-1.5">{current.subtitle}</p>
            </div>
            <div key={current.id} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <StepComponent />
            </div>

            {/* Navigation (desktop) */}
            <div className="mt-8 hidden items-center justify-between lg:flex">
              <Button variant="ghost" onClick={prev} disabled={step === 0}>
                <ArrowLeft /> Précédent
              </Button>
              {!isLast && (
                <Button variant="brand" size="lg" onClick={next} disabled={uploading > 0}>
                  {step === WIZARD_STEPS.length - 2 ? "Passer à l'export" : "Continuer"} <ArrowRight />
                </Button>
              )}
            </div>
          </main>

          <aside className="hidden lg:block">
            <div className="sticky top-20">
              <LivePreview />
            </div>
          </aside>
        </div>
      </div>

      {/* Navigation (mobile) */}
      <nav className="bg-background/95 fixed inset-x-0 bottom-0 z-30 border-t px-4 py-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-6xl gap-3">
          <Button variant="outline" size="lg" onClick={prev} disabled={step === 0} aria-label="Étape précédente">
            <ArrowLeft />
          </Button>
          {!isLast && (
            <Button variant="brand" size="lg" className="flex-1" onClick={next} disabled={uploading > 0}>
              Continuer <ArrowRight />
            </Button>
          )}
        </div>
      </nav>
    </div>
  );
}

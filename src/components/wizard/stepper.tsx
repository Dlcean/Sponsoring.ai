"use client";

import { Check } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { WIZARD_STEPS } from "./steps-config";
import { useWizard } from "./wizard-context";

export function Stepper() {
  const { step, goTo, canAccess } = useWizard();
  const pct = Math.round(((step + 1) / WIZARD_STEPS.length) * 100);
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-muted-foreground">
          Étape {step + 1} sur {WIZARD_STEPS.length}
        </span>
        <span className="text-brand">{pct} %</span>
      </div>
      <Progress value={pct} aria-label="Progression du dossier" />
      <ol className="grid grid-cols-5 gap-1">
        {WIZARD_STEPS.map((s, i) => {
          const done = i < step;
          const current = i === step;
          const reachable = i <= step || canAccess(i);
          const Icon = s.icon;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => goTo(i)}
                disabled={!reachable}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "group flex w-full flex-col items-center gap-1.5 rounded-lg px-1 py-2 text-center transition-colors",
                  reachable ? "hover:bg-accent cursor-pointer" : "cursor-not-allowed opacity-50"
                )}
              >
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full border text-xs transition-all",
                    current && "border-brand bg-brand text-brand-foreground ring-brand/20 ring-4",
                    done && "border-foreground bg-foreground text-background",
                    !current && !done && "bg-background text-muted-foreground"
                  )}
                >
                  {done ? <Check className="size-4" /> : <Icon className="size-4" />}
                </span>
                <span
                  className={cn(
                    "text-[11px] leading-tight font-medium sm:text-xs",
                    current ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {s.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

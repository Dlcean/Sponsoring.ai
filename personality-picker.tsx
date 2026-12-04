"use client";

import { Check } from "lucide-react";
import { PERSONALITY_LIST, type PersonalityId } from "@/lib/personalities";
import { cn } from "@/lib/utils";

export function PersonalityPicker({
  value,
  onChange,
  invalid,
}: {
  value: PersonalityId | null;
  onChange: (id: PersonalityId) => void;
  invalid?: boolean;
}) {
  return (
    <div role="radiogroup" aria-label="Style du dossier" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {PERSONALITY_LIST.map((p) => {
        const selected = value === p.id;
        const c = p.palette;
        return (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(p.id)}
            className={cn(
              "group relative overflow-hidden rounded-xl border-2 text-left transition-all hover:-translate-y-0.5 hover:shadow-md",
              selected ? "border-brand ring-brand/15 shadow-md ring-4" : invalid ? "border-destructive/50" : "border-border"
            )}
          >
            {/* Bandeau aperçu style */}
            <div className="relative flex h-24 items-end p-3" style={{ background: c.background, color: c.text }}>
              <div className="absolute top-3 right-3 flex gap-1">
                {[c.primary, c.accent, c.surface].map((col) => (
                  <span key={col} className="size-3.5 rounded-full ring-1 ring-black/10" style={{ background: col }} />
                ))}
              </div>
              <div className="absolute top-3 left-3 h-1 w-8" style={{ background: c.primary, borderRadius: p.layout.radius }} />
              <span
                className="text-2xl leading-none"
                style={{
                  fontFamily: p.fonts.headingVar,
                  textTransform: p.fonts.headingUppercase ? "uppercase" : "none",
                  fontStyle: p.id === "elegant" ? "italic" : undefined,
                }}
              >
                {p.label.split(" & ")[0]}
              </span>
            </div>
            <div className="bg-card p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">
                  {p.emoji} {p.label}
                </span>
                <span
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                    selected ? "border-brand bg-brand text-brand-foreground" : "bg-background"
                  )}
                >
                  {selected && <Check className="size-3" />}
                </span>
              </div>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{p.description}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

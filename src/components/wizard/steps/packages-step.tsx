"use client";

import { useState } from "react";
import { Crown, Plus, RotateCcw, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BENEFIT_SUGGESTIONS, defaultPackages } from "@/lib/dossier/defaults";
import type { SponsorPackage } from "@/lib/dossier/types";
import { cn, formatPrice, uid } from "@/lib/utils";
import { Tip } from "../field";
import { useWizard } from "../wizard-context";

const MAX_PACKAGES = 5;
const PERIODS: SponsorPackage["period"][] = ["saison", "an", "mois", "événement"];
const NEW_NAMES = ["Partenaire", "Premium", "Diamant", "Officiel", "Titre"];

export function PackagesStep() {
  const { dossier, updateData, errors, showErrors } = useWizard();
  const { packages, currency } = dossier.data;

  const setPackages = (fn: (p: SponsorPackage[]) => SponsorPackage[]) =>
    updateData((d) => ({ ...d, packages: fn(d.packages) }));
  const patch = (id: string, p: Partial<SponsorPackage>) =>
    setPackages((list) => list.map((x) => (x.id === id ? { ...x, ...p } : x)));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Devise</span>
          <Select
            value={currency}
            onValueChange={(v) => updateData((d) => ({ ...d, currency: v as typeof currency }))}
          >
            <SelectTrigger className="h-8 w-24" aria-label="Devise">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(["CHF", "EUR", "USD", "CAD"] as const).map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setPackages(() => defaultPackages(dossier.data.profile.level))}
        >
          <RotateCcw /> Revenir aux packages suggérés
        </Button>
      </div>

      {showErrors && errors.packages && <p className="text-destructive text-sm">{errors.packages}</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {packages.map((pkg, i) => (
          <PackageCard
            key={pkg.id}
            pkg={pkg}
            currency={currency}
            error={showErrors ? (errors[`packages.${i}.name`] ?? errors[`packages.${i}.benefits`]) : undefined}
            canDelete={packages.length > 1}
            onChange={(p) => patch(pkg.id, p)}
            onHighlight={() =>
              setPackages((list) => list.map((x) => ({ ...x, highlighted: x.id === pkg.id ? !x.highlighted : false })))
            }
            onDelete={() => setPackages((list) => list.filter((x) => x.id !== pkg.id))}
          />
        ))}

        {packages.length < MAX_PACKAGES && (
          <button
            type="button"
            onClick={() =>
              setPackages((list) => [
                ...list,
                {
                  id: uid(),
                  name: NEW_NAMES[list.length % NEW_NAMES.length],
                  price: (list.at(-1)?.price ?? 1000) * 1.5,
                  period: "saison",
                  highlighted: false,
                  benefits: [{ id: uid(), label: "Mention du partenaire sur les réseaux" }],
                },
              ])
            }
            className="text-muted-foreground hover:border-brand/50 hover:text-foreground flex min-h-48 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed transition-colors"
          >
            <Plus className="size-6" />
            <span className="text-sm font-medium">Ajouter un package</span>
          </button>
        )}
      </div>

      <Tip>
        3 ou 4 niveaux, c&apos;est idéal. Mets en avant (couronne) celui que tu veux vraiment vendre : c&apos;est souvent celui du milieu.
      </Tip>
    </div>
  );
}

function PackageCard({
  pkg,
  currency,
  error,
  canDelete,
  onChange,
  onHighlight,
  onDelete,
}: {
  pkg: SponsorPackage;
  currency: string;
  error?: string;
  canDelete: boolean;
  onChange: (p: Partial<SponsorPackage>) => void;
  onHighlight: () => void;
  onDelete: () => void;
}) {
  const [draft, setDraft] = useState("");
  const existing = new Set(pkg.benefits.map((b) => b.label));
  const suggestions = BENEFIT_SUGGESTIONS.filter((s) => !existing.has(s)).slice(0, 4);

  const addBenefit = (label: string) => {
    const l = label.trim();
    if (!l) return;
    onChange({ benefits: [...pkg.benefits, { id: uid(), label: l }] });
    setDraft("");
  };

  return (
    <div
      className={cn(
        "bg-card relative flex flex-col rounded-2xl border-2 p-5 shadow-xs transition-colors",
        pkg.highlighted ? "border-brand" : "border-border",
        error && "border-destructive/50"
      )}
    >
      {pkg.highlighted && (
        <span className="bg-brand text-brand-foreground absolute -top-3 left-5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
          Recommandé
        </span>
      )}

      <div className="flex items-center gap-2">
        <Input
          aria-label="Nom du package"
          value={pkg.name}
          onChange={(e) => onChange({ name: e.target.value })}
          className="h-9 border-transparent px-1 text-lg font-bold bg-transparent shadow-none hover:border-input focus-visible:border-ring"
        />
        <Button
          variant="ghost"
          size="icon"
          aria-label="Mettre en avant"
          aria-pressed={pkg.highlighted}
          onClick={onHighlight}
          className={cn(pkg.highlighted && "text-brand")}
        >
          <Crown className={cn(pkg.highlighted && "fill-current")} />
        </Button>
        {canDelete && (
          <Button variant="ghost" size="icon" aria-label={`Supprimer le package ${pkg.name}`} onClick={onDelete}>
            <Trash2 />
          </Button>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            aria-label="Montant"
            type="number"
            inputMode="numeric"
            min={0}
            step={50}
            value={Number.isFinite(pkg.price) ? pkg.price : ""}
            onChange={(e) => onChange({ price: e.target.value === "" ? 0 : Number(e.target.value) })}
            className="pr-14 text-base font-semibold"
          />
          <span className="text-muted-foreground pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-xs">
            {currency}
          </span>
        </div>
        <span className="text-muted-foreground text-sm">/</span>
        <Select value={pkg.period} onValueChange={(v) => onChange({ period: v as SponsorPackage["period"] })}>
          <SelectTrigger className="w-32" aria-label="Période">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PERIODS.map((p) => (
              <SelectItem key={p} value={p}>
                {p}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <p className="text-muted-foreground mt-1 text-xs">
        Affiché : {formatPrice(pkg.price, currency)} / {pkg.period}
      </p>

      <ul className="mt-4 space-y-1.5">
        {pkg.benefits.map((b) => (
          <li key={b.id} className="group flex items-center gap-2">
            <span className="bg-brand size-1.5 shrink-0 rounded-full" />
            <Input
              aria-label="Contrepartie"
              value={b.label}
              onChange={(e) =>
                onChange({ benefits: pkg.benefits.map((x) => (x.id === b.id ? { ...x, label: e.target.value } : x)) })
              }
              className="h-8 border-transparent px-1 text-sm bg-transparent shadow-none hover:border-input focus-visible:border-ring"
            />
            <Button
              variant="ghost"
              size="icon"
              className="size-7 opacity-60 group-hover:opacity-100"
              aria-label={`Retirer ${b.label}`}
              onClick={() => onChange({ benefits: pkg.benefits.filter((x) => x.id !== b.id) })}
            >
              <X className="size-3.5" />
            </Button>
          </li>
        ))}
      </ul>

      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          addBenefit(draft);
        }}
      >
        <Input
          placeholder="Ajouter une contrepartie…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="h-8 text-sm"
          aria-label="Nouvelle contrepartie"
        />
        <Button type="submit" size="sm" variant="secondary" disabled={!draft.trim()}>
          <Plus />
        </Button>
      </form>

      {suggestions.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addBenefit(s)}
              className="hover:border-brand/50 hover:bg-brand/5 text-muted-foreground hover:text-foreground rounded-full border px-2.5 py-1 text-[11px] transition-colors"
            >
              + {s}
            </button>
          ))}
        </div>
      )}

      {error && <p className="text-destructive mt-3 text-xs font-medium">{error}</p>}
    </div>
  );
}

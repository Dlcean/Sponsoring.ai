"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LEVEL_OPTIONS, SOCIAL_PLATFORMS, SPORT_SUGGESTIONS, defaultPackages } from "@/lib/dossier/defaults";
import type { AthleteLevel, AthleteProfile, SocialAccount, SocialPlatform } from "@/lib/dossier/types";
import { cn, formatNumber, uid } from "@/lib/utils";
import { Field, Section, Tip } from "../field";
import { PersonalityPicker } from "../personality-picker";
import { useWizard } from "../wizard-context";

export function ProfileStep() {
  const { dossier, updateData, errors, showErrors } = useWizard();
  const { profile, personality } = dossier.data;
  const err = (k: string) => (showErrors ? errors[k] : undefined);

  const set = <K extends keyof AthleteProfile>(key: K, value: AthleteProfile[K]) =>
    updateData((d) => ({ ...d, profile: { ...d.profile, [key]: value } }));

  const setLevel = (level: AthleteLevel) =>
    updateData((d) => {
      // Tant que l'athlète n'a pas touché aux packages, on recale les montants sur son niveau
      const untouched = JSON.stringify(d.packages.map((p) => p.price)) ===
        JSON.stringify(defaultPackages(d.profile.level).map((p) => p.price));
      return {
        ...d,
        profile: { ...d.profile, level },
        packages: untouched
          ? d.packages.map((p, i) => ({ ...p, price: defaultPackages(level)[i]?.price ?? p.price }))
          : d.packages,
      };
    });

  const setSocial = (id: string, patch: Partial<SocialAccount>) =>
    set("socials", profile.socials.map((s) => (s.id === id ? { ...s, ...patch } : s)));

  const removeButton = (id: string, className: string) => (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn("size-10 shrink-0", className)}
      aria-label="Supprimer ce réseau"
      onClick={() => set("socials", profile.socials.filter((x) => x.id !== id))}
    >
      <Trash2 />
    </Button>
  );

  const totalAudience = profile.socials.reduce((sum, s) => sum + (s.followers ?? 0), 0);
  const usedPlatforms = new Set(profile.socials.map((s) => s.platform));

  return (
    <div className="space-y-6">
      <Section title="Qui es-tu ?">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Prénom" htmlFor="firstName" error={err("profile.firstName")}>
            <Input
              id="firstName"
              autoComplete="given-name"
              placeholder="Arnaud"
              value={profile.firstName}
              aria-invalid={!!err("profile.firstName")}
              onChange={(e) => set("firstName", e.target.value)}
            />
          </Field>
          <Field label="Nom" htmlFor="lastName" error={err("profile.lastName")}>
            <Input
              id="lastName"
              autoComplete="family-name"
              placeholder="Perraudin"
              value={profile.lastName}
              aria-invalid={!!err("profile.lastName")}
              onChange={(e) => set("lastName", e.target.value)}
            />
          </Field>
          <Field label="Âge" htmlFor="age" optional error={err("profile.age")}>
            <Input
              id="age"
              type="number"
              inputMode="numeric"
              min={8}
              max={99}
              placeholder="24"
              value={profile.age ?? ""}
              onChange={(e) => set("age", e.target.value === "" ? null : Number(e.target.value))}
            />
          </Field>
          <Field label="Ville / région" htmlFor="city" optional>
            <Input id="city" placeholder="Lausanne" value={profile.city} onChange={(e) => set("city", e.target.value)} />
          </Field>
        </div>
      </Section>

      <Section title="Ton sport">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Sport" htmlFor="sport" error={err("profile.sport")}>
            <Input
              id="sport"
              list="sport-suggestions"
              placeholder="Trail"
              value={profile.sport}
              aria-invalid={!!err("profile.sport")}
              onChange={(e) => set("sport", e.target.value)}
            />
            <datalist id="sport-suggestions">
              {SPORT_SUGGESTIONS.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </Field>
          <Field label="Discipline / spécialité" htmlFor="discipline" optional hint="Ex. ultra-trail, 400 m haies, slalom">
            <Input
              id="discipline"
              placeholder="Ultra-trail montagne"
              value={profile.discipline}
              onChange={(e) => set("discipline", e.target.value)}
            />
          </Field>
        </div>

        <div className="mt-5">
          <Field label="Niveau" error={err("profile.level")}>
            <div role="radiogroup" className="grid gap-2 sm:grid-cols-3">
              {LEVEL_OPTIONS.map((l) => {
                const selected = profile.level === l.value;
                return (
                  <button
                    key={l.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setLevel(l.value)}
                    className={cn(
                      "rounded-xl border-2 p-3 text-left transition-colors",
                      selected ? "border-brand bg-brand/5" : "hover:bg-accent border-border",
                      err("profile.level") && !selected && "border-destructive/40"
                    )}
                  >
                    <span className="block text-sm font-semibold">{l.label}</span>
                    <span className="text-muted-foreground mt-0.5 block text-xs">{l.hint}</span>
                  </button>
                );
              })}
            </div>
          </Field>
        </div>

        <div className="mt-5">
          <Field
            label="Ton objectif pour la saison"
            htmlFor="goal"
            optional
            hint="Une phrase suffit. Ex. « Me qualifier pour l'UTMB et finir dans le top 20 »"
          >
            <Textarea
              id="goal"
              rows={2}
              placeholder="Me qualifier pour les championnats de Suisse et entrer dans le cadre national."
              value={profile.seasonGoal}
              onChange={(e) => set("seasonGoal", e.target.value)}
            />
          </Field>
        </div>
      </Section>

      <Section
        title="Tes réseaux"
        description="Les sponsors regardent d'abord ton audience. Pas sûr du chiffre ? Mets une estimation, on l'indiquera comme telle."
      >
        <div className="space-y-3">
          {profile.socials.map((s) => {
            const platform = SOCIAL_PLATFORMS.find((p) => p.value === s.platform);
            return (
              <div key={s.id} className="flex flex-col gap-2 rounded-xl border p-3 sm:flex-row sm:items-start sm:border-0 sm:p-0">
                <div className="flex gap-2 sm:w-40 sm:shrink-0">
                  <Select value={s.platform} onValueChange={(v) => setSocial(s.id, { platform: v as SocialPlatform })}>
                    <SelectTrigger aria-label="Réseau">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SOCIAL_PLATFORMS.map((p) => (
                        <SelectItem key={p.value} value={p.value} disabled={p.value !== s.platform && usedPlatforms.has(p.value)}>
                          {p.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {removeButton(s.id, "sm:hidden")}
                </div>
                <Input
                  aria-label="Pseudo ou lien"
                  className="sm:flex-1"
                  placeholder={platform?.placeholder}
                  value={s.handle}
                  onChange={(e) => setSocial(s.id, { handle: e.target.value })}
                />
                <div className="grid gap-1.5 sm:w-36 sm:shrink-0">
                  <Input
                    aria-label="Nombre d'abonnés"
                    type="number"
                    inputMode="numeric"
                    min={0}
                    placeholder="Abonnés"
                    value={s.followers ?? ""}
                    onChange={(e) => setSocial(s.id, { followers: e.target.value === "" ? null : Number(e.target.value) })}
                  />
                  <label className="text-muted-foreground flex items-center gap-1.5 text-xs">
                    <input
                      type="checkbox"
                      className="accent-brand"
                      checked={s.estimated}
                      onChange={(e) => setSocial(s.id, { estimated: e.target.checked })}
                    />
                    c&apos;est une estimation
                  </label>
                </div>
                {removeButton(s.id, "hidden sm:inline-flex")}
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={usedPlatforms.size >= SOCIAL_PLATFORMS.length}
            onClick={() => {
              const free = SOCIAL_PLATFORMS.find((p) => !usedPlatforms.has(p.value));
              if (free)
                set("socials", [
                  ...profile.socials,
                  { id: uid(), platform: free.value, handle: "", followers: null, estimated: false },
                ]);
            }}
          >
            <Plus /> Ajouter un réseau
          </Button>
          {totalAudience > 0 && (
            <span className="text-sm">
              Audience totale : <strong>{formatNumber(totalAudience)}</strong> abonnés
            </span>
          )}
        </div>
      </Section>

      <Section title="Comment te contacter ?" description="Affiché sur la dernière page du dossier.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="E-mail" htmlFor="email" error={err("profile.contactEmail")} optional>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="lea.martin@email.com"
              value={profile.contactEmail}
              onChange={(e) => set("contactEmail", e.target.value)}
            />
          </Field>
          <Field label="Téléphone" htmlFor="phone" optional>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="06 12 34 56 78"
              value={profile.contactPhone}
              onChange={(e) => set("contactPhone", e.target.value)}
            />
          </Field>
        </div>
      </Section>

      <Section
        title="Ton style"
        description="Il définit les couleurs, les polices, la mise en page et le ton des textes. Tu pourras en changer plus tard."
        className={cn(showErrors && errors.personality && "border-destructive/50")}
      >
        <PersonalityPicker value={personality} onChange={(id) => updateData((d) => ({ ...d, personality: id }))} invalid={!!err("personality")} />
        {err("personality") && <p className="text-destructive mt-3 text-xs font-medium">{err("personality")}</p>}
        <div className="mt-4">
          <Tip>Choisis celui qui te ressemble, pas celui que tu crois que les sponsors veulent voir : l&apos;authenticité vend mieux.</Tip>
        </div>
      </Section>
    </div>
  );
}

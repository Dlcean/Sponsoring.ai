/* eslint-disable @next/next/no-img-element */
import { getPersonality, type PersonalityId } from "@/lib/personalities";
import { cn } from "@/lib/utils";

interface CoverPreviewProps {
  personality: PersonalityId | null;
  name: string;
  sport: string;
  discipline?: string;
  hook?: string;
  photoUrl?: string;
  className?: string;
  /** Taille réduite (cartes de sélection) */
  compact?: boolean;
}

/**
 * Aperçu web de la couverture du dossier selon la personnalité.
 * Les exports PDF/PPTX reprendront ces mêmes variantes de mise en page.
 */
export function CoverPreview({ personality, name, sport, discipline, hook, photoUrl, className, compact }: CoverPreviewProps) {
  const p = getPersonality(personality);
  const { palette: c, fonts, layout } = p;
  const displayName = name.trim() || "Ton Nom";
  const subtitle = [sport || "Ton sport", discipline].filter(Boolean).join(" · ");
  const tagline = hook || p.sampleHook;
  const heading = { fontFamily: fonts.headingVar, textTransform: fonts.headingUppercase ? "uppercase" : "none" } as const;
  const body = { fontFamily: fonts.bodyVar } as const;

  const Photo = ({ className: cls }: { className?: string }) =>
    photoUrl ? (
      <img src={photoUrl} alt="" className={cn("h-full w-full object-cover", cls)} />
    ) : (
      <div
        className={cn("flex h-full w-full items-center justify-center", cls)}
        style={{ background: `linear-gradient(135deg, ${c.surface}, ${c.primary}33)` }}
      >
        <svg viewBox="0 0 64 64" className="w-1/4 opacity-40" fill={c.muted} aria-hidden>
          <circle cx="32" cy="22" r="11" />
          <path d="M10 60c2-14 11-22 22-22s20 8 22 22z" />
        </svg>
      </div>
    );

  const nameSize = compact ? "text-xl" : "text-4xl sm:text-5xl";
  const hookSize = compact ? "text-[9px]" : "text-sm";
  const subSize = compact ? "text-[8px]" : "text-xs";

  return (
    <div
      className={cn("relative aspect-[4/3] w-full overflow-hidden shadow-lg", className)}
      style={{ background: c.background, color: c.text, borderRadius: layout.radius }}
      aria-label={`Aperçu couverture style ${p.label}`}
    >
      {layout.cover === "diagonal" && (
        <>
          <div className="absolute inset-y-0 right-0 w-[62%]" style={{ clipPath: "polygon(22% 0, 100% 0, 100% 100%, 0 100%)" }}>
            <Photo />
          </div>
          <div
            className="absolute inset-y-0 left-[36%] w-[6%]"
            style={{ background: c.primary, clipPath: "polygon(60% 0, 100% 0, 40% 100%, 0 100%)" }}
          />
          <div className={cn("absolute inset-y-0 left-0 flex w-[48%] flex-col justify-end", compact ? "p-3" : "p-8")}>
            <span className={cn("font-semibold tracking-widest uppercase", subSize)} style={{ ...body, color: c.accent }}>
              {subtitle}
            </span>
            <h3 className={cn("mt-1 leading-[0.9]", nameSize)} style={heading}>
              {displayName}
            </h3>
            <p className={cn("mt-2 max-w-[90%]", hookSize)} style={{ ...body, color: c.muted }}>
              {tagline}
            </p>
          </div>
        </>
      )}

      {layout.cover === "framed" && (
        <div className={cn("absolute inset-0 flex flex-col", compact ? "p-2" : "p-6")}>
          <div className="relative flex-1 overflow-hidden" style={{ outline: `1px solid ${c.primary}`, outlineOffset: compact ? 2 : 6 }}>
            <Photo className="opacity-80" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${c.background}EE, transparent 60%)` }} />
            <div className={cn("absolute inset-x-0 bottom-0 text-center", compact ? "p-2" : "p-6")}>
              <span className={cn("tracking-[0.3em] uppercase", subSize)} style={{ ...body, color: c.primary }}>
                {subtitle}
              </span>
              <h3 className={cn("mt-1 italic", nameSize)} style={heading}>
                {displayName}
              </h3>
              <p className={cn("mx-auto mt-1 max-w-[80%]", hookSize)} style={{ ...body, color: c.muted }}>
                {tagline}
              </p>
            </div>
          </div>
        </div>
      )}

      {layout.cover === "split" && (
        <div className="absolute inset-0 grid grid-cols-2">
          <div className={cn("flex flex-col justify-center", compact ? "p-3" : "p-8")}>
            <span
              className={cn("w-fit rounded-full px-2 py-0.5 font-semibold", subSize)}
              style={{ ...body, background: c.surface, color: c.accent }}
            >
              {subtitle}
            </span>
            <h3 className={cn("mt-2 leading-tight", nameSize)} style={heading}>
              {displayName}
            </h3>
            <p className={cn("mt-2", hookSize)} style={{ ...body, color: c.muted }}>
              {tagline}
            </p>
            <div className={cn("mt-3 h-1 w-10 rounded-full", compact && "mt-2 w-6")} style={{ background: c.primary }} />
          </div>
          <div className={cn(compact ? "p-2" : "p-5")}>
            <div className="h-full overflow-hidden" style={{ borderRadius: compact ? 8 : layout.radius }}>
              <Photo />
            </div>
          </div>
        </div>
      )}

      {layout.cover === "fullbleed" && (
        <>
          <Photo className="absolute inset-0" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(100deg, ${c.primary}F2 0%, ${c.primary}CC 40%, transparent 75%)` }} />
          <div className={cn("absolute inset-y-0 left-0 flex w-3/5 flex-col justify-center", compact ? "p-3" : "p-8")} style={{ color: c.onPrimary }}>
            <div className={cn("mb-2 h-1", compact ? "w-6" : "w-12")} style={{ background: c.accent }} />
            <span className={cn("font-semibold tracking-widest uppercase", subSize)} style={body}>
              {subtitle}
            </span>
            <h3 className={cn("mt-1 leading-none font-bold", nameSize)} style={heading}>
              {displayName}
            </h3>
            <p className={cn("mt-2 opacity-90", hookSize)} style={body}>
              {tagline}
            </p>
          </div>
        </>
      )}

      {layout.cover === "whitespace" && (
        <div className={cn("absolute inset-0 grid grid-cols-[1.1fr_1fr] items-end gap-4", compact ? "p-3" : "p-8")}>
          <div>
            <span className={cn("font-medium", subSize)} style={{ ...body, color: c.accent }}>
              ● {subtitle}
            </span>
            <h3 className={cn("mt-1 leading-[1.05] font-medium", nameSize)} style={heading}>
              {displayName}
            </h3>
            <p className={cn("mt-2", hookSize)} style={{ ...body, color: c.muted }}>
              {tagline}
            </p>
          </div>
          <div className="aspect-[3/4] self-center overflow-hidden" style={{ borderRadius: layout.radius }}>
            <Photo className="grayscale" />
          </div>
        </div>
      )}
    </div>
  );
}

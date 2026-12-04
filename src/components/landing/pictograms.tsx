/**
 * Pictogrammes d'athlètes façon « signalétique olympique » (traits épais, bouts arrondis).
 * Dessinés en SVG pour rester légers et nets à toutes les tailles.
 */
type Props = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function Runner({ className }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="64" cy="13" r="8" fill="currentColor" />
      <g {...stroke}>
        {/* buste penché vers l'avant */}
        <path d="M58 27 L46 50" />
        {/* bras */}
        <path d="M56 31 L70 38 L78 28" />
        <path d="M56 31 L42 35 L34 46" />
        {/* jambes */}
        <path d="M46 50 L64 58 L60 78" />
        <path d="M46 50 L38 70 L20 74" />
      </g>
    </svg>
  );
}

export function Cyclist({ className }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="68" cy="22" r="7" fill="currentColor" />
      <g {...stroke} strokeWidth={6}>
        <circle cx="24" cy="74" r="16" />
        <circle cx="78" cy="74" r="16" />
        <path d="M24 74 L44 74 L66 50 L36 50 Z" />
        <path d="M78 74 L70 42 L76 40" />
      </g>
      <g {...stroke}>
        <path d="M60 32 L38 44" />
        <path d="M60 32 L72 42" />
        <path d="M38 44 L54 58 L46 74" />
      </g>
    </svg>
  );
}

export function Swimmer({ className }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="30" cy="44" r="7" fill="currentColor" />
      <g {...stroke}>
        <path d="M40 50 L76 54" />
        <path d="M42 50 L30 30 L14 34" />
        <path d="M76 54 L92 50" />
      </g>
      <g {...stroke} strokeWidth={5}>
        <path d="M4 70 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" />
        <path d="M4 84 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" />
      </g>
    </svg>
  );
}

export function Climber({ className }: Props) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <circle cx="46" cy="26" r="8" fill="currentColor" />
      <g {...stroke}>
        <path d="M50 38 L54 62" />
        <path d="M51 42 L66 28 L70 10" />
        <path d="M51 42 L34 46 L26 32" />
        <path d="M54 62 L72 68 L72 86" />
        <path d="M54 62 L40 76 L42 92" />
      </g>
    </svg>
  );
}

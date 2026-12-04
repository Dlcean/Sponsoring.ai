import Link from "next/link";

export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "sponsoring.ai";

export function Logo({ href = "/" }: { href?: string }) {
  // "sponsoring.ai" → "sponsoring" + ".ai" en couleur de marque
  const dot = APP_NAME.lastIndexOf(".");
  const base = dot > 0 ? APP_NAME.slice(0, dot) : APP_NAME;
  const tld = dot > 0 ? APP_NAME.slice(dot) : "";
  return (
    <Link
      href={href}
      aria-label={APP_NAME}
      className="flex items-center gap-2 font-semibold"
      style={{ fontFamily: "var(--font-space-grotesk)" }}
    >
      <span className="bg-brand text-brand-foreground flex size-7 items-center justify-center rounded-lg text-sm font-bold">
        {base.charAt(0).toUpperCase()}
      </span>
      <span className="text-lg tracking-tight">
        {base}
        <span className="text-brand">{tld}</span>
      </span>
    </Link>
  );
}

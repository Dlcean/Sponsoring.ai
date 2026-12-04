import Link from "next/link";

export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Sponso";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 font-semibold" style={{ fontFamily: "var(--font-space-grotesk)" }}>
      <span className="bg-brand text-brand-foreground flex size-7 items-center justify-center rounded-lg text-sm font-bold">
        S
      </span>
      <span className="text-lg tracking-tight">{APP_NAME}</span>
    </Link>
  );
}

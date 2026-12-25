import Link from "next/link";

export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 46c0-14 5.2-26 14-26s14 12 14 26"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path d="M20 28.5h24" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M24.5 36.5c2.2 1.6 4.6 2.4 7.5 2.4s5.3-.8 7.5-2.4"
        stroke="currentColor"
        strokeWidth="1.8"
        opacity="0.7"
      />
      <path
        d="M27 33.2h2.2M34.8 33.2H37"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 ${inverted ? "text-ivory" : "text-near-black"}`}
      aria-label="Project Olmec home"
    >
      <Mark />
      {!compact && (
        <span className="font-display text-[0.78rem] font-medium tracking-[0.22em] uppercase">
          Project Olmec
        </span>
      )}
    </Link>
  );
}

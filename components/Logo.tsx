import Link from "next/link";

const helmet =
  "M32 3.8c9.2 0 16.8 5.8 18.8 13.8.3 1.3.5 2.6.5 4v3.2H12.7v-3.2c0-1.4.2-2.7.5-4C15.2 9.6 22.8 3.8 32 3.8Z";

const face =
  "M18.4 26.2h27.2c.2 7.4-2.6 13.2-8.2 16.2v3.2H26.6v-3.2c-5.6-3-8.4-8.8-8.2-16.2Z";

const leftEar = "M11.2 28.4h6.2v12.2h-6.2c-1.2 0-2.2-1-2.2-2.2v-7.8c0-1.2 1-2.2 2.2-2.2Z";

const rightEar = "M46.6 28.4h6.2c1.2 0 2.2 1 2.2 2.2v7.8c0 1.2-1 2.2-2.2 2.2h-6.2V28.4Z";

const leftEye = "M21.2 31.4h7.4c0 1.8-1.5 2.8-3.7 2.8s-3.7-1-3.7-2.8Z";

const rightEye = "M35.4 31.4h7.4c0 1.8-1.5 2.8-3.7 2.8s-3.7-1-3.7-2.8Z";

const nose =
  "M32 35.2c2.6 0 4.7 1 5.3 2.5.3.7-.1 1.5-.8 1.9-1.2.7-2.8 1.1-4.5 1.1s-3.3-.4-4.5-1.1c-.7-.4-1.1-1.2-.8-1.9.6-1.5 2.7-2.5 5.3-2.5Z";

const mouth = "M25.6 42.6h12.8v1.4c0 1.6-2.6 2.8-6.4 2.8s-6.4-1.2-6.4-2.8v-1.4Z";

export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path fill="currentColor" d={helmet} />
      <path fill="currentColor" d={leftEar} />
      <path fill="currentColor" d={rightEar} />
      <path fill="currentColor" fillRule="evenodd" d={`${face}${leftEye}${rightEye}${nose}${mouth}`} />
      <path d="M16.4 23.4h31.2" stroke="#C4A574" strokeWidth="2.2" />
      <path d="M27.2 13.6h9.6v2h-2.1v2.2h-5.4v-2.2h-2.1v-2Z" fill="#C4A574" />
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

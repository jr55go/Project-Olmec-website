"use client";

import { useEffect, useRef, useState } from "react";
import { EditableText } from "./editor/EditableText";
import { SiteImage } from "./editor/SiteImage";

export function StoneReveal({
  label,
  title,
  copy,
  imageFrom,
  imageFromAlt,
  imageTo,
  imageToAlt,
}: {
  label: string;
  title: string;
  copy: string;
  imageFrom: string;
  imageFromAlt: string;
  imageTo: string;
  imageToAlt: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      if (reduceMotion) {
        setProgress(1);
        return;
      }
      const rect = node.getBoundingClientRect();
      const view = window.innerHeight;
      const start = view * 0.85;
      const end = view * 0.2;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.min(1, Math.max(0, raw)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={ref} className="relative isolate min-h-[78vh] overflow-hidden bg-near-black">
      <SiteImage
        field="home.stone.imageFrom"
        altField="home.stone.imageFromAlt"
        src={imageFrom}
        alt={imageFromAlt}
        className="stone-reveal-layer object-cover"
        sizes="100vw"
      />
      <div className="stone-reveal-layer absolute inset-0" style={{ opacity: progress }}>
        <SiteImage
          field="home.stone.imageTo"
          altField="home.stone.imageToAlt"
          src={imageTo}
          alt={imageToAlt}
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-near-black/40" />
      <div className="site-wrap relative z-10 flex min-h-[78vh] items-end py-16">
        <div className="max-w-xl text-ivory">
          <EditableText as="p" className="label" field="home.stone.label" fallback={label} />
          <EditableText as="h2" className="display mt-4 text-4xl md:text-6xl" field="home.stone.title" fallback={title} />
          <EditableText as="p" className="mt-5 text-stone" field="home.stone.copy" fallback={copy} />
        </div>
      </div>
    </section>
  );
}

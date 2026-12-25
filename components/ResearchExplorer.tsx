"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { researchCategories } from "@/content/research";
import type { ResearchEntry } from "@/content/types";

export function ResearchExplorer({ entries }: { entries: ResearchEntry[] }) {
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (category === "All") return entries;
    return entries.filter((entry) => entry.category === category);
  }, [category, entries]);

  return (
    <div>
      <p className="label">Categories</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {["All", ...researchCategories].map((item) => (
          <button
            key={item}
            type="button"
            className="filter-chip"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="py-16 text-charcoal/70">No research entries match this category yet.</p>
      ) : (
        <div className="mt-14 divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
          {filtered.map((entry) => (
            <article
              key={entry.slug}
              className="grid gap-6 py-10 md:grid-cols-[180px_1fr_minmax(9rem,auto)] md:items-start"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-charcoal md:aspect-square">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={entry.image} alt={entry.imageAlt} className="media-fill" />
              </div>
              <div>
                <p className="label">
                  {entry.date} · {entry.category}
                </p>
                <h2 className="display mt-3 text-3xl md:text-4xl">
                  <Link href={`/research/${entry.slug}`}>{entry.title}</Link>
                </h2>
                <p className="measure mt-4 text-charcoal/80">{entry.abstract}</p>
              </div>
              <div className="flex flex-col items-start gap-4 md:items-end">
                <p className="status-pill text-bronze">{entry.status}</p>
                <Link href={`/research/${entry.slug}`} className="btn btn-line text-near-black">
                  Read entry →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

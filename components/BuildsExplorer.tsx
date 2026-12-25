"use client";

import { useMemo, useState } from "react";
import { buildCategories, buildStatuses } from "@/content/builds";
import type { Build } from "@/content/types";
import { useEditor } from "./editor/EditorProvider";
import { ProjectCard } from "./ProjectCard";

export function BuildsExplorer({ builds }: { builds: Build[] }) {
  const editor = useEditor();
  const source = editor.builds.length ? editor.builds.filter((build) => editor.canEdit || build.published !== false) : builds;
  const [category, setCategory] = useState<string>("All");
  const [status, setStatus] = useState<string>("All");

  const filtered = useMemo(() => {
    return source.filter((build) => {
      const categoryOk = category === "All" || build.categories.includes(category as Build["category"]);
      const statusOk = status === "All" || build.status === status;
      return categoryOk && statusOk;
    });
  }, [source, category, status]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-[var(--line-dark)] py-6">
        <div>
          <p className="label">Category</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["All", ...buildCategories].map((item) => (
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
        </div>
        <div>
          <p className="label">Status</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["All", ...buildStatuses].map((item) => (
              <button
                key={item}
                type="button"
                className="filter-chip"
                aria-pressed={status === item}
                onClick={() => setStatus(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
      {filtered.length === 0 ? (
        <p className="py-16 text-charcoal/70">No builds match the current filters.</p>
      ) : (
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {filtered.map((build) => (
            <ProjectCard key={build.slug} build={build} />
          ))}
        </div>
      )}
    </div>
  );
}

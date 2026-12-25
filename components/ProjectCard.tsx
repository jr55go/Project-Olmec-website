"use client";

import Link from "next/link";
import type { Build } from "@/content/types";
import { EditableText } from "./editor/EditableText";
import { useEditor } from "./editor/EditorProvider";
import { SiteImage } from "./editor/SiteImage";

export function ProjectCard({
  build,
  featured = false,
}: {
  build: Build;
  featured?: boolean;
}) {
  const editor = useEditor();
  const live = editor.builds.find((item) => item.slug === build.slug) ?? build;

  const media = (
    <div className={`card-media relative bg-charcoal ${featured ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
      <SiteImage
        buildSlug={live.slug}
        src={live.image}
        alt={live.imageAlt}
        className="object-cover"
        sizes={featured ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
      />
    </div>
  );

  const body = (
    <>
      {media}
      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="label">{live.category}</p>
        <p className="status-pill text-bronze">{live.status}</p>
      </div>
      <EditableText
        as="h3"
        className={`display mt-3 ${featured ? "text-4xl md:text-5xl" : "text-3xl"}`}
        buildSlug={live.slug}
        buildField="title"
        fallback={live.title}
      />
      <EditableText
        as="p"
        className="mt-3 text-[1.02rem] text-charcoal/80"
        buildSlug={live.slug}
        buildField="summary"
        fallback={live.summary}
      />
      <p className="btn btn-line mt-5 text-near-black">View project →</p>
    </>
  );

  return (
    <article className="group border-t border-[var(--line-dark)] pt-6">
      {editor.editing ? (
        <div>
          {body}
          <div className="mt-4 flex gap-3">
            <button type="button" className="btn btn-line" onClick={() => editor.moveBuild(live.slug, -1)}>
              Move up
            </button>
            <button type="button" className="btn btn-line" onClick={() => editor.moveBuild(live.slug, 1)}>
              Move down
            </button>
          </div>
        </div>
      ) : (
        <Link href={`/builds/${live.slug}`} className="block">
          {body}
        </Link>
      )}
    </article>
  );
}

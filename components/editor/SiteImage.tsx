"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useEditor } from "./EditorProvider";

export function SiteImage({
  field,
  src,
  alt,
  altField,
  className,
  sizes,
  priority = false,
  fill = true,
  buildSlug,
}: {
  field?: string;
  src: string;
  alt: string;
  altField?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  buildSlug?: string;
}) {
  const editor = useEditor();
  const build = buildSlug ? editor.builds.find((item) => item.slug === buildSlug) : undefined;
  const currentSrc = buildSlug ? build?.image ?? src : field ? editor.valueOf(field, src) : src;
  const currentAlt = buildSlug ? build?.imageAlt ?? alt : altField ? editor.valueOf(altField, alt) : alt;
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const uploaded = currentSrc.startsWith("/api/media/");

  useEffect(() => {
    if (open) void editor.refreshMedia();
  }, [editor, open]);

  function choose(url: string) {
    if (buildSlug) editor.setBuildField(buildSlug, "image", url);
    else if (field) editor.setField(field, url);
    setOpen(false);
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError("");
    try {
      const url = await editor.uploadImage(file);
      choose(url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed.");
    }
  }

  return (
    <>
      <Image
        src={currentSrc}
        alt={currentAlt}
        fill={fill}
        priority={priority}
        unoptimized={uploaded}
        className={className}
        sizes={sizes}
      />
      {editor.editing && (field || buildSlug) && (
        <button
          type="button"
          className="image-edit-hit"
          aria-label="Replace image"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setOpen(true);
          }}
        >
          Replace image
        </button>
      )}
      {open && (
        <div className="image-popover" role="dialog" aria-label="Replace image">
          <div
            className="image-drop"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              void onFile(event.dataTransfer.files[0]);
            }}
          >
            <p>Drop a JPG, PNG, or WebP image, or choose a file.</p>
            <button type="button" className="btn btn-dark" onClick={() => inputRef.current?.click()}>
              Choose file
            </button>
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              hidden
              onChange={(event) => void onFile(event.target.files?.[0])}
            />
          </div>
          {error && <p className="mt-3 text-sm text-bronze">{error}</p>}
          <div className="image-library">
            {editor.media.map((item) => (
              <button key={item.id} type="button" onClick={() => choose(item.url)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.url} alt={item.filename} />
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-line mt-4" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
      )}
    </>
  );
}

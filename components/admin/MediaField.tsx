"use client";

import { useEffect, useRef, useState } from "react";

export function MediaField({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [library, setLibrary] = useState<{ id: string; url: string; filename: string }[]>([]);

  useEffect(() => {
    void fetch("/api/admin/media", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : { items: [] }))
      .then((data: { items: { id: string; url: string; filename: string }[] }) => setLibrary(data.items ?? []));
  }, []);

  async function upload(file: File | undefined) {
    if (!file) return;
    setError("");
    const form = new FormData();
    form.set("file", file);
    const response = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !data.url) {
      setError(data.error || "Upload failed.");
      return;
    }
    onChange(data.url);
    setLibrary((current) => [{ id: data.url!, url: data.url!, filename: file.name }, ...current]);
  }

  return (
    <div
      className="mt-3 border border-dashed border-bronze/70 p-4"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        void upload(event.dataTransfer.files[0]);
      }}
    >
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="mb-3 aspect-[16/9] w-full object-cover" />
      )}
      <p className="text-sm text-stone">Drop a JPG, PNG, or WebP image, or choose a file. Maximum 6 MB.</p>
      <button type="button" className="btn btn-ghost mt-3" onClick={() => inputRef.current?.click()}>
        Choose file
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        hidden
        onChange={(event) => void upload(event.target.files?.[0])}
      />
      {error && <p className="mt-2 text-sm text-bronze">{error}</p>}
      {library.length > 0 && (
        <div className="mt-4 grid grid-cols-4 gap-2">
          {library.map((item) => (
            <button key={item.id} type="button" onClick={() => onChange(item.url)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.url} alt={item.filename} className="aspect-square w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ArchiveEntry, Build, ResearchEntry } from "@/content/types";

type MediaItem = { id: string; url: string; filename: string };

type EditorContextValue = {
  canEdit: boolean;
  editing: boolean;
  fields: Record<string, string>;
  builds: Build[];
  research: ResearchEntry[];
  archive: ArchiveEntry[];
  dirty: boolean;
  saving: boolean;
  message: string;
  setEditing: (value: boolean) => void;
  valueOf: (key: string, fallback?: string) => string;
  setField: (key: string, value: string) => void;
  setBuildField: (slug: string, key: keyof Build, value: string) => void;
  setBuildListItem: (slug: string, list: "overview" | "capabilities" | "technicalApproach", index: number, value: string) => void;
  setResearchField: (slug: string, key: "title" | "abstract" | "hypothesis" | "objective" | "image" | "imageAlt", value: string) => void;
  setArchiveField: (slug: string, key: "title" | "summary", value: string) => void;
  setArchiveBody: (slug: string, index: number, value: string) => void;
  moveBuild: (slug: string, direction: -1 | 1) => void;
  save: () => Promise<void>;
  discard: () => void;
  media: MediaItem[];
  refreshMedia: () => Promise<void>;
  uploadImage: (file: File) => Promise<string>;
};

const EditorContext = createContext<EditorContextValue | null>(null);

export function useEditor() {
  const value = useContext(EditorContext);
  if (!value) {
    return {
      canEdit: false,
      editing: false,
      fields: {},
      builds: [],
      research: [],
      archive: [],
      dirty: false,
      saving: false,
      message: "",
      setEditing: () => undefined,
      valueOf: (_key: string, fallback = "") => fallback,
      setField: () => undefined,
      setBuildField: () => undefined,
      setBuildListItem: () => undefined,
      setResearchField: () => undefined,
      setArchiveField: () => undefined,
      setArchiveBody: () => undefined,
      moveBuild: () => undefined,
      save: async () => undefined,
      discard: () => undefined,
      media: [],
      refreshMedia: async () => undefined,
      uploadImage: async () => "",
    } satisfies EditorContextValue;
  }
  return value;
}

export function EditorProvider({
  canEdit,
  initialFields,
  initialBuilds,
  initialResearch,
  initialArchive,
  children,
}: {
  canEdit: boolean;
  initialFields: Record<string, string>;
  initialBuilds: Build[];
  initialResearch: ResearchEntry[];
  initialArchive: ArchiveEntry[];
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [editing, setEditingState] = useState(() => canEdit && searchParams.get("edit") === "1");
  const [fields, setFields] = useState(initialFields);
  const [builds, setBuilds] = useState(initialBuilds);
  const [research, setResearch] = useState(initialResearch);
  const [archive, setArchive] = useState(initialArchive);
  const [baselineFields, setBaselineFields] = useState(initialFields);
  const [baselineBuilds, setBaselineBuilds] = useState(initialBuilds);
  const [baselineResearch, setBaselineResearch] = useState(initialResearch);
  const [baselineArchive, setBaselineArchive] = useState(initialArchive);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [media, setMedia] = useState<MediaItem[]>([]);

  const dirty = useMemo(() => {
    return (
      JSON.stringify(fields) !== JSON.stringify(baselineFields) ||
      JSON.stringify(builds) !== JSON.stringify(baselineBuilds) ||
      JSON.stringify(research) !== JSON.stringify(baselineResearch) ||
      JSON.stringify(archive) !== JSON.stringify(baselineArchive)
    );
  }, [fields, baselineFields, builds, baselineBuilds, research, baselineResearch, archive, baselineArchive]);

  const setEditing = useCallback(
    (value: boolean) => {
      if (!canEdit) return;
      setEditingState(value);
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set("edit", "1");
      else params.delete("edit");
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [canEdit, pathname, router, searchParams],
  );

  const refreshMedia = useCallback(async () => {
    const response = await fetch("/api/admin/media", { cache: "no-store" });
    if (!response.ok) return;
    const data = (await response.json()) as { items: MediaItem[] };
    setMedia(data.items);
  }, []);

  const uploadImage = useCallback(async (file: File) => {
    const form = new FormData();
    form.set("file", file);
    const response = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !data.url) throw new Error(data.error || "Upload failed.");
    await refreshMedia();
    return data.url;
  }, [refreshMedia]);

  const save = useCallback(async () => {
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fields,
          builds,
          research,
          archive,
          order: builds.map((build) => build.slug),
        }),
      });
      if (!response.ok) throw new Error("Save failed.");
      setBaselineFields(fields);
      setBaselineBuilds(builds);
      setBaselineResearch(research);
      setBaselineArchive(archive);
      setMessage("Saved");
      router.refresh();
    } catch {
      setMessage("Could not save");
    } finally {
      setSaving(false);
    }
  }, [archive, builds, fields, research, router]);

  const discard = useCallback(() => {
    setFields(baselineFields);
    setBuilds(baselineBuilds);
    setResearch(baselineResearch);
    setArchive(baselineArchive);
    setMessage("");
  }, [baselineArchive, baselineBuilds, baselineFields, baselineResearch]);

  const value = useMemo<EditorContextValue>(
    () => ({
      canEdit,
      editing: canEdit && editing,
      fields,
      builds,
      research,
      archive,
      dirty,
      saving,
      message,
      setEditing,
      valueOf: (key, fallback = "") => fields[key] ?? fallback,
      setField: (key, next) => setFields((current) => ({ ...current, [key]: next })),
      setBuildField: (slug, key, next) =>
        setBuilds((current) => current.map((build) => (build.slug === slug ? { ...build, [key]: next } : build))),
      setBuildListItem: (slug, list, index, next) =>
        setBuilds((current) =>
          current.map((build) => {
            if (build.slug !== slug) return build;
            const items = [...build[list]];
            items[index] = next;
            return { ...build, [list]: items };
          }),
        ),
      setResearchField: (slug, key, next) =>
        setResearch((current) => current.map((entry) => (entry.slug === slug ? { ...entry, [key]: next } : entry))),
      setArchiveField: (slug, key, next) =>
        setArchive((current) => current.map((entry) => (entry.slug === slug ? { ...entry, [key]: next } : entry))),
      setArchiveBody: (slug, index, next) =>
        setArchive((current) =>
          current.map((entry) => {
            if (entry.slug !== slug) return entry;
            const body = [...entry.body];
            body[index] = next;
            return { ...entry, body };
          }),
        ),
      moveBuild: (slug, direction) =>
        setBuilds((current) => {
          const index = current.findIndex((build) => build.slug === slug);
          const target = index + direction;
          if (index < 0 || target < 0 || target >= current.length) return current;
          const next = [...current];
          const [item] = next.splice(index, 1);
          next.splice(target, 0, item);
          return next.map((build, sortOrder) => ({ ...build, sortOrder }));
        }),
      save,
      discard,
      media,
      refreshMedia,
      uploadImage,
    }),
    [archive, builds, canEdit, dirty, discard, editing, fields, media, message, refreshMedia, research, save, saving, setEditing, uploadImage],
  );

  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>;
}

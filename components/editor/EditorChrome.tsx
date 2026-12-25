"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { EditorProvider, useEditor } from "./EditorProvider";
import type { ArchiveEntry, Build, ResearchEntry } from "@/content/types";

function Toolbar() {
  const editor = useEditor();
  const pathname = usePathname();
  if (!editor.canEdit || pathname.startsWith("/admin")) return null;

  return (
    <div className="editor-toolbar">
      {editor.editing ? (
        <>
          <button type="button" className="btn btn-solid" onClick={() => void editor.save()} disabled={editor.saving}>
            {editor.saving ? "Saving…" : "Save Changes"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={editor.discard}>
            Discard
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => editor.setEditing(false)}>
            Done
          </button>
        </>
      ) : (
        <button type="button" className="btn btn-solid" onClick={() => editor.setEditing(true)}>
          Edit Page
        </button>
      )}
      <Link href="/admin" className="btn btn-ghost">
        /admin Studio
      </Link>
      {editor.message && <span className="editor-message">{editor.message}</span>}
    </div>
  );
}

export function EditorChrome({
  canEdit,
  fields,
  builds,
  research,
  archive,
  children,
}: {
  canEdit: boolean;
  fields: Record<string, string>;
  builds: Build[];
  research: ResearchEntry[];
  archive: ArchiveEntry[];
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={children}>
      <EditorProvider
        canEdit={canEdit}
        initialFields={fields}
        initialBuilds={builds}
        initialResearch={research}
        initialArchive={archive}
      >
        {children}
        <Toolbar />
      </EditorProvider>
    </Suspense>
  );
}

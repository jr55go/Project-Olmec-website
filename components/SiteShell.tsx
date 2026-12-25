import { Suspense } from "react";
import { viewerIsAdmin } from "@/lib/auth";
import { fallbackSnapshot, loadContent } from "@/lib/content/store";
import { EditorChrome } from "./editor/EditorChrome";
import { Footer } from "./Footer";
import { Header } from "./Header";

async function LiveShell({ children }: { children: React.ReactNode }) {
  const canEdit = await viewerIsAdmin();
  const content = await loadContent();
  return (
    <EditorChrome
      key={`${content.source}-${content.builds.length}-${content.fields["home.hero.headline"]}`}
      canEdit={canEdit}
      fields={content.fields}
      builds={content.builds}
      research={content.research}
      archive={content.archive}
    >
      <Suspense fallback={<div className="h-[4.5rem] bg-near-black" />}>
        <Header />
      </Suspense>
      <main id="content" className="flex-1">
        {children}
      </main>
      <Suspense fallback={null}>
        <Footer fields={content.fields} />
      </Suspense>
    </EditorChrome>
  );
}

function StaticShell({ children }: { children: React.ReactNode }) {
  const content = fallbackSnapshot();
  return (
    <EditorChrome
      canEdit={false}
      fields={content.fields}
      builds={content.builds}
      research={content.research}
      archive={content.archive}
    >
      <Suspense fallback={<div className="h-[4.5rem] bg-near-black" />}>
        <Header />
      </Suspense>
      <main id="content" className="flex-1">
        {children}
      </main>
      <Suspense fallback={null}>
        <Footer fields={content.fields} />
      </Suspense>
    </EditorChrome>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<StaticShell>{children}</StaticShell>}>
      <LiveShell>{children}</LiveShell>
    </Suspense>
  );
}

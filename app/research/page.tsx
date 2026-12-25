import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EditableText } from "@/components/editor/EditableText";
import { SiteImage } from "@/components/editor/SiteImage";
import { PageIntro } from "@/components/PageIntro";
import { ResearchExplorer } from "@/components/ResearchExplorer";
import { fallbackSnapshot, loadContent, type ContentSnapshot } from "@/lib/content/store";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Investigations into scientific origins, policy synthesis, digital twins, and the methods that keep those systems accountable.",
};

function ResearchView({ content }: { content: ContentSnapshot }) {
  const fields = content.fields;
  return (
    <>
      <PageIntro
        label={fields["research.label"]}
        title={fields["research.title"]}
        copy={fields["research.copy"]}
        labelField="research.label"
        titleField="research.title"
        copyField="research.copy"
      />
      <section className="relative isolate min-h-[38vh] overflow-hidden bg-near-black">
        <SiteImage
          field="research.image"
          altField="research.imageAlt"
          src={fields["research.image"]}
          alt={fields["research.imageAlt"]}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-near-black/25" />
      </section>
      <section className="py-16 md:py-24">
        <div className="site-wrap">
          <ResearchExplorer entries={content.research} />
          <p className="mt-12 text-charcoal/75">
            <EditableText field="research.archiveNote" fallback={fields["research.archiveNote"]} />{" "}
            <Link href="/archive" className="underline decoration-bronze underline-offset-4">
              Living Archive
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}

async function LiveResearch() {
  return <ResearchView content={await loadContent()} />;
}

export default function ResearchPage() {
  return (
    <Suspense fallback={<ResearchView content={fallbackSnapshot()} />}>
      <LiveResearch />
    </Suspense>
  );
}

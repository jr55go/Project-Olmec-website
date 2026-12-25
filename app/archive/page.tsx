import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SiteImage } from "@/components/editor/SiteImage";
import { PageIntro } from "@/components/PageIntro";
import { fallbackSnapshot, loadContent, type ContentSnapshot } from "@/lib/content/store";

export const metadata: Metadata = {
  title: "Living Archive",
  description: "A living record of laboratory builds, research, experiments, and milestones.",
};

function ArchiveView({ content }: { content: ContentSnapshot }) {
  const fields = content.fields;
  return (
    <>
      <PageIntro
        label={fields["archive.label"]}
        title={fields["archive.title"]}
        copy={fields["archive.copy"]}
        labelField="archive.label"
        titleField="archive.title"
        copyField="archive.copy"
      />
      <section className="relative isolate min-h-[38vh] overflow-hidden bg-near-black">
        <SiteImage
          field="archive.image"
          altField="archive.imageAlt"
          src={fields["archive.image"]}
          alt={fields["archive.imageAlt"]}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-near-black/25" />
      </section>
      <section className="py-16 md:py-24">
        <div className="site-wrap">
          <ol className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
            {content.archive.map((entry) => (
              <li key={entry.slug} className="grid gap-4 py-8 md:grid-cols-[140px_1fr_minmax(9rem,auto)]">
                <p className="label">{entry.date}</p>
                <div>
                  <p className="label">{entry.category}</p>
                  <h2 className="display mt-2 text-3xl">
                    <Link href={`/archive/${entry.slug}`}>{entry.title}</Link>
                  </h2>
                  <p className="measure mt-3 text-charcoal/80">{entry.summary}</p>
                </div>
                <div className="flex flex-col items-start gap-4 md:items-end">
                  <p className="status-pill text-bronze">{entry.status}</p>
                  <Link href={`/archive/${entry.slug}`} className="btn btn-line text-near-black">
                    Full entry →
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

async function LiveArchive() {
  return <ArchiveView content={await loadContent()} />;
}

export default function ArchivePage() {
  return (
    <Suspense fallback={<ArchiveView content={fallbackSnapshot()} />}>
      <LiveArchive />
    </Suspense>
  );
}

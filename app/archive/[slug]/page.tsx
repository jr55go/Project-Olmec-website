import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EditableText } from "@/components/editor/EditableText";
import { archive as seedArchive } from "@/content/archive";
import { loadContent } from "@/lib/content/store";

export function generateStaticParams() {
  return seedArchive.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = seedArchive.find((item) => item.slug === slug);
  if (!entry) return { title: "Archive" };
  return { title: entry.title, description: entry.summary };
}

async function ArchiveDetailView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await loadContent();
  const entry = content.archive.find((item) => item.slug === slug);
  if (!entry) notFound();
  const project = entry.relatedProject ? content.builds.find((item) => item.slug === entry.relatedProject) : undefined;
  const research = entry.relatedResearch ? content.research.find((item) => item.slug === entry.relatedResearch) : undefined;

  return (
    <>
      <section className="bg-near-black pt-32 pb-16 text-ivory">
        <div className="site-wrap">
          <p className="label">
            {entry.date} · {entry.category}
          </p>
          <EditableText
            as="h1"
            className="display mt-5 max-w-4xl text-5xl md:text-6xl"
            archiveSlug={entry.slug}
            archiveField="title"
            fallback={entry.title}
          />
          <EditableText as="p" className="measure mt-6 text-stone" archiveSlug={entry.slug} archiveField="summary" fallback={entry.summary} />
          <p className="status-pill mt-8 text-bronze">{entry.status}</p>
        </div>
      </section>
      <article className="site-wrap py-16">
        <div className="prose-lab measure text-charcoal/85">
          {entry.body.map((paragraph, index) => (
            <EditableText key={`${entry.slug}-${index}`} as="p" archiveSlug={entry.slug} archiveIndex={index} fallback={paragraph} />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-6">
          {project && (
            <Link href={`/builds/${project.slug}`} className="btn btn-line">
              Related build →
            </Link>
          )}
          {research && (
            <Link href={`/research/${research.slug}`} className="btn btn-line">
              Related research →
            </Link>
          )}
          <Link href="/archive" className="btn btn-line">
            Back to archive →
          </Link>
        </div>
      </article>
    </>
  );
}

export default function ArchiveDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <ArchiveDetailView params={params} />
    </Suspense>
  );
}

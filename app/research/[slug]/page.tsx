import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EditableText } from "@/components/editor/EditableText";
import { SiteImage } from "@/components/editor/SiteImage";
import { research as seedResearch } from "@/content/research";
import { loadContent } from "@/lib/content/store";

export function generateStaticParams() {
  return seedResearch.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = seedResearch.find((item) => item.slug === slug);
  if (!entry) return { title: "Research" };
  return { title: entry.title, description: entry.abstract };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[var(--line-dark)] py-10">
      <h2 className="font-display text-sm tracking-[0.18em] uppercase">{title}</h2>
      <div className="prose-lab measure mt-4 text-charcoal/85">{children}</div>
    </section>
  );
}

async function ResearchView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await loadContent();
  const entry = content.research.find((item) => item.slug === slug);
  if (!entry) notFound();

  const related = entry.relatedBuilds
    .map((relatedSlug) => content.builds.find((item) => item.slug === relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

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
            researchSlug={entry.slug}
            researchField="title"
            fallback={entry.title}
          />
          <EditableText as="p" className="measure mt-6 text-stone" researchSlug={entry.slug} researchField="abstract" fallback={entry.abstract} />
          <p className="status-pill mt-8 text-bronze">{entry.status}</p>
        </div>
      </section>
      <div className="relative aspect-[16/9] bg-charcoal">
        <SiteImage src={entry.image} alt={entry.imageAlt} className="object-cover" sizes="100vw" priority />
      </div>
      <article className="site-wrap py-8">
        <Block title="Research objective">
          <EditableText as="p" researchSlug={entry.slug} researchField="objective" fallback={entry.objective} />
        </Block>
        <Block title="Background">
          {entry.background.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Block>
        <Block title="Hypothesis">
          <EditableText as="p" researchSlug={entry.slug} researchField="hypothesis" fallback={entry.hypothesis} />
        </Block>
        <Block title="Methodology">
          <ul className="list-disc space-y-2 pl-5">
            {entry.methodology.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>
        <Block title="Technical approach">
          {entry.technicalApproach.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Block>
        <Block title="Observations">
          <ul className="list-disc space-y-2 pl-5">
            {entry.observations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>
        <Block title="Results">
          {entry.results.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Block>
        <Block title="Limitations">
          <ul className="list-disc space-y-2 pl-5">
            {entry.limitations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>
        <Block title="Future directions">
          <ul className="list-disc space-y-2 pl-5">
            {entry.futureDirections.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Block>
        {entry.references.length > 0 && (
          <Block title="References">
            <ul className="list-disc space-y-2 pl-5">
              {entry.references.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
        )}
        <Block title="Related builds">
          <ul className="space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/builds/${item.slug}`} className="hover:text-bronze">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </Block>
      </article>
    </>
  );
}

export default function ResearchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <ResearchView params={params} />
    </Suspense>
  );
}

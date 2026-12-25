import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { EditableText } from "@/components/editor/EditableText";
import { SiteImage } from "@/components/editor/SiteImage";
import { builds as seedBuilds } from "@/content/builds";
import { loadContent } from "@/lib/content/store";

export function generateStaticParams() {
  return seedBuilds.map((build) => ({ slug: build.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const build = seedBuilds.find((item) => item.slug === slug);
  if (!build) return { title: "Build" };
  return { title: build.title, description: build.summary };
}

async function BuildView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = await loadContent();
  const build = content.builds.find((item) => item.slug === slug);
  if (!build) notFound();

  const relatedBuilds = build.relatedBuilds
    .map((related) => content.builds.find((item) => item.slug === related))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const relatedResearch = build.relatedResearch
    .map((related) => content.research.find((item) => item.slug === related))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <section className="bg-near-black pt-32 pb-16 text-ivory">
        <div className="site-wrap">
          <p className="label">{build.categories.join(" / ")}</p>
          <EditableText as="h1" className="display mt-5 text-5xl md:text-7xl" buildSlug={build.slug} buildField="title" fallback={build.title} />
          <EditableText
            as="p"
            className="mt-6 max-w-2xl font-display text-2xl font-light"
            buildSlug={build.slug}
            buildField="description"
            fallback={build.description}
          />
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-stone">
            <p className="status-pill text-bronze">{build.status}</p>
            <p>{build.publishedAt}</p>
          </div>
        </div>
      </section>

      <div className="relative aspect-[16/9] bg-charcoal">
        <SiteImage buildSlug={build.slug} src={build.image} alt={build.imageAlt} className="object-cover" sizes="100vw" priority />
      </div>

      <section className="py-20">
        <div className="site-wrap grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <p className="label">01 / Overview</p>
          <div className="prose-lab measure text-charcoal/85">
            {build.overview.map((paragraph, index) => (
              <EditableText
                key={`${build.slug}-overview-${index}`}
                as="p"
                buildSlug={build.slug}
                buildList="overview"
                buildIndex={index}
                fallback={paragraph}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-soft py-20">
        <div className="site-wrap">
          <p className="label">02 / Architecture</p>
          <h2 className="display mt-4 text-4xl">System structure</h2>
          <p className="measure mt-5 text-charcoal/80">{build.architecture.summary}</p>
          <div className="mt-10">
            <ArchitectureDiagram components={build.architecture.components} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="site-wrap grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <p className="label">03 / Capabilities</p>
          <ul className="space-y-4">
            {build.capabilities.map((item, index) => (
              <li key={`${build.slug}-cap-${index}`} className="border-t border-[var(--line-dark)] pt-4">
                <EditableText buildSlug={build.slug} buildList="capabilities" buildIndex={index} fallback={item} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory-soft py-20">
        <div className="site-wrap grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <p className="label">04 / Technical approach</p>
          <div className="prose-lab measure text-charcoal/85">
            {build.technicalApproach.map((paragraph, index) => (
              <EditableText
                key={`${build.slug}-approach-${index}`}
                as="p"
                buildSlug={build.slug}
                buildList="technicalApproach"
                buildIndex={index}
                fallback={paragraph}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="site-wrap">
          <p className="label">05 / Development status</p>
          <h2 className="display mt-4 text-4xl">{build.status}</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[
              ["What is working", build.development.working],
              ["What is being tested", build.development.testing],
              ["Known limitations", build.development.limitations],
              ["Next milestones", build.development.next],
            ].map(([title, items]) => (
              <div key={title as string} className="border-t border-[var(--line-dark)] pt-5">
                <h3 className="font-display text-sm tracking-[0.16em] uppercase">{title as string}</h3>
                <ul className="mt-4 space-y-3 text-charcoal/80">
                  {(items as string[]).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory-soft py-20">
        <div className="site-wrap">
          <p className="label">06 / Related work</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-sm tracking-[0.16em] uppercase">Builds</h3>
              <ul className="mt-4 space-y-3">
                {relatedBuilds.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/builds/${item.slug}`} className="hover:text-bronze">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-sm tracking-[0.16em] uppercase">Research</h3>
              <ul className="mt-4 space-y-3">
                {relatedResearch.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/research/${item.slug}`} className="hover:text-bronze">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-near-black py-20 text-ivory">
        <div className="site-wrap">
          <h2 className="display text-4xl md:text-5xl">Explore more of the laboratory.</h2>
          <Link href="/builds" className="btn btn-line mt-8 text-ivory">
            View All Builds →
          </Link>
        </div>
      </section>
    </>
  );
}

export default function BuildDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <BuildView params={params} />
    </Suspense>
  );
}

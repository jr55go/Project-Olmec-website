import Link from "next/link";
import { Suspense } from "react";
import { EditableText } from "@/components/editor/EditableText";
import { SiteImage } from "@/components/editor/SiteImage";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { StoneReveal } from "@/components/StoneReveal";
import { fallbackSnapshot, loadContent, type ContentSnapshot } from "@/lib/content/store";

const capabilityKeys = ["research", "build", "train", "deploy"] as const;

function HomeView({ content }: { content: ContentSnapshot }) {
  const fields = content.fields;
  const featured = content.builds.filter((build) => build.featured);
  const [lead, ...rest] = featured;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-near-black text-ivory md:min-h-screen">
        <div className="relative aspect-[16/9] md:absolute md:inset-0 md:aspect-auto">
          <SiteImage
            field="home.hero.image"
            altField="home.hero.imageAlt"
            src={fields["home.hero.image"]}
            alt={fields["home.hero.imageAlt"]}
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-x-0 bottom-0 hidden h-[46%] bg-gradient-to-t from-near-black/80 via-near-black/30 to-transparent md:block" />
          <div className="absolute inset-y-0 left-0 hidden w-[42%] bg-gradient-to-r from-near-black/35 to-transparent md:block" />
        </div>
        <div className="site-wrap relative z-10 flex flex-col justify-end pb-16 pt-10 md:min-h-screen md:pb-14 md:pt-32">
          <div className="max-w-xl [text-shadow:0_1px_18px_rgba(10,11,10,0.85)]">
            <EditableText
              as="p"
              className="font-display text-[0.6875rem] font-medium tracking-[0.22em] text-ivory uppercase"
              field="home.hero.eyebrow"
              fallback={fields["home.hero.eyebrow"]}
            />
            <EditableText
              as="h1"
              className="display mt-5 text-5xl md:text-6xl lg:text-[4.35rem]"
              field="home.hero.headline"
              fallback={fields["home.hero.headline"]}
            />
            <EditableText
              as="p"
              className="measure mt-7 text-lg text-ivory/90"
              field="home.hero.lead"
              fallback={fields["home.hero.lead"]}
            />
            <EditableText
              as="p"
              className="measure mt-4 text-stone"
              field="home.hero.support"
              fallback={fields["home.hero.support"]}
            />
          </div>
          <Link href="/builds" className="btn btn-line mt-10 w-fit text-ivory">
            <EditableText field="home.hero.cta" fallback={fields["home.hero.cta"]} />
          </Link>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <Reveal className="site-wrap grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <EditableText as="p" className="label" field="home.lab.label" fallback={fields["home.lab.label"]} />
          <div>
            <EditableText as="h2" className="display text-4xl md:text-6xl" field="home.lab.title" fallback={fields["home.lab.title"]} />
            <div className="prose-lab measure mt-8 text-charcoal/85">
              <EditableText as="p" field="home.lab.p1" fallback={fields["home.lab.p1"]} />
              <EditableText as="p" field="home.lab.p2" fallback={fields["home.lab.p2"]} />
              <EditableText as="p" field="home.lab.p3" fallback={fields["home.lab.p3"]} />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-ivory-soft py-24 md:py-32">
        <div className="site-wrap">
          <Reveal>
            <EditableText as="p" className="label" field="home.builds.label" fallback={fields["home.builds.label"]} />
            <EditableText as="h2" className="display mt-4 text-4xl md:text-6xl" field="home.builds.title" fallback={fields["home.builds.title"]} />
            <EditableText as="p" className="measure mt-6 text-charcoal/80" field="home.builds.copy" fallback={fields["home.builds.copy"]} />
          </Reveal>
          {lead && (
            <Reveal className="mt-14">
              <ProjectCard build={lead} featured />
            </Reveal>
          )}
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {rest.map((build) => (
              <Reveal key={build.slug}>
                <ProjectCard build={build} />
              </Reveal>
            ))}
          </div>
          <Link href="/builds" className="btn btn-line mt-14 text-near-black">
            <EditableText field="home.builds.cta" fallback={fields["home.builds.cta"]} />
          </Link>
        </div>
      </section>

      <section className="bg-near-black py-24 text-ivory md:py-32">
        <div className="site-wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <EditableText as="p" className="label" field="home.research.label" fallback={fields["home.research.label"]} />
            <EditableText as="h2" className="display mt-4 text-4xl md:text-6xl" field="home.research.title" fallback={fields["home.research.title"]} />
            <div className="prose-lab measure mt-8 text-stone">
              <EditableText as="p" field="home.research.p1" fallback={fields["home.research.p1"]} />
              <EditableText as="p" field="home.research.p2" fallback={fields["home.research.p2"]} />
              <EditableText as="p" field="home.research.p3" fallback={fields["home.research.p3"]} />
            </div>
            <Link href="/research" className="btn btn-line mt-10 text-ivory">
              <EditableText field="home.research.cta" fallback={fields["home.research.cta"]} />
            </Link>
          </Reveal>
          <Reveal>
            <div className="relative aspect-[16/10] overflow-hidden">
              <SiteImage
                field="home.research.image"
                altField="home.research.imageAlt"
                src={fields["home.research.image"]}
                alt={fields["home.research.imageAlt"]}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="site-wrap">
          <Reveal>
            <EditableText as="p" className="label" field="home.capabilities.label" fallback={fields["home.capabilities.label"]} />
            <EditableText as="h2" className="display mt-4 text-4xl md:text-6xl" field="home.capabilities.title" fallback={fields["home.capabilities.title"]} />
            <EditableText as="p" className="measure mt-6 text-charcoal/80" field="home.capabilities.copy" fallback={fields["home.capabilities.copy"]} />
          </Reveal>
          <div className="mt-14 grid gap-px bg-[var(--line-dark)] md:grid-cols-2">
            {capabilityKeys.map((key) => (
              <Reveal key={key} className="bg-ivory p-8">
                <EditableText
                  as="h3"
                  className="font-display text-sm tracking-[0.2em] uppercase"
                  field={`home.capabilities.${key}.title`}
                  fallback={fields[`home.capabilities.${key}.title`]}
                />
                <EditableText
                  as="p"
                  className="mt-4 text-charcoal/80"
                  field={`home.capabilities.${key}.copy`}
                  fallback={fields[`home.capabilities.${key}.copy`]}
                />
              </Reveal>
            ))}
          </div>
          <Link href="/intelligence" className="btn btn-line mt-12 text-near-black">
            <EditableText field="home.capabilities.cta" fallback={fields["home.capabilities.cta"]} />
          </Link>
        </div>
      </section>

      <StoneReveal
        label={fields["home.stone.label"]}
        title={fields["home.stone.title"]}
        copy={fields["home.stone.copy"]}
        imageFrom={fields["home.stone.imageFrom"]}
        imageFromAlt={fields["home.stone.imageFromAlt"]}
        imageTo={fields["home.stone.imageTo"]}
        imageToAlt={fields["home.stone.imageToAlt"]}
      />

      <section className="relative isolate min-h-[80vh] overflow-hidden bg-near-black text-ivory">
        <SiteImage
          field="home.legacy.image"
          altField="home.legacy.imageAlt"
          src={fields["home.legacy.image"]}
          alt={fields["home.legacy.imageAlt"]}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-near-black/80 via-near-black/45 to-near-black/25" />
        <div className="site-wrap relative z-10 flex min-h-[80vh] items-end py-20">
          <Reveal className="max-w-2xl">
            <EditableText as="p" className="label" field="home.legacy.label" fallback={fields["home.legacy.label"]} />
            <EditableText as="h2" className="display mt-4 text-4xl md:text-6xl" field="home.legacy.title" fallback={fields["home.legacy.title"]} />
            <div className="prose-lab mt-8 text-ivory/90">
              <EditableText as="p" field="home.legacy.p1" fallback={fields["home.legacy.p1"]} />
              <EditableText as="p" field="home.legacy.p2" fallback={fields["home.legacy.p2"]} />
              <EditableText as="p" field="home.legacy.p3" fallback={fields["home.legacy.p3"]} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-near-black py-24 text-ivory md:py-32">
        <Reveal className="site-wrap">
          <EditableText as="h2" className="display text-4xl md:text-6xl" field="home.close.title" fallback={fields["home.close.title"]} />
          <EditableText as="p" className="measure mt-6 text-stone" field="home.close.copy" fallback={fields["home.close.copy"]} />
          <Link href="/contact" className="btn btn-solid mt-10">
            <EditableText field="home.close.cta" fallback={fields["home.close.cta"]} />
          </Link>
        </Reveal>
      </section>
    </>
  );
}

async function LiveHome() {
  return <HomeView content={await loadContent()} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeView content={fallbackSnapshot()} />}>
      <LiveHome />
    </Suspense>
  );
}

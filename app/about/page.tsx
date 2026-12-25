import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EditableText } from "@/components/editor/EditableText";
import { SiteImage } from "@/components/editor/SiteImage";
import { Reveal } from "@/components/Reveal";
import { fallbackSnapshot, loadContent, type ContentSnapshot } from "@/lib/content/store";

export const metadata: Metadata = {
  title: "About",
  description: "Project Olmec is an independent SI/AI laboratory.",
};

const principles = ["explore", "engineer", "apply", "advance"] as const;

function AboutView({ content }: { content: ContentSnapshot }) {
  const fields = content.fields;
  return (
    <>
      <section className="bg-near-black pt-28 pb-16 text-ivory md:pt-32 md:pb-20">
        <div className="site-wrap grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <EditableText as="h1" className="display text-5xl md:text-8xl" field="about.title" fallback={fields["about.title"]} />
            <EditableText as="p" className="mt-5 font-display text-2xl font-light" field="about.subheading" fallback={fields["about.subheading"]} />
            <EditableText as="p" className="measure mt-5 text-ivory/90" field="about.copy" fallback={fields["about.copy"]} />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
            <SiteImage
              field="about.image"
              altField="about.imageAlt"
              src={fields["about.image"]}
              alt={fields["about.imageAlt"]}
              priority
              className="object-contain object-center"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <Reveal className="site-wrap grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <EditableText as="p" className="label" field="about.legacy.label" fallback={fields["about.legacy.label"]} />
          <div>
            <EditableText as="h2" className="display text-4xl md:text-6xl" field="about.legacy.title" fallback={fields["about.legacy.title"]} />
            <div className="prose-lab measure mt-8 text-charcoal/85">
              <EditableText as="p" field="about.legacy.p1" fallback={fields["about.legacy.p1"]} />
              <EditableText as="p" field="about.legacy.p2" fallback={fields["about.legacy.p2"]} />
              <EditableText as="p" field="about.legacy.p3" fallback={fields["about.legacy.p3"]} />
              <EditableText as="p" field="about.legacy.p4" fallback={fields["about.legacy.p4"]} />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-ivory-soft py-24 md:py-32">
        <Reveal className="site-wrap">
          <EditableText as="p" className="label" field="about.mission.label" fallback={fields["about.mission.label"]} />
          <EditableText as="h2" className="display mt-4 max-w-4xl text-4xl md:text-6xl" field="about.mission.title" fallback={fields["about.mission.title"]} />
          <div className="prose-lab measure mt-8 text-charcoal/85">
            <EditableText as="p" field="about.mission.p1" fallback={fields["about.mission.p1"]} />
            <EditableText as="p" field="about.mission.p2" fallback={fields["about.mission.p2"]} />
          </div>
        </Reveal>
      </section>

      <section className="py-24 md:py-32">
        <div className="site-wrap">
          <EditableText as="p" className="label" field="about.principles.label" fallback={fields["about.principles.label"]} />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {principles.map((key) => (
              <div key={key} className="border-t border-[var(--line-dark)] pt-6">
                <EditableText as="h2" className="display text-4xl" field={`about.principles.${key}.title`} fallback={fields[`about.principles.${key}.title`]} />
                <EditableText as="p" className="mt-4 text-charcoal/80" field={`about.principles.${key}.copy`} fallback={fields[`about.principles.${key}.copy`]} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate min-h-[60vh] overflow-hidden">
        <SiteImage
          field="about.landscape.image"
          altField="about.landscape.imageAlt"
          src={fields["about.landscape.image"]}
          alt={fields["about.landscape.imageAlt"]}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-near-black/35" />
      </section>

      <section className="bg-near-black py-20 text-ivory md:py-28">
        <div className="site-wrap">
          <EditableText as="h2" className="display text-4xl md:text-6xl" field="about.close.title" fallback={fields["about.close.title"]} />
          <Link href="/builds" className="btn btn-line mt-8 text-ivory">
            <EditableText field="about.close.cta" fallback={fields["about.close.cta"]} />
          </Link>
        </div>
      </section>
    </>
  );
}

async function LiveAbout() {
  return <AboutView content={await loadContent()} />;
}

export default function AboutPage() {
  return (
    <Suspense fallback={<AboutView content={fallbackSnapshot()} />}>
      <LiveAbout />
    </Suspense>
  );
}

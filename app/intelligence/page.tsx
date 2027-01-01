import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EditableText } from "@/components/editor/EditableText";
import { SiteImage } from "@/components/editor/SiteImage";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { fallbackSnapshot, loadContent, type ContentSnapshot } from "@/lib/content/store";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "How Project Olmec researches, builds, and deploys systems, including selected scientific, policy, and institutional work.",
};

const capabilityNumbers = ["01", "02", "03", "04", "05", "06"] as const;
const processKeys = ["discover", "research", "develop", "deploy"] as const;

function CapabilitiesView({ content }: { content: ContentSnapshot }) {
  const fields = content.fields;
  return (
    <>
      <PageIntro
        label={fields["capabilities.label"]}
        title={fields["capabilities.title"]}
        copy={fields["capabilities.copy"]}
        labelField="capabilities.label"
        titleField="capabilities.title"
        copyField="capabilities.copy"
      />
      <section className="relative isolate min-h-[42vh] overflow-hidden bg-near-black">
        <SiteImage
          field="capabilities.image"
          altField="capabilities.imageAlt"
          src={fields["capabilities.image"]}
          alt={fields["capabilities.imageAlt"]}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-near-black/30" />
      </section>
      <section className="py-20 md:py-28">
        <div className="site-wrap grid gap-px bg-[var(--line-dark)] md:grid-cols-2">
          {capabilityNumbers.map((number) => (
            <Reveal key={number} className="bg-ivory p-8 md:p-10">
              <p className="label">{number}</p>
              <EditableText as="h2" className="display mt-4 text-3xl" field={`capabilities.${number}.title`} fallback={fields[`capabilities.${number}.title`]} />
              <EditableText as="p" className="mt-4 text-charcoal/80" field={`capabilities.${number}.copy`} fallback={fields[`capabilities.${number}.copy`]} />
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-ivory-soft py-20 md:py-28">
        <div className="site-wrap">
          <EditableText as="p" className="label" field="capabilities.process.label" fallback={fields["capabilities.process.label"]} />
          <EditableText as="h2" className="display mt-4 text-4xl md:text-5xl" field="capabilities.process.title" fallback={fields["capabilities.process.title"]} />
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {processKeys.map((key, index) => (
              <div key={key} className="border-t border-[var(--line-dark)] pt-5">
                <p className="label">{String(index + 1).padStart(2, "0")}</p>
                <EditableText as="h3" className="display mt-3 text-3xl" field={`capabilities.process.${key}.title`} fallback={fields[`capabilities.process.${key}.title`]} />
                <EditableText as="p" className="mt-4 text-charcoal/80" field={`capabilities.process.${key}.copy`} fallback={fields[`capabilities.process.${key}.copy`]} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-near-black py-20 text-ivory md:py-28">
        <div className="site-wrap">
          <EditableText as="h2" className="display text-4xl md:text-6xl" field="capabilities.close.title" fallback={fields["capabilities.close.title"]} />
          <EditableText as="p" className="measure mt-6 text-stone" field="capabilities.close.copy" fallback={fields["capabilities.close.copy"]} />
          <Link href="/contact" className="btn btn-solid mt-10">
            <EditableText field="capabilities.close.cta" fallback={fields["capabilities.close.cta"]} />
          </Link>
        </div>
      </section>
    </>
  );
}

async function LiveCapabilities() {
  return <CapabilitiesView content={await loadContent()} />;
}

export default function CapabilitiesPage() {
  return (
    <Suspense fallback={<CapabilitiesView content={fallbackSnapshot()} />}>
      <LiveCapabilities />
    </Suspense>
  );
}

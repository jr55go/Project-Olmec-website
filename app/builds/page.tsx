import type { Metadata } from "next";
import { Suspense } from "react";
import { BuildsExplorer } from "@/components/BuildsExplorer";
import { PageIntro } from "@/components/PageIntro";
import { fallbackSnapshot, loadContent, type ContentSnapshot } from "@/lib/content/store";

export const metadata: Metadata = {
  title: "Builds",
  description: "Scientific agent swarms, policy systems, and digital twins developed within Project Olmec.",
};

function BuildsView({ content }: { content: ContentSnapshot }) {
  const fields = content.fields;
  return (
    <>
      <PageIntro
        label={fields["builds.label"]}
        title={fields["builds.title"]}
        subheading={fields["builds.subheading"]}
        copy={fields["builds.copy"]}
        labelField="builds.label"
        titleField="builds.title"
        subheadingField="builds.subheading"
        copyField="builds.copy"
      />
      <section className="py-16 md:py-24">
        <div className="site-wrap">
          <BuildsExplorer builds={content.builds} />
        </div>
      </section>
    </>
  );
}

async function LiveBuilds() {
  return <BuildsView content={await loadContent()} />;
}

export default function BuildsPage() {
  return (
    <Suspense fallback={<BuildsView content={fallbackSnapshot()} />}>
      <LiveBuilds />
    </Suspense>
  );
}

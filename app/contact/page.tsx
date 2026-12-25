import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { EditableText } from "@/components/editor/EditableText";
import { PageIntro } from "@/components/PageIntro";
import { fallbackSnapshot, loadContent, type ContentSnapshot } from "@/lib/content/store";

export const metadata: Metadata = {
  title: "Contact",
  description: "Connect with Project Olmec to discuss scientific swarms, policy systems, digital twins, and research.",
};

function ContactView({ content }: { content: ContentSnapshot }) {
  const fields = content.fields;
  return (
    <>
      <PageIntro
        label={fields["contact.label"]}
        title={fields["contact.title"]}
        copy={fields["contact.copy"]}
        labelField="contact.label"
        titleField="contact.title"
        copyField="contact.copy"
      />
      <section className="py-16 md:py-24">
        <div className="site-wrap grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <EditableText as="p" className="label" field="contact.inquiry.label" fallback={fields["contact.inquiry.label"]} />
            <EditableText as="h2" className="display mt-4 text-4xl" field="contact.inquiry.title" fallback={fields["contact.inquiry.title"]} />
            <EditableText as="p" className="measure mt-5 text-charcoal/80" field="contact.inquiry.copy" fallback={fields["contact.inquiry.copy"]} />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

async function LiveContact() {
  return <ContactView content={await loadContent()} />;
}

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactView content={fallbackSnapshot()} />}>
      <LiveContact />
    </Suspense>
  );
}

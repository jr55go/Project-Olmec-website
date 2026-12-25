import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Terms of use",
};

export default function TermsPage() {
  return (
    <>
      <PageIntro label="Legal" title="Terms of use" />
      <section className="site-wrap prose-lab measure py-16 text-charcoal/85">
        <p>
          This website presents the public work of Project Olmec, an independent SI/AI laboratory.
        </p>
        <p>
          Content on this site is provided for information. Research notes distinguish exploratory hypotheses from validated findings. Experimental and prototype work is labeled as such and is not offered as a finished product unless a page states otherwise.
        </p>
        <p>
          You may read and share links to public pages. You may not copy the site’s identity, misrepresent laboratory work, or use the contact form for automated or abusive submissions.
        </p>
        <p>
          Project names, the wordmark, and the laboratory mark identify Project Olmec. Image credits are listed on the image credits page.
        </p>
        <p>
          The laboratory may update these terms as the site and its public record change.
        </p>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Privacy policy",
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro label="Legal" title="Privacy policy" />
      <section className="site-wrap prose-lab measure py-16 text-charcoal/85">
        <p>
          Project Olmec collects only the information needed to operate this website and respond to inquiries.
        </p>
        <p>
          If you submit the contact form, the laboratory stores your name, organization if provided, email address, stated interest, and message. A hashed network identifier may be stored briefly to limit automated submissions.
        </p>
        <p>
          Inquiry records are used to review and respond to messages. They are not sold, and they are not used for advertising profiles.
        </p>
        <p>
          This site does not use third-party advertising trackers. Hosting providers may keep standard technical logs required to operate the service.
        </p>
        <p>
          To ask about an inquiry record, use the contact form and identify the email address used in the original message.
        </p>
      </section>
    </>
  );
}

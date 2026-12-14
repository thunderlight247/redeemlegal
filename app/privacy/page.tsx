import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: `How ${site.name} handles information collected through this website.`,
  alternates: { canonical: "/privacy" },
};

const updated = "14 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Notice" />
      <section className="wrap max-w-3xl space-y-4 py-16 leading-relaxed text-muted">
        <p className="text-sm">Last updated {updated}.</p>
        <p>
          This notice explains what information {site.name} (&ldquo;Redeem&rdquo;, &ldquo;we&rdquo;) collects through this website, why, and what choices you have. We handle personal data in line with the Data Protection Act, 2012 (Act 843).
        </p>

        <h2 className="pt-6 font-display text-3xl font-semibold text-ink">What We Collect</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong className="text-ink">Website analytics.</strong> We use Google Analytics to understand how visitors use the site, for example which pages are read and whether the WhatsApp, call, email or directions links are pressed. Google Analytics uses cookies and collects information such as your device, browser, approximate location and the pages you visit. It does not give us your name or contact details.
          </li>
          <li>
            <strong className="text-ink">Article comments.</strong> If you comment on an article, we store your name, your comment and, if you choose to give it, your email address. Your name and comment are shown publicly once we have reviewed and approved them. Your email address is never shown and is only used if we need to contact you about your comment. Comments are stored with Sanity, the content service that runs our publications.
          </li>
          <li>
            <strong className="text-ink">WhatsApp, phone and email.</strong> The enquiry buttons open WhatsApp, your phone app or your email app with a message you can edit. Nothing is sent to this website. Messages you send are handled by WhatsApp, your phone network or your email provider under their own terms, and by Redeem to answer your enquiry.
          </li>
        </ul>

        <h2 className="pt-6 font-display text-3xl font-semibold text-ink">What We Do Not Do</h2>
        <p>We do not sell your information, and we do not use the website to collect identification numbers, copies of documents or payment details.</p>

        <h2 className="pt-6 font-display text-3xl font-semibold text-ink">Sensitive Information</h2>
        <p>
          Please do not post personal details, Ghana Card numbers or information about your matter in a public comment. When you visit the office, your identity documents are checked in person, as the commissioning of affidavits and declarations requires.
        </p>

        <h2 className="pt-6 font-display text-3xl font-semibold text-ink">Your Choices</h2>
        <p>
          You can block or delete cookies in your browser settings, or use Google&rsquo;s opt-out browser add-on for Google Analytics. You can ask us to see, correct or delete a comment or other information you have given us through this website by writing to{" "}
          <a href={site.emailHref} className="font-medium text-gold-deep underline underline-offset-4">{site.email}</a> or messaging {site.phoneDisplay}.
        </p>

        <h2 className="pt-6 font-display text-3xl font-semibold text-ink">Changes</h2>
        <p>If we change how the website handles information, we will update this page and the date at the top.</p>
      </section>
    </>
  );
}

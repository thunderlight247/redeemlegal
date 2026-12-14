import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import EnquiryBuilder from "@/components/EnquiryBuilder";
import MapSection from "@/components/MapSection";
import ContactMethodsList from "@/components/ContactMethodsList";
import { languages, site, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and Offices in Ashaiman",
  description: "Contact Redeem Publication and Legal Consult by WhatsApp, phone or email. Offices inside Ashaiman Old District Court, Goshen (Sebrepor) and Tema (Michel Camp).",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Speak with Redeem">
        WhatsApp is the quickest way to start. Tell us what you need and the business will respond with next steps.
      </PageHero>

      <section className="bg-ivory">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-2">
          <Reveal>
            <h2 className="h-display text-4xl">{site.name}</h2>
            <ContactMethodsList />
            <p className="mt-5 text-sm text-muted">Hours may differ between offices. Please message first to confirm that someone is available before you visit.</p>
            <p className="mt-2 text-sm text-muted">Staff can explain things in {languages.join(", ")}.</p>
            <p className="mt-2 text-sm text-muted">
              Follow Redeem on{" "}
              {socials.map((s, i) => (
                <span key={s.name}>
                  {i > 0 ? " and " : ""}
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="font-medium text-gold-deep underline underline-offset-4">{s.name}<span className="sr-only"> (opens in a new tab)</span></a>
                </span>
              ))}
              .
            </p>
          </Reveal>
          <Reveal><EnquiryBuilder /></Reveal>
        </div>
      </section>

      <MapSection />
    </>
  );
}

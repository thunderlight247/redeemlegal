"use client";

import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { site, whatsappLink } from "@/lib/site";

export default function ContactMethodsList() {
  return (
    <ul className="mt-8 divide-y divide-line border-y border-line bg-white">
      {/* WhatsApp */}
      <li>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            sendGAEvent("event", "whatsapp_click", {
              contact_method: "whatsapp",
              placement: "contact_page_row",
            })
          }
          className="flex items-center gap-4 p-5 transition-colors hover:bg-ivory"
        >
          <MessageCircle className="h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
          <span>
            <span className="block text-xs font-semibold uppercase tracking-widest text-gold-deep">
              WhatsApp
            </span>
            <span className="block text-sm">Message us directly</span>
          </span>
          <span className="sr-only"> (opens WhatsApp in a new tab)</span>
        </a>
      </li>

      {/* Telephone */}
      <li>
        <a
          href={site.phoneHref}
          onClick={() =>
            sendGAEvent("event", "phone_click", {
              contact_method: "phone",
              placement: "contact_page_row",
            })
          }
          className="flex items-center gap-4 p-5 transition-colors hover:bg-ivory"
        >
          <Phone className="h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
          <span>
            <span className="block text-xs font-semibold uppercase tracking-widest text-gold-deep">
              Telephone
            </span>
            <span className="block text-sm">{site.phoneDisplay}</span>
          </span>
        </a>
      </li>

      {/* Email */}
      <li>
        <a
          href={site.emailHref}
          onClick={() =>
            sendGAEvent("event", "email_click", {
              placement: "contact_page_row",
            })
          }
          className="flex items-center gap-4 p-5 transition-colors hover:bg-ivory"
        >
          <Mail className="h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
          <span>
            <span className="block text-xs font-semibold uppercase tracking-widest text-gold-deep">
              Email
            </span>
            <span className="block text-sm">{site.email}</span>
          </span>
        </a>
      </li>

      {/* Opening Hours */}
      <li>
        <div className="flex items-center gap-4 p-5 text-muted">
          <Clock className="h-5 w-5 shrink-0 text-gold-deep" aria-hidden="true" />
          <span>
            <span className="block text-xs font-semibold uppercase tracking-widest text-gold-deep">
              Opening hours
            </span>
            <span className="block text-sm">{site.hours}</span>
          </span>
        </div>
      </li>
    </ul>
  );
}

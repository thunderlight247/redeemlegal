"use client";

import { MessageCircle } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { whatsappLink } from "@/lib/site";

type Props = {
  message?: string;
  variant?: "gold" | "dark" | "line-light" | "line-dark";
  children?: React.ReactNode;
  className?: string;
  placement?: string;
};

export default function WhatsAppButton({
  message,
  variant = "gold",
  children = "Enquire on WhatsApp",
  className = "",
  placement = "general",
}: Props) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        sendGAEvent("event", "whatsapp_click", {
          contact_method: "whatsapp",
          placement,
        })
      }
      className={`btn btn-${variant} ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {children}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}

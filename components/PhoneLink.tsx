"use client";

import { Phone } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { site } from "@/lib/site";

type Props = {
  className?: string;
  children?: React.ReactNode;
  placement?: string;
  showIcon?: boolean;
  iconClassName?: string;
};

export default function PhoneLink({
  className = "",
  children,
  placement = "general",
  showIcon = true,
  iconClassName = "h-4 w-4 text-gold shrink-0",
}: Props) {
  return (
    <a
      href={site.phoneHref}
      onClick={() =>
        sendGAEvent("event", "phone_click", {
          contact_method: "phone",
          placement,
        })
      }
      className={className}
    >
      {showIcon && <Phone className={iconClassName} aria-hidden="true" />}
      {children || site.phoneDisplay}
    </a>
  );
}

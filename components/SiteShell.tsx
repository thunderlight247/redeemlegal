"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) {
    return <div className="min-h-screen">{children}</div>;
  }

  return (
    <SmoothScroll>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </SmoothScroll>
  );
}

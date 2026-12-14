import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Editorial Studio | Redeem Publication & Legal Consult" },
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <div className="h-screen w-screen overflow-hidden">{children}</div>;
}

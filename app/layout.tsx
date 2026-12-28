import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  title: "MasirNama",
  description: "Early-development open-source platform for tracking student academic progress; not yet production-ready.",
  openGraph: {
    title: "MasirNama",
    description: "Early-development open-source platform for tracking student academic progress; not yet production-ready.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "MasirNama",
    description: "Early-development open-source platform for tracking student academic progress; not yet production-ready.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}

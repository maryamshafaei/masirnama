import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  title: "MasirNama",
  description: "Open-source student academic progress platform",
  openGraph: {
    title: "MasirNama",
    description: "Open-source student academic progress platform",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "MasirNama",
    description: "Open-source student academic progress platform",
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

import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://maryamshafaei.github.io/masirnama/"),
  title: "MasirNama",
  description: "Open-source student academic progress platform",
  alternates: {
    canonical: "https://maryamshafaei.github.io/masirnama/",
  },
  openGraph: {
    type: "website",
    url: "https://maryamshafaei.github.io/masirnama/",
    siteName: "MasirNama",
    title: "MasirNama",
    description: "Open-source student academic progress platform",
  },
  twitter: {
    card: "summary",
    title: "MasirNama",
    description: "Open-source student academic progress platform",
  },
  robots: {
    index: true,
    follow: true,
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

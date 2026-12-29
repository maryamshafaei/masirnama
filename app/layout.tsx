import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://maryamshafaei.github.io"),
  title: "MasirNama | Academic Progress Tracking & Analytics",
  applicationName: "MasirNama",
  authors: [{ name: "Maryam Shafaei", url: "https://maryamshafaei.github.io/" }],
  creator: "Maryam Shafaei",
  publisher: "Maryam Shafaei",
  description: "An open-source platform for recording, analyzing, and visualizing students' academic progress. Early development; not production-ready.",
  alternates: { canonical: "/masirnama/" },
  openGraph: {
    title: "MasirNama | Academic Progress Tracking & Analytics",
    description: "An open-source platform for recording, analyzing, and visualizing students' academic progress. Early development; not production-ready.",
    url: "https://maryamshafaei.github.io/masirnama/",
    siteName: "MasirNama by Maryam Shafaei",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "MasirNama | Academic Progress Tracking & Analytics",
    description: "An open-source platform for recording, analyzing, and visualizing students' academic progress. Early development; not production-ready.",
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

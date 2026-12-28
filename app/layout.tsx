import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Shell from "@/components/Shell";

export const metadata: Metadata = {
  metadataBase: new URL("https://maryamshafaei.github.io"),
  title: "MasirNama",
  description: "An open-source platform for recording, analyzing, and visualizing students' academic progress. Early development; not production-ready.",
  alternates: { canonical: "/masirnama/" },
  openGraph: {
    title: "MasirNama",
    description: "An open-source platform for recording, analyzing, and visualizing students' academic progress. Early development; not production-ready.",
    url: "https://maryamshafaei.github.io/masirnama/",
    siteName: "MasirNama",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "MasirNama",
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

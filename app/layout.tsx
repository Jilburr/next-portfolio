import type { Metadata } from "next";
import "./globals.css";
import { getIntro } from "@/lib/content";

const intro = getIntro();

export const metadata: Metadata = {
  title: `${intro.name} — Frontend Developer`,
  description: intro.tagline,
  openGraph: {
    title: `${intro.name} — Frontend Developer`,
    description: intro.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

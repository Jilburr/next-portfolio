import type { Metadata } from "next";
import "./globals.css";
import { getIntro } from "@/lib/content";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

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
      <head>
        <noscript>
          {/* Without JS the scroll/fill animations can't run — force everything visible. */}
          <style>{`.reveal{opacity:1!important;transform:none!important}.skill-fill{transition:none!important}.hero-spacer{visibility:visible!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}

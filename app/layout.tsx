import type { Metadata } from "next";
import "./globals.css";
import { getIntro } from "@/lib/content";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

const intro = getIntro();

export const metadata: Metadata = {
  title: `${intro.name} · Frontend Engineer`,
  description: intro.tagline,
  openGraph: {
    title: `${intro.name} · Frontend Engineer`,
    description: intro.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Apply stored theme before first paint to avoid a flash of wrong colours. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme'),p=window.matchMedia('(prefers-color-scheme:dark)').matches;if(t==='dark'||(t===null&&p))document.documentElement.classList.add('dark')}catch(e){}})()`,
          }}
        />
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

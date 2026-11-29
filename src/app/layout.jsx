import { Pixelify_Sans, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { site, profile, socialLinks } from "@/data/PortfolioData";
import "./globals.css";

const pixel = Pixelify_Sans({ subsets: ["latin"], weight: ["500"], variable: "--font-pixelify", display: "swap" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${profile.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: site.keywords,
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  alternates: { canonical: "/" },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.name} · ${site.name}`,
    title: site.title,
    description: site.description,
    locale: "en_US",
    firstName: profile.givenName,
    lastName: profile.familyName,
    username: profile.handle,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  other: { "profile:username": profile.handle },
  category: "technology",
};

export const viewport = {
  themeColor: "#237373",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before paint: show boot cover on first visit per session, unless the
// visitor prefers reduced motion or is a crawler/audit tool.
const bootScript = `try{if(!sessionStorage.getItem("jpos-booted")&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!/bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent))document.documentElement.dataset.boot="1"}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${pixel.variable} ${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        {socialLinks.map((s) => (
          <link key={s.id} rel="me" href={s.url} />
        ))}
      </head>
      <body>
        <div className="boot-cover" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

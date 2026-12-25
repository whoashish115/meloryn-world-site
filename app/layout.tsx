import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, Nunito, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const pixel = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel", weight: ["400", "500", "600", "700"] });
const body = Nunito({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const SITE = "https://meloryn.whoashish.com";
const TITLE = "Meloryn: a platformer dreamed by a neural network";
const DESCRIPTION =
  "An original pixel-art platformer played inside a 180M-parameter diffusion world model that draws every frame from your button presses, live on an RTX 3050.";
const OG_IMAGE = { url: "/og.png", width: 1200, height: 630, alt: "Lumi, the heroine of Meloryn, next to the title: a platformer dreamed by a neural network" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Meloryn",
  keywords: [
    "Meloryn", "world model", "diffusion transformer", "neural game engine", "action-conditioned video generation",
    "pixel art", "platformer", "rectified flow", "interactive diffusion", "machine learning",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Meloryn",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
  icons: { icon: "/media/icon.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ededed" },
    { media: "(prefers-color-scheme: dark)", color: "#121215" },
  ],
};

// What search engines read about the project (schema.org).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Meloryn",
  headline: TITLE,
  description: DESCRIPTION,
  url: SITE,
  image: `${SITE}/og.png`,
  codeRepository: "https://github.com/whoashish115/meloryn-world",
  programmingLanguage: "Python",
  license: "https://www.apache.org/licenses/LICENSE-2.0",
  keywords: "world model, diffusion transformer, pixel-art platformer, interactive video generation",
};

// Sets the day/night theme before first paint (saved choice, else the system preference).
const themeScript = `(function(){try{var t=localStorage.getItem("meloryn-theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"night":"day"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="day"}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

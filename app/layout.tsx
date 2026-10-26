import type { Metadata } from "next";
import { Pixelify_Sans, Nunito, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const pixel = Pixelify_Sans({ subsets: ["latin"], variable: "--font-pixel", weight: ["400", "500", "600", "700"] });
const body = Nunito({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Meloryn",
  description:
    "Meloryn: learning to dream a 2D platformer with a small action-conditioned diffusion world model.",
  icons: { icon: "/media/icon.png" },
};

// Sets the day/night theme before first paint (saved choice, else the system preference).
const themeScript = `(function(){try{var t=localStorage.getItem("meloryn-theme");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"night":"day"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="day"}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${pixel.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SiteBackground } from "@/components/background/site-background";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: "Ameer Hamza — Senior Software Engineer & Mobile App Lead",
  description:
    "Portfolio of Ameer Hamza, Senior Software Engineer with 3+ years building Next.js, NestJS, React Native apps (TanStack Query, Deepgram Nova-3, AI Superbills, Firebase), and cloud deployments on AWS EC2, Hostinger VPS, and Hetzner.",
  openGraph: {
    title: "Ameer Hamza — Senior Software Engineer & Mobile App Lead",
    description:
      "Design-to-deployment engineering across Next.js, NestJS, React Native, TanStack Query, AI voice pipelines, PostgreSQL, MongoDB, and cloud infrastructure.",
    type: "website",
    siteName: "Ameer Hamza",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <SiteBackground />
        {children}
      </body>
    </html>
  );
}

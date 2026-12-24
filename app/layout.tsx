import type { Metadata } from "next";
import "./globals.css";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  title: "Surya Portfolio",
  description: "Portfolio of Surya, a passionate Full Stack Web Developer, Open Source Contributor, and VIT Scholar. Tactical Infiltration & Backend Architecture.",
  keywords: [
    "Surya",
    "Portfolio",
    "Web Developer",
    "Full Stack Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "Node 77",
    "Open Source Contributor",
    "VIT Scholar",
  ],
  authors: [{ name: "Surya" }],
  creator: "Surya",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio.surya.dev", // Replace with actual domain
    title: "Surya | Full Stack Web Developer",
    description: "Portfolio of Surya, a passionate Full Stack Web Developer, Open Source Contributor, and VIT Scholar.",
    siteName: "Surya Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surya | Full Stack Web Developer",
    description: "Portfolio of Surya, a passionate Full Stack Web Developer, Open Source Contributor, and VIT Scholar.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Domine:ital,wght@0,400;0,700;1,400&family=JetBrains+Mono:wght@400;700&family=Space+Mono:wght@400;700&family=Old+Standard+TT:ital,wght@0,400;0,700;1,400&family=Press+Start+2P&display=swap"
        />
      </head>
      <body className="bg-black text-[#e5e2e1] min-h-screen selection:bg-[#3a3530] selection:text-[#eaddcf]">
        <Preloader />
        {children}
      </body>
    </html>
  );
}

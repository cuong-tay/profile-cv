import type { Metadata } from "next";

import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/700.css";
import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

import "./globals.css";

export const metadata: Metadata = {
  title: "Vu Manh Cuong | Software Engineer",
  description:
    "Software Engineer focused on backend systems, real-time platforms, and AI-assisted product engineering.",
  openGraph: {
    title: "Vu Manh Cuong | Software Engineer",
    description:
      "Backend-heavy engineer with experience in Spring Boot, real-time systems, AI moderation, and cloud delivery.",
    url: "https://cuongtay.me",
    siteName: "Vu Manh Cuong Profile",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vu Manh Cuong | Software Engineer",
    description:
      "Backend-heavy engineer with experience in Spring Boot, real-time systems, AI moderation, and cloud delivery.",
  },
  metadataBase: new URL("https://cuongtay.me"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className="bg-paper font-serif-body text-ink antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

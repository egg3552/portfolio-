import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://maportfolio.dev/";
const SITE_NAME = "Matthew Alden Portfolio";
const TITLE = "Matthew Alden | Full-Stack Web Developer";
const DESCRIPTION =
  "Full-stack web developer building modern, responsive websites and web applications with React, Next.js, Python and Django. Code Institute certified.";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Matthew Alden",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Matthew Alden" }],
  creator: "Matthew Alden",
  publisher: "Matthew Alden",
  category: "technology",
  keywords: [
    "Matthew Alden",
    "Full-stack developer",
    "Web developer",
    "Portfolio",
    "React developer",
    "Next.js developer",
    "Python developer",
    "Django developer",
    "Code Institute",
    "Web design",
    "Frontend developer",
    "Backend developer",
  ],
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
  className={`${interSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}

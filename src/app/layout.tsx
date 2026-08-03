import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://maportfolio.dev/";
const SITE_NAME = "M.A. Studio";
const TITLE = "M.A. Studio | Bespoke Websites, Web Apps & Tailored SEO";
const DESCRIPTION =
  "Founder-led studio building bespoke brochure websites, full web applications, and tailored SEO for each product.";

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
    template: "%s | M.A. Studio",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Matthew Alden" }],
  creator: "Matthew Alden",
  publisher: "M.A. Studio",
  category: "technology",
  keywords: [
    "Matthew Alden",
    "M.A. Studio",
    "MA Studio",
    "Full-stack developer",
    "Web developer",
    "Bespoke websites",
    "Brochure websites",
    "Full web apps",
    "Web application development",
    "SaaS co-founder",
    "Founder-led web development",
    "Tailored SEO",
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
    images: [
      {
        url: "/og-ma-studio.png",
        width: 1200,
        height: 630,
        alt: "M.A. Studio | Bespoke Websites, Web Apps & Tailored SEO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-ma-studio.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F3F0E7",
  colorScheme: "light",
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
      <body className="min-h-[100dvh] flex flex-col font-sans">{children}</body>
    </html>
  );
}

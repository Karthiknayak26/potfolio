import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | KARTHIKVERSE",
    default: "Karthik Nayak — AI/ML Engineer & Robotics Innovator",
  },
  description:
    "KarthikVerse is the engineering portfolio of Karthik Nayak — an AI/ML engineer, full-stack developer and robotics innovator building intelligent systems and practical software that solve real-world problems.",
  keywords: [
    "Karthik Nayak",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Robotics",
    "Computer Vision",
    "Manipal",
    "Portfolio",
  ],
  authors: [{ name: "Karthik Nayak", url: "https://github.com/Karthiknayak26" }],
  creator: "Karthik Nayak",
  publisher: "Karthik Nayak",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    title: "KARTHIKVERSE — Engineering Intelligence. Building What's Next.",
    description:
      "I build intelligent systems and practical software that solve real-world problems. AI/ML, computer vision, full-stack engineering and agricultural robotics.",
    siteName: "KARTHIKVERSE",
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: "KARTHIKVERSE preview",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KARTHIKVERSE — Engineering Intelligence. Building What's Next.",
    description:
      "AI/ML Engineer | Full-Stack Developer | Robotics Innovator",
    images: ["/images/og.png"],
    creator: "@Karthiknayak26",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050807",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-primary/30 selection:text-[#020b06]">
        <Navbar />
        <main className="flex-1 pt-16 md:pt-20 relative overflow-x-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

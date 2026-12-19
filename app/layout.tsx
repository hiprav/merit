import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Study Abroad Consultancy in Mumbai | Merit Education",
  description:
    "Merit is a study abroad consultancy in Mumbai helping students study in South Korea, Australia and the UK, including master's programs, admissions, scholarships and student visas.",
  keywords: [
    "Study Abroad",
    "Study abroad Consultancy in Mumbai",
    "Study in south korea",
    "study in Australia",
    "Study in UK",
    "Master in South korea",
    "master in australia",
    "Master in UK",
  ],
  authors: [{ name: "Merit Education & Migration Services" }],
  creator: "Merit Education & Migration Services",
  publisher: "Merit Education & Migration Services",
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
    title: "Study Abroad Consultancy in Mumbai | Merit Education",
    description:
      "Personalised study abroad guidance from Mumbai for South Korea, Australia, the UK and more.",
    siteName: "Merit Education & Migration Services",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Study Abroad Consultancy in Mumbai | Merit Education",
    description:
      "Personalised study abroad guidance from Mumbai for South Korea, Australia, the UK and more.",
  },
  icons: {
    icon: "/merit-fav.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

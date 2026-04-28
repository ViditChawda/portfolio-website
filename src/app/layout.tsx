import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://viditchawda.com'),
  title: {
    default: "Vidit Chawda | Software Developer",
    template: "%s | Vidit Chawda"
  },
  description:
    "Portfolio of Vidit Chawda — a passionate software developer crafting modern, performant web experiences.",
  keywords: [
    "Vidit Chawda",
    "Software Developer",
    "Portfolio",
    "Web Developer",
    "Full Stack Developer",
    "React",
    "Next.js"
  ],
  authors: [{ name: "Vidit Chawda" }],
  creator: "Vidit Chawda",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://viditchawda.com",
    title: "Vidit Chawda | Software Developer",
    description: "Portfolio of Vidit Chawda — a passionate software developer crafting modern, performant web experiences.",
    siteName: "Vidit Chawda Portfolio",
    images: [
      {
        url: "/og-image.png", // Assuming user adds this file in public folder later
        width: 1200,
        height: 630,
        alt: "Vidit Chawda Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidit Chawda | Software Developer",
    description: "Portfolio of Vidit Chawda — a passionate software developer crafting modern, performant web experiences.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0a] lg:px-4 lg:pt-4">
        <div className="flex-1 w-full bg-[#222222] lg:rounded-t-[2.5rem] lg:border-t lg:border-l lg:border-r border-white/10 overflow-x-hidden relative shadow-2xl flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

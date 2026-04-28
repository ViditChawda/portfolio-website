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
      <body className="min-h-full flex flex-col relative bg-[#222222]">
        <div 
          className="fixed inset-0 pointer-events-none z-0" 
          style={{
            backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px"
          }}
        />
        <div className="relative z-10 flex flex-col flex-1">
          {children}
        </div>
      </body>
    </html>
  );
}

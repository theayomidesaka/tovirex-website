import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://tovirex.com'),
  title: {
    default: "Tovirex | Communicate with Clarity",
    template: "%s | Tovirex",
  },
  description: "We provide integrated marketing and communications services designed to strengthen visibility, shape perception, and drive meaningful results.",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://tovirex.com",
    title: "Tovirex | Marketing & Media Agency",
    description: "Integrated marketing and communications services designed to strengthen visibility, shape perception, and drive meaningful results.",
    siteName: "Tovirex",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tovirex | Marketing & Media Agency",
    description: "Integrated marketing and communications services designed to strengthen visibility, shape perception, and drive meaningful results.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MarketingAgency",
  "name": "Tovirex",
  "url": "https://tovirex.com",
  "description": "We provide integrated marketing and communications services designed to strengthen visibility, shape perception, and drive meaningful results.",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "NG"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+2349161032000",
    "contactType": "customer service"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen font-sans flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

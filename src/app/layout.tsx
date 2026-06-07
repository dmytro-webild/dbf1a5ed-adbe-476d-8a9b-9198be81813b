import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'GrowthCatalyst Agency | Marketing that Drives Measurable Business Growth',
  description: 'GrowthCatalyst Agency delivers data-driven marketing strategies for B2B and e-commerce brands, specializing in SEO, paid media, and content to maximize ROI and scale your business.',
  openGraph: {
    "title": "GrowthCatalyst Agency | Marketing that Drives Measurable Business Growth",
    "description": "GrowthCatalyst Agency delivers data-driven marketing strategies for B2B and e-commerce brands, specializing in SEO, paid media, and content to maximize ROI and scale your business.",
    "url": "https://www.growthcatalyst.com",
    "siteName": "GrowthCatalyst Agency",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/shoulder-view-african-american-startup-employee-looking-laptop-screen-with-business-analytics-charts-sitting-desk-close-focus-portable-computer-display-with-sales-results_482257-38698.jpg",
        "alt": "Marketing Agency Team Collaboration"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "GrowthCatalyst Agency | Marketing that Drives Measurable Business Growth",
    "description": "GrowthCatalyst Agency delivers data-driven marketing strategies for B2B and e-commerce brands, specializing in SEO, paid media, and content to maximize ROI and scale your business.",
    "images": [
      "http://img.b2bpic.net/free-photo/shoulder-view-african-american-startup-employee-looking-laptop-screen-with-business-analytics-charts-sitting-desk-close-focus-portable-computer-display-with-sales-results_482257-38698.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

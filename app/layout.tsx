import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { clinicData } from "@/lib/clinic-data";
import "../styles/globals.css";

const { seo } = clinicData;

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.siteUrl,
    siteName: clinicData.clinic.name,
    images: [{ url: seo.openGraphImage, alt: clinicData.clinic.name }],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.openGraphImage]
  },
  alternates: { canonical: seo.siteUrl }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  );
}


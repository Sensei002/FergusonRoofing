import type { Metadata, Viewport } from "next";
import { SiteChrome } from "@/components/site-chrome";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://fergusonroof.com"),
  title: {
    default: "Ferguson Roofing | New Hampshire Roofing Craftsmanship Since 1969",
    template: "%s | Ferguson Roofing"
  },
  description: "Family-owned roofing craftsmanship in New Hampshire since 1969. Residential and commercial roofing, repairs, restoration, and free estimates.",
  openGraph: {
    type: "website",
    siteName: "Ferguson Roofing",
    title: "Ferguson Roofing | Crafted with Care Since 1969",
    description: "Family-owned roofing craftsmanship for New Hampshire homes and businesses."
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#182722"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><SiteChrome footer={<SiteFooter />}>{children}</SiteChrome></body>
    </html>
  );
}

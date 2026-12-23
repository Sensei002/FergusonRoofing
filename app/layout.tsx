import type { Metadata, Viewport } from "next";
import { SiteChrome } from "@/components/site-chrome";
import { SiteFooter } from "@/components/site-footer";
import { getEntry } from "@/lib/content";
import "lenis/dist/lenis.css";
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

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const settings = await getEntry("site_settings", "business");
  const data = settings?.data ?? {};
  const phone = String(data.phone ?? "(603) 399-4470");
  const email = String(data.email ?? "TJ@FergusonRoof.com");
  const address = String(data.address ?? "PO Box 81, Westmoreland, NH 03467");
  return (
    <html lang="en">
      <body><SiteChrome phone={phone} footer={<SiteFooter phone={phone} email={email} address={address} />}>{children}</SiteChrome></body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://leaselens.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LeaseLens | Understand your lease before you sign",
    template: "%s | LeaseLens"
  },
  description:
    "LeaseLens helps college students spot confusing lease clauses, hidden costs, and tenant obligations in plain English.",
  applicationName: "LeaseLens",
  keywords: [
    "lease analyzer",
    "student housing",
    "apartment lease",
    "tenant education",
    "college apartment"
  ],
  authors: [{ name: "LeaseLens" }],
  creator: "LeaseLens",
  openGraph: {
    title: "LeaseLens",
    description:
      "A polished, local-first lease analyzer for students reviewing apartment leases.",
    url: siteUrl,
    siteName: "LeaseLens",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "LeaseLens",
    description:
      "Spot common lease risks before signing. Educational, local-first, and built for students."
  }
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
  colorScheme: "light"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

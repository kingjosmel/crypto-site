import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shopnorthstar.store"),
  title: {
    default: "Northstar | Black Friday Luxury Deals · Up to 25% Off · 24-Hour USA Delivery",
    template: "%s | Northstar",
  },
  description: "Black Friday deals happening now: 10%–25% off authenticated designer bags, apparel, and luxury footwear with guaranteed 24-hour USA delivery.",
  openGraph: {
    title: "Northstar | Black Friday Luxury Deals · Up to 25% Off · 24-Hour USA Delivery",
    description: "Black Friday deals happening now: 10%–25% off authenticated designer bags, apparel, and luxury footwear with guaranteed 24-hour USA delivery.",
    url: "https://shopnorthstar.store",
    siteName: "Northstar",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Northstar | Black Friday Luxury Deals · Up to 25% Off · 24-Hour USA Delivery",
    description: "Black Friday deals happening now: 10%–25% off authenticated designer bags, apparel, and luxury footwear with guaranteed 24-hour USA delivery.",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-[#0f0f0f] selection:bg-[#0f0f0f] selection:text-white">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

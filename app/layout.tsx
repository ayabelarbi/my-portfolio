import type { Metadata, Viewport } from "next";
import Shell from "@/components/Shell";
import "./globals.css";

// Absolute base for the share preview image: the production domain on Vercel, localhost otherwise.
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Aya Belarbi · Full-stack & Product Engineer",
  description:
    "Full-stack & product engineer in Paris. I take products from idea to production: fintech, Web3, mobile and generative AI. Founder of Samara Stories.",
  openGraph: {
    title: "Aya Belarbi · Full-stack & Product Engineer",
    description: "I take products from idea to production: fintech, Web3, mobile and generative AI.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ECE7DF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}

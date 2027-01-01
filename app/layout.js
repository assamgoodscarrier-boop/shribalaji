import "./globals.css";
import AuthSessionProvider from "@/components/providers/AuthSessionProvider";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://shribalajitransport.in",
  ),
  title: "Shri Balaji Transport | Logistics & Cargo",
  description:
    "Premium pan-India freight and logistics services with FTL, PTL, express cargo, warehousing, and Northeast network support. Book, track, and manage shipments with Shri Balaji Transport.",
  keywords: [
    "logistics",
    "transport",
    "freight",
    "FTL",
    "PTL",
    "Northeast",
    "Shri Balaji Transport",
  ],
  openGraph: {
    title: "Shri Balaji Transport | Logistics & Cargo",
    description:
      "Reliable pan-India freight, FTL, PTL, express cargo, warehousing, and Northeast logistics.",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://shribalajitransport.in",
    siteName: "Shri Balaji Transport",
    type: "website",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/brand/sbt-logo.png",
    apple: "/brand/sbt-logo.png",
    shortcut: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: "#DC2626",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>{children}</AuthSessionProvider>
      </body>
    </html>
  );
}

import "./globals.css";
import AuthSessionProvider from "@/components/providers/AuthSessionProvider";

export const metadata = {
  title: "Shri Balaji Transport",
  description: "Shri Balaji Transport logistics and transport services.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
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

import type { Metadata } from "next";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";

export const metadata: Metadata = {
  title: "PalSourcing — Trusted Cross-Border Procurement Platform",
  description:
    "PalSourcing connects global buyers with verified sourcing experts. Fixed monthly fee, zero markup on goods. Transparent, trustworthy cross-border procurement.",
  keywords: [
    "cross-border procurement",
    "sourcing agent",
    "global sourcing",
    "procurement platform",
    "verified sourcing experts",
  ],
  openGraph: {
    title: "PalSourcing — Trusted Cross-Border Procurement",
    description:
      "Fixed monthly fee. Zero markup. Verified sourcing experts worldwide.",
    type: "website",
    siteName: "PalSourcing",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <UserProvider>{children}</UserProvider>
      </body>
    </html>
  );
}

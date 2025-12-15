import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eleven Fantasy",
  description: "Fantasy football game",
  manifest: "/manifest.json",
  themeColor: "#B851D5",
  viewport:
    "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Eleven Fantasy",
  },
  openGraph: {
    title: "Eleven Fantasy",
    description: "Fantasy football game",
    images: [
      {
        url: "https://bolt.new/static/og_default.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eleven Fantasy",
    description: "Fantasy football game",
    images: [
      {
        url: "https://bolt.new/static/og_default.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#B851D5" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="bg-white">{children}</body>
    </html>
  );
}

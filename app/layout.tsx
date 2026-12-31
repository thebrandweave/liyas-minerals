import type { Metadata } from "next";
import { withBasePath } from "@/lib/basePath";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liyas Minerals | Refreshing Drinks – Kosovo Since 1994",
  description:
    "Discover the taste of innovation with Liyas Minerals Kosovo’s leading soft drink producer. We deliver bold flavors that refresh generations",
  icons: {
    icon: [
      { url: withBasePath("/images/favicon-32x32.png"), sizes: "32x32", type: "image/png" },
      { url: withBasePath("/images/favicon-16x16.png"), sizes: "16x16", type: "image/png" },
    ],
    apple: withBasePath("/images/apple-touch-icon.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Courgette&family=Outfit:wght@100..900&display=swap"
        />
      </head>
      <body className="antialiased bg-[#E9E7DC] text-[#000E47] text-center overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

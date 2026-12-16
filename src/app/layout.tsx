import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gurman Photo Video | NYC Luxury Weddings & Times Square Billboards",
  description:
    "Alexander Gurman — 4.9★ across 274 Google reviews in Brooklyn & Manhattan. Luxury wedding photography, drone cinematography, fashion editorials, and Times Square digital billboard features.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#F5B700] selection:text-[#060608]">
        {children}
      </body>
    </html>
  );
}

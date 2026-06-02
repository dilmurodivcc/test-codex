import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Udevs IT Company",
  description: "A short landing page for Udevs, a modern IT company.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

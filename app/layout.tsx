import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local Content Scout - Virlo-Powered Marketing Intelligence",
  description: "Discover high-performing short-form content strategies for your local business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

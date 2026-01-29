import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Treasury - AI Financial Management",
  description: "AI-native financial management platform for SMBs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}

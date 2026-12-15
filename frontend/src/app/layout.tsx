import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreepad Infotech | Web, AI, Mobile & ERP Services",
  description:
    "Build websites, AI agents, mobile apps, digital marketing, and ERP systems with Shreepad Infotech. Explore practical technology services, expert delivery, and ongoing support.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

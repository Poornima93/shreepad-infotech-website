import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shreepad-infotech-website.vercel.app"),
  title: {
    default: "Shreepad Infotech | Web, AI, Mobile & ERP Services",
    template: "%s | Shreepad Infotech",
  },
  description:
    "Build websites, AI agents, mobile apps, digital marketing, and ERP systems with Shreepad Infotech. Explore practical technology services, expert delivery, and ongoing support.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Shreepad Infotech",
    title: "Shreepad Infotech | Web, AI, Mobile & ERP Services",
    description:
      "Websites, AI agents, mobile apps, digital marketing, ERP, cloud, and IT services with expert delivery and ongoing support.",
    url: "https://shreepad-infotech-website.vercel.app/",
    images: [{ url: "/images/stock/modern-office.jpg", alt: "Modern technology workplace" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreepad Infotech | Web, AI, Mobile & ERP Services",
    description:
      "Websites, AI agents, mobile apps, digital marketing, ERP, cloud, and IT services with expert delivery and ongoing support.",
    images: ["/images/stock/modern-office.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Shreepad Infotech",
  url: "https://shreepad-infotech-website.vercel.app/",
  logo: "https://shreepad-infotech-website.vercel.app/images/shreepad-mark.svg",
  email: "info@shreepadinfotech.com",
  telephone: "+91-522-4242233",
  address: {
    "@type": "PostalAddress",
    streetAddress: "First Floor, 3/180, Vibhav Khand - 3, Gomti Nagar, Near Kathauta Chauraha",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    postalCode: "226010",
    addressCountry: "IN",
  },
  knowsAbout: [
    "Website development",
    "Mobile application development",
    "AI agents and automation",
    "Digital marketing",
    "ERP systems",
    "Digital engineering",
    "Cloud infrastructure",
    "Cybersecurity",
    "IT support",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}

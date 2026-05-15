import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppCTA from "@/components/WhatsAppCTA";

export const metadata: Metadata = {
  title: "Shayra Makeups | Best Bridal Makeup Artist in Delhi",
  description:
    "Best makeup artist in Delhi for Bridal. Rated 5.0 with 88 reviews. Expert bridal makeup, HD makeup, airbrush, party makeup, and destination wedding services in New Delhi.",
  keywords: [
    "bridal makeup delhi",
    "best makeup artist delhi",
    "bridal makeup artist new delhi",
    "shayra makeups",
    "airbrush makeup delhi",
    "hd makeup artist",
    "party makeup delhi",
    "destination wedding makeup",
    "reception makeup",
  ],
  openGraph: {
    title: "Shayra Makeups | Best Bridal Makeup Artist in Delhi",
    description:
      "Best makeup artist in Delhi for Bridal. Rated 5.0 with 88+ happy clients.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600;1,700;1,800;1,900&family=Manrope:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppCTA />
      </body>
    </html>
  );
}

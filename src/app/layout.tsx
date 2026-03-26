import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import { LanguageProvider } from "@/context/LanguageContext";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  variable: "--font-hind-siliguri",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://medislot.tnxbd.com"),
  title: "MediSlot – Clinic Software by TNXBD IT Solution | Bangladesh",
  description: "Modern healthcare & clinic management software in Bangladesh. TNXBD delivers MediSlot with setup, training, and 24/7 support. Manage appointments, billing, and pharmacy with ease.",
  keywords: [
    "Clinic Software Bangladesh", 
    "Hospital Management System", 
    "MediSlot TNXBD", 
    "Doctor Appointment System", 
    "Healthcare Software BD",
    "ক্লিনিক সফটওয়্যার",
    "হাসপাতাল ম্যানেজমেন্ট"
  ],
  authors: [{ name: "TNXBD IT Solution", url: "https://tnxbd.com" }],
  publisher: "TNXBD IT Solution",
  alternates: {
    canonical: "https://medislot.tnxbd.com",
  },
  openGraph: {
    title: "MediSlot – Clinic Software by TNXBD IT Solution",
    description: "Modern healthcare & clinic management software in Bangladesh. Join hundreds of clinics using MediSlot for smarter management.",
    url: "https://medislot.tnxbd.com",
    siteName: "MediSlot",
    images: [
      {
        url: "/og-image.png", // Assuming an OG image exists or will be added
        width: 1200,
        height: 630,
        alt: "MediSlot Dashboard",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MediSlot – Clinic Software by TNXBD IT Solution",
    description: "The most trusted clinic software in Bangladesh. Manage everything from one dashboard.",
    creator: "@tnxbd",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${plusJakarta.variable} ${hindSiliguri.variable} font-sans antialiased text-foreground bg-background`}>
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <StickyCTA />
        </LanguageProvider>
      </body>
    </html>
  );
}

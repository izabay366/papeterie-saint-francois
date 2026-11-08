import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Papeteria St François & Legal Advisor | Corporate Legal Advisory & Official Bureau",
  description: "Cabinet de conseil juridique, rédaction de contrats, immatriculation d'entreprises, papeterie officielle, tampons encreurs express et reliures professionnelles.",
  keywords: [
    "Papeteria St François",
    "Legal Advisor",
    "Conseil juridique",
    "Rédaction de contrats",
    "Création d'entreprise",
    "Tampons Trodat",
    "Reliure de documents",
    "Fournitures de bureau",
    "Papeterie"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}


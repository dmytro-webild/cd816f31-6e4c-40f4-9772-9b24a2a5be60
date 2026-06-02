import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Elite X Peptides | Premium Forschungspeptide',
  description: 'Elite X Peptides bietet hochreine Forschungspeptide für wissenschaftliche Studien an. Entdecken Sie unser Sortiment für Zelluläre Energie, Kognition, Immunmodulierung und Gewebe-Regeneration.',
  keywords: ["peptide, forschung, labor, biologie, chemie, medizin, elite x peptides, retatrutide, ghk-cu, mt2, tb-500, bpc-157, ipamorelin, cjc-1295, bac-wasser, aachen"],
  openGraph: {
    "title": "Elite X Peptides | Premium Forschungspeptide",
    "description": "Elite X Peptides bietet hochreine Forschungspeptide für wissenschaftliche Studien an. Entdecken Sie unser Sortiment für Zelluläre Energie, Kognition, Immunmodulierung und Gewebe-Regeneration.",
    "url": "https://www.elitexpeptides.de",
    "siteName": "Elite X Peptides",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/doctor-from-future-concept_23-2151111118.jpg",
        "alt": "Luxuriöses Labor-Setup mit Peptidfläschchen"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Elite X Peptides | Premium Forschungspeptide",
    "description": "Elite X Peptides bietet hochreine Forschungspeptide für wissenschaftliche Studien an. Entdecken Sie unser Sortiment für Zelluläre Energie, Kognition, Immunmodulierung und Gewebe-Regeneration.",
    "images": [
      "http://img.b2bpic.net/free-photo/doctor-from-future-concept_23-2151111118.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} ${inter.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

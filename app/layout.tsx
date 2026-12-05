import type { Metadata } from "next";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["900"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sumeer Dhiman — Computer Science & Full-Stack Portfolio",
  description:
    "Portfolio of Sumeer Dhiman — B.Tech Computer Science student, full-stack developer, and data analyst from Palampur, Himachal Pradesh.",
  keywords: [
    "Sumeer Dhiman",
    "Portfolio",
    "B.Tech Computer Science",
    "Full-Stack Developer",
    "Data Analyst",
    "React",
    "Next.js",
    "Java",
    "Power BI",
  ],
  authors: [{ name: "Sumeer Dhiman" }],
  openGraph: {
    title: "Sumeer Dhiman — Computer Science & Full-Stack Portfolio",
    description:
      "B.Tech Computer Science student, full-stack developer, and data analyst from Palampur, Himachal Pradesh.",
    type: "website",
    images: [
      {
        url: "/images/sumee-profile-bw.png",
        width: 680,
        height: 1040,
        alt: "Sumeer Dhiman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumeer Dhiman — Portfolio",
    description:
      "B.Tech Computer Science student, full-stack developer, and data analyst.",
    images: ["/images/sumee-profile-bw.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${figtree.variable} ${ibmPlexMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0e0d0c] text-[#f4f1ec]">
        {children}
      </body>
    </html>
  );
}

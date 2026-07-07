import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://organmatch-ai.example.com"),
  title: {
    default: "OrganMatch AI | Intelligent Organ Donation Matching System",
    template: "%s | OrganMatch AI",
  },
  description:
    "A premium healthcare-tech landing page for a real-time organ donor-recipient matching system powered by BFS, DFS, Ford-Fulkerson, bipartite matching, and route optimization.",
  keywords: [
    "organ donation matching",
    "organ transplant allocation",
    "graph algorithms",
    "maximum bipartite matching",
    "Ford-Fulkerson",
    "healthcare SaaS",
    "DAA project",
  ],
  authors: [{ name: "OrganMatch AI" }],
  creator: "OrganMatch AI",
  openGraph: {
    title: "OrganMatch AI | Intelligent Organ Donation Matching System",
    description:
      "Real-time donor-recipient matching powered by advanced graph algorithms and optimization techniques.",
    url: "https://organmatch-ai.example.com",
    siteName: "OrganMatch AI",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrganMatch AI | Intelligent Organ Donation Matching System",
    description:
      "Real-time donor-recipient matching powered by graph algorithms, max-flow optimization, and route intelligence.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full bg-[#050816] font-sans text-white">{children}</body>
    </html>
  );
}

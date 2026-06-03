import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sadril Hossain — UI/UX Designer",
  description:
    "UI/UX Designer & Digital Experience Creator. I help startups and growing brands transform ideas into intuitive, user-centered digital products.",
  keywords: ["UI/UX Designer", "Portfolio", "Digital Experience", "Sadril Hossain"],
  authors: [{ name: "Sadril Hossain" }],
  openGraph: {
    title: "Sadril Hossain — UI/UX Designer",
    description: "Designing digital experiences that people enjoy using.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#060610] text-[#f8f8ff]">
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}

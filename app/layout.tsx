import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ViewTransitions } from "next-view-transitions";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "@/components/framer/styles.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bao Son — Frontend Developer",
  description:
    "Frontend Developer from HCMC. Scalable interfaces, performance-driven development, and refined user experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang='en' className={`${geistMono.variable} antialiased`}>
        <body className='min-h-full'>
          <Analytics />
          {children}
          <SpeedInsights />
        </body>
      </html>
    </ViewTransitions>
  );
}

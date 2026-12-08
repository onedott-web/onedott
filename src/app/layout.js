import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SITE_CONFIG } from "@/data/site";
import "./globals.css";

const trtGroza = localFont({
  src: "../fonts/TRT Groza Medium/TRTGrozaDemo-Medium-BF695c98014e02c.ttf",
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-trt-groza",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — Web Design & Development Studio`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Web Design & Development Studio`,
    description: SITE_CONFIG.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Web Design & Development Studio`,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${trtGroza.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

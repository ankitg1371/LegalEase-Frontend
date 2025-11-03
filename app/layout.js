import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "Legal Assistant Chat",
  description: "AI-powered assistant for DPDP & IT Acts",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`min-h-screen bg-neutral-950 text-neutral-100 antialiased ${geistSans.variable} ${geistMono.variable}`}
      >
        <div className="flex flex-col items-center justify-center p-6">
          {children}
        </div>
      </body>
    </html>
  );
}

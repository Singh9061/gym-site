import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IronForge Gym - Build Your Strength",
  description: "Premium fitness center with state-of-the-art equipment, expert trainers, and diverse classes.",
};

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-red-500">
            IronForge
          </Link>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-red-500 transition-colors">Home</Link>
            <Link href="/classes" className="text-white hover:text-red-500 transition-colors">Classes</Link>
            <Link href="/pricing" className="text-white hover:text-red-500 transition-colors">Pricing</Link>
            <Link href="/contact" className="text-white hover:text-red-500 transition-colors">Contact</Link>
            <Link href="/contact" className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors">
              Join Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-black text-white">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <footer className="bg-black border-t border-white/10 py-8">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
            <p>&copy; 2026 IronForge Gym. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
    </html>
  );
}

// app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Savanna Restaurant",
  description: "Online restaurant system built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ka">
      <body className={inter.className}>
        <header className="border-b p-4">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">🍽️ Savanna Restaurant</h1>

            <nav className="flex gap-4 text-sm">
              <a href="/" className="hover:underline">Home</a>
              <a href="/menu" className="hover:underline">Menu</a>
            </nav>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-4">
          {children}
        </main>

        <footer className="border-t p-4 mt-10 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Savanna Restaurant
        </footer>
      </body>
    </html>
  );
}
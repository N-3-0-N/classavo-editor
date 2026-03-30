import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Classavo — Chapter Editor",
  description: "Interactive chapter editor and reader for Classavo LMS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-gray-50`}>
        <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-sm">
          <div className="flex h-14 w-full items-center justify-between px-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold text-blue-600 hover:opacity-80"
            >
              <span className="text-xl">📚</span>
              Classavo
            </Link>

            <nav className="flex items-center gap-3 text-sm">
              <Link href="/" className="text-gray-500 hover:text-gray-900">
                Dashboard
              </Link>
              <Link
                href="/editor/new"
                className="rounded-lg bg-blue-600 px-3 py-1.5 font-medium text-white transition-colors hover:bg-blue-700"
              >
                + New Chapter
              </Link>
            </nav>
          </div>
        </header>

        <main className="w-full px-6 py-8">{children}</main>
      </body>
    </html>
  );
}

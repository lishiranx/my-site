import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "我的个人网站",
    template: "%s | 个人网站",
  },
  description: "技术博客与个人作品",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur z-10">
          <nav className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link href="/" className="font-bold text-lg tracking-tight hover:text-gray-600 transition-colors">
              我的网站
            </Link>
            <Link
              href="/blog"
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
            >
              博客
            </Link>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-6 py-8 text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} My Site. Built with Next.js.
          </div>
        </footer>
      </body>
    </html>
  );
}

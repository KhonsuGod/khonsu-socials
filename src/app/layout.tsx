import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "KhonsuGod",
    template: "%s · KhonsuGod",
  },
  description: "Links, projects, and socials for KhonsuGod.",
  openGraph: {
    images: ["/projects/khonsu-socials-digital-showcase.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-ink font-body text-paper antialiased">
        <div className="mx-auto w-full max-w-2xl px-6 pt-6">
          <nav aria-label="Navigasi utama" className="flex gap-6 text-sm text-ash">
            <Link href="/khonsugod" className="transition-opacity hover:opacity-80 motion-reduce:transition-none">Profil</Link>
            <Link href="/galeri" className="transition-opacity hover:opacity-80 motion-reduce:transition-none">Galeri</Link>
          </nav>
        </div>
        {children}
      </body>
    </html>
  );
}

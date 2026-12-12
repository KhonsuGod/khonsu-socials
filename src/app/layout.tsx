import type { Metadata } from "next";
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
        {children}
      </body>
    </html>
  );
}

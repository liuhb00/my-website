import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RightSide } from "@/components/layout/RightSide";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: {
    default: "Liu的小屋",
    template: "%s | Liu的小屋",
  },
  description: "即使再小的帆也能远航 — 每日学习和分享的地方",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.1.0/css/all.min.css"
        />
      </head>
      <body>
        <Navbar user={user} />
        {children}
        <Footer />
        <RightSide />
      </body>
    </html>
  );
}

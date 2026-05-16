import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JG University — Shape Your Future",
  description:
    "JG University is a new-age, tech-driven university in Ahmedabad offering UG, PG, and doctoral programmes across commerce, technology, law, and sciences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

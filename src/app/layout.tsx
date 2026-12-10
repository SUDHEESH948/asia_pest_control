import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pest Control & Termite Treatment in Thrissur | Asia Power",
  description:
    "Asia Power Pest Control Service in Thanniyam, Thrissur offers termite treatment and pest management for homes and businesses in Kerala.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Asia Power Pest Control | Powerful Protection. Peaceful Living.",
  description:
    "Professional pest control and specialized termite treatment for homes, offices and commercial properties across Kerala.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

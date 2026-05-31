import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GIRI — Creative Direction & Digital Systems",
  description: "Solo creative practice. Defining vision, building structure, making work that holds shape under pressure.",
  keywords: ["creative direction", "brand identity", "digital systems", "art direction"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

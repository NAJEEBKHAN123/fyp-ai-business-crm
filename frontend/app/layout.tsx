import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Business CRM",
  description: "Human-supervised CRM for software and IT service companies",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

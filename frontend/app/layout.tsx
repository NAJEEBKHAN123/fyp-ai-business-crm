import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Northline Studio",
  description: "Website development, mobile apps and custom business software.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

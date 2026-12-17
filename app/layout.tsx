import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jessy Garcia",
  description:
    "Personal site of Jessy Garcia — data scientist and software engineer, UC Riverside Class of 2026.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}

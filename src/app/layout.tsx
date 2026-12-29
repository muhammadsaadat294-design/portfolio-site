import type { Metadata } from "next";
import { fullName, profile } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${fullName} | ${profile.role}`,
  description: `${fullName} is a full-stack web developer based in ${profile.location}, building React.js interfaces and backend features with C# and .NET.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

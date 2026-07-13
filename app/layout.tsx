import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mitu Barua — Frontend Developer",
  description: "Frontend developer specializing in React, Next.js, TypeScript and AI-integrated products.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center p-6 font-mono">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuditProvider } from "@/components/providers/AuditProvider";
import { AppShell } from "@/components/layout/AppShell";
import { ToastContainer } from "@/components/ui/ToastContainer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UI Audit — AI UI/UX Design Auditor",
  description:
    "Inspect interface screenshots, uncover usability and accessibility issues, and review actionable UX recommendations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FAFAFA] text-[#171717]">
        <AuditProvider>
          <AppShell>{children}</AppShell>
          <ToastContainer />
        </AuditProvider>
      </body>
    </html>
  );
}

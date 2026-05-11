import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";
import ToastContainer from "@/components/ui/ToastContainer";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dashboard Desa Digital - Konoha",
  description: "Sistem Manajemen Data Desa Digital",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className={`${jakartaSans.className} min-h-full flex flex-col`}>
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}

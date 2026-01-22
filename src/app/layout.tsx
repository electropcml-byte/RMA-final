import type { Metadata } from "next";
// import { Inter } from "next/font/google"; // Font setup if needed
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";

export const metadata: Metadata = {
  title: "RMA Management System",
  description: "Manage returns and warranties",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-slate-950">
      <body className="h-full flex bg-slate-950 text-slate-200">
        <aside className="fixed inset-y-0 left-0 z-50 w-64 block border-r border-slate-800 bg-slate-900">
          <Sidebar />
        </aside>
        <main className="pl-64 w-full min-h-screen">
          <div className="p-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}

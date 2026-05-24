import type { Metadata } from "next";
import "@/core/styles/globals.css";
import { TooltipProvider } from "@/core/components/ui/tooltip";
import type { ReactNode } from "react";
import { Toaster } from "@/core/components/ui/sonner";
import { geistSans, geistMono } from "@/core/config/fonts";

export const metadata: Metadata = {
  title: "AE-commerce",
  description: "A artificial e-commerce platform with a focus on user experience and design with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>
          <main>
            {children}
          </main>
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
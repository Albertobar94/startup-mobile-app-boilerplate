import "./globals.css";
import type { Metadata } from "next";
import type React from "react";
import type { PropsWithChildren } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} Docs`,
    template: `%s | ${siteConfig.name} Docs`,
  },
  description: "Documentation for MyApp boilerplate",
};

export default function RootLayout({ children }: PropsWithChildren): React.ReactElement {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        <Header />
        <div className="mx-auto flex max-w-6xl">
          <main className="min-w-0 flex-1 px-4 py-8">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}

import Link from "next/link";
import type React from "react";
import { siteConfig } from "@/config/site";

export function Header(): React.ReactElement {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          {siteConfig.name} <span className="text-gray-500">Docs</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href={siteConfig.links.marketing}
            className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            Home
          </Link>
          <Link
            href={siteConfig.links.github}
            className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            GitHub
          </Link>
        </nav>
      </div>
    </header>
  );
}

import type React from "react";
import { siteConfig } from "@/config/site";

export function Footer(): React.ReactElement {
  return (
    <footer className="border-t border-gray-200 py-8 dark:border-gray-800">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}

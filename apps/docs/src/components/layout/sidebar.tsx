import Link from "next/link";
import type React from "react";
import { docsNavigation } from "@/config/navigation";

export function Sidebar(): React.ReactElement {
  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <nav className="sticky top-20 space-y-6">
        {docsNavigation.map((section) => (
          <div key={section.title}>
            <p className="mb-2 text-sm font-semibold">{section.title}</p>
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-md px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

import Link from "next/link";
import type React from "react";

export default function DocsHomePage(): React.ReactElement {
  return (
    <div className="py-8">
      <h1 className="mb-4 text-4xl font-bold">Documentation</h1>
      <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
        Everything you need to know about building with this boilerplate.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href="/docs/getting-started"
          className="rounded-xl border border-gray-200 p-6 transition-colors hover:border-blue-600 dark:border-gray-800"
        >
          <h2 className="mb-2 text-xl font-semibold">Getting Started</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Set up your development environment and run the app.
          </p>
        </Link>
        <Link
          href="/docs/architecture"
          className="rounded-xl border border-gray-200 p-6 transition-colors hover:border-blue-600 dark:border-gray-800"
        >
          <h2 className="mb-2 text-xl font-semibold">Architecture</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Understand the project structure and design decisions.
          </p>
        </Link>
      </div>
    </div>
  );
}

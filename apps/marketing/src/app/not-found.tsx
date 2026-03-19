import Link from "next/link";
import type React from "react";

export default function NotFound(): React.ReactElement {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h1 className="mb-2 text-4xl font-bold">404</h1>
      <p className="mb-6 text-lg text-gray-600 dark:text-gray-400">Page not found</p>
      <Link href="/" className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">
        Go home
      </Link>
    </div>
  );
}

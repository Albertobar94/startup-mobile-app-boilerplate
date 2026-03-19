import Link from "next/link";
import type React from "react";

export function CTA(): React.ReactElement {
  return (
    <section className="border-t border-gray-200 py-24 dark:border-gray-800">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="mb-4 text-3xl font-bold">Ready to ship your app?</h2>
        <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
          Get started in minutes with our production-ready boilerplate.
        </p>
        <Link
          href="/pricing"
          className="inline-block rounded-xl bg-blue-600 px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Start Building
        </Link>
      </div>
    </section>
  );
}

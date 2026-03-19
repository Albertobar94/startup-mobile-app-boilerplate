import Link from "next/link";
import type React from "react";

export function Hero(): React.ReactElement {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-6xl">
          Build your mobile app <span className="text-blue-600">faster</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          A production-ready React Native boilerplate with authentication, payments, notifications,
          and everything you need to ship your SaaS app.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/pricing"
            className="rounded-xl bg-blue-600 px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Get Started
          </Link>
          <Link
            href="/blog"
            className="rounded-xl border border-gray-300 px-8 py-3 text-lg font-semibold transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-900"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

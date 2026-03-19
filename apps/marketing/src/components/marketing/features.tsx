import type React from "react";

const features = [
  {
    title: "Authentication",
    description: "Supabase Auth with email, social login, and secure session management.",
  },
  {
    title: "Payments",
    description: "RevenueCat integration for subscriptions and in-app purchases.",
  },
  {
    title: "Push Notifications",
    description: "Expo Notifications with token management and deep linking.",
  },
  {
    title: "Type Safety",
    description: "End-to-end TypeScript with tRPC for type-safe API calls.",
  },
  {
    title: "Beautiful UI",
    description: "NativeWind (Tailwind CSS) with a shared component library.",
  },
  {
    title: "Production Ready",
    description: "CI/CD, error tracking, analytics, and EAS Build configured.",
  },
];

export function Features(): React.ReactElement {
  return (
    <section className="border-t border-gray-200 py-24 dark:border-gray-800">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-4 text-center text-3xl font-bold">Everything you need</h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-lg text-gray-600 dark:text-gray-400">
          Stop rebuilding the same infrastructure. Start with a solid foundation.
        </p>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-200 p-6 dark:border-gray-800"
            >
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

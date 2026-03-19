import type React from "react";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Get started for free",
    features: ["Basic features", "Community support", "1 project"],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    interval: "/month",
    description: "Everything you need",
    features: ["All features", "Priority support", "Unlimited projects", "Analytics"],
    cta: "Subscribe",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large teams",
    features: ["Custom features", "Dedicated support", "SLA", "SSO"],
    cta: "Contact Us",
    highlighted: false,
  },
];

export function PricingCards(): React.ReactElement {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-blue-600 ring-2 ring-blue-600"
                  : "border-gray-200 dark:border-gray-800"
              }`}
            >
              <h3 className="mb-2 text-xl font-bold">{plan.name}</h3>
              <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">{plan.description}</p>
              <p className="mb-6 text-4xl font-bold">
                {plan.price}
                {plan.interval ? (
                  <span className="text-base font-normal text-gray-500">{plan.interval}</span>
                ) : null}
              </p>
              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <span className="text-green-500">&#10003;</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={`w-full rounded-lg py-2.5 text-sm font-semibold ${
                  plan.highlighted
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "border border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-900"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

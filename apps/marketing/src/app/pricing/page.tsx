import type React from "react";
import { PricingCards } from "@/components/marketing/pricing-cards";

export const metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing",
};

export default function PricingPage(): React.ReactElement {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold">Pricing</h1>
        <p className="mb-12 text-lg text-gray-600 dark:text-gray-400">
          Choose the plan that works for you
        </p>
      </div>
      <PricingCards />
    </div>
  );
}

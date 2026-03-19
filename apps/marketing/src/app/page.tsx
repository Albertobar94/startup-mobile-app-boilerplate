import type React from "react";
import { CTA } from "@/components/marketing/cta";
import { Features } from "@/components/marketing/features";
import { Hero } from "@/components/marketing/hero";
import { PricingCards } from "@/components/marketing/pricing-cards";

export default function HomePage(): React.ReactElement {
  return (
    <>
      <Hero />
      <Features />
      <PricingCards />
      <CTA />
    </>
  );
}

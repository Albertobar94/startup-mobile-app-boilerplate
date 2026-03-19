import { Screen } from "@repo/ui";
import type React from "react";
import { Paywall } from "@/features/payments/components/paywall";

export default function SubscriptionScreen(): React.ReactElement {
  return (
    <Screen safeArea={false}>
      <Paywall />
    </Screen>
  );
}

import { Button } from "@repo/ui";
import type React from "react";
import type { PurchasesPackage } from "react-native-purchases";
import { usePurchase } from "../api/use-purchase";

interface PurchaseButtonProps {
  pkg: PurchasesPackage;
}

export function PurchaseButton({ pkg }: PurchaseButtonProps): React.ReactElement {
  const purchase = usePurchase();

  return (
    <Button
      label="Subscribe"
      onPress={() => purchase.mutate(pkg)}
      isLoading={purchase.isPending}
      className="mt-2"
    />
  );
}

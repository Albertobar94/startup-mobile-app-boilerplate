import { Card } from "@repo/ui";
import type React from "react";
import { Text, View } from "react-native";
import type { PurchasesPackage } from "react-native-purchases";
import { PurchaseButton } from "./purchase-button";

interface PlanCardProps {
  pkg: PurchasesPackage;
}

export function PlanCard({ pkg }: PlanCardProps): React.ReactElement {
  return (
    <Card>
      <View className="gap-2">
        <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {pkg.product.title}
        </Text>
        <Text className="text-sm text-gray-500 dark:text-gray-400">{pkg.product.description}</Text>
        <Text className="text-xl font-bold text-brand-600">{pkg.product.priceString}</Text>
        <PurchaseButton pkg={pkg} />
      </View>
    </Card>
  );
}

import { Button, Spinner } from "@repo/ui";
import type React from "react";
import { ScrollView, Text, View } from "react-native";
import { useOfferings } from "../api/use-offerings";
import { useRestorePurchases } from "../api/use-restore-purchases";
import { PlanCard } from "./plan-card";

export function Paywall(): React.ReactElement {
  const { data: offering, isLoading } = useOfferings();
  const restorePurchases = useRestorePurchases();

  if (isLoading) {
    return <Spinner className="flex-1" />;
  }

  if (!offering) {
    return (
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-center text-gray-500">No plans available.</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 px-6 pt-6" contentContainerStyle={{ paddingBottom: 40 }}>
      <Text className="mb-2 text-2xl font-bold text-gray-900 dark:text-gray-100">
        Upgrade to Pro
      </Text>
      <Text className="mb-6 text-base text-gray-500 dark:text-gray-400">
        Unlock all features and get the most out of the app.
      </Text>

      <View className="gap-4">
        {offering.availablePackages.map((pkg) => (
          <PlanCard key={pkg.identifier} pkg={pkg} />
        ))}
      </View>

      <Button
        label="Restore Purchases"
        variant="ghost"
        onPress={() => restorePurchases.mutate()}
        isLoading={restorePurchases.isPending}
        className="mt-6"
      />
    </ScrollView>
  );
}

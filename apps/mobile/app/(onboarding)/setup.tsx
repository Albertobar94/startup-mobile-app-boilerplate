import { Button, Screen } from "@repo/ui";
import { useRouter } from "expo-router";
import type React from "react";
import { Text, View } from "react-native";
import { useAppStore } from "@/stores/app-store";

export default function SetupScreen(): React.ReactElement {
  const router = useRouter();
  const setOnboardingCompleted = useAppStore((s) => s.setOnboardingCompleted);

  function handleComplete(): void {
    setOnboardingCompleted(true);
    router.replace("/(app)/(tabs)");
  }

  return (
    <Screen>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="mb-4 text-2xl font-bold text-gray-900 dark:text-gray-100">
          Setup Complete
        </Text>
        <Text className="mb-12 text-center text-base text-gray-500 dark:text-gray-400">
          You're all set. Let's dive in!
        </Text>
        <Button label="Continue" size="lg" onPress={handleComplete} className="w-full" />
      </View>
    </Screen>
  );
}

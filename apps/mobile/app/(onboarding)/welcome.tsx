import { Button, Screen } from "@repo/ui";
import { useRouter } from "expo-router";
import type React from "react";
import { Text, View } from "react-native";

export default function WelcomeScreen(): React.ReactElement {
  const router = useRouter();

  return (
    <Screen>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-100">
          Welcome to MyApp
        </Text>
        <Text className="mb-12 text-center text-base text-gray-500 dark:text-gray-400">
          Your journey starts here. Let's get you set up.
        </Text>
        <Button
          label="Get Started"
          size="lg"
          onPress={() => router.push("/(onboarding)/setup")}
          className="w-full"
        />
      </View>
    </Screen>
  );
}

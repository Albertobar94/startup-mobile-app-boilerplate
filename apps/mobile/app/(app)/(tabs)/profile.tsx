import { Button, Screen } from "@repo/ui";
import { useRouter } from "expo-router";
import type React from "react";
import { Text, View } from "react-native";
import { useAuth } from "@/features/auth/hooks/use-auth";

export default function ProfileScreen(): React.ReactElement {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <Screen>
      <View className="flex-1 px-6 pt-6">
        <Text className="text-2xl font-bold text-gray-900 dark:text-gray-100">Profile</Text>
        <View className="mt-6 items-center">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-brand-100">
            <Text className="text-2xl font-bold text-brand-600">
              {user?.fullName?.[0]?.toUpperCase() ?? "?"}
            </Text>
          </View>
          <Text className="mt-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
            {user?.fullName ?? "User"}
          </Text>
          <Text className="text-sm text-gray-500">{user?.email}</Text>
        </View>
        <View className="mt-8">
          <Button
            label="Settings"
            variant="secondary"
            onPress={() => router.push("/(app)/settings")}
          />
        </View>
      </View>
    </Screen>
  );
}

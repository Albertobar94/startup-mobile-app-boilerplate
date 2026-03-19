import { Link, Stack } from "expo-router";
import type React from "react";
import { Text, View } from "react-native";

export default function NotFoundScreen(): React.ReactElement {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View className="flex-1 items-center justify-center p-6">
        <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Page not found</Text>
        <Link href="/" className="mt-4">
          <Text className="text-brand-600">Go to home screen</Text>
        </Link>
      </View>
    </>
  );
}

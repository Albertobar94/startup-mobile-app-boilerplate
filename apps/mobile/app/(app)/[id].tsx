import { Screen } from "@repo/ui";
import { useLocalSearchParams } from "expo-router";
import type React from "react";
import { Text, View } from "react-native";

export default function DetailScreen(): React.ReactElement {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">Detail: {id}</Text>
      </View>
    </Screen>
  );
}

import type React from "react";
import { Text, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

interface OfflineBannerProps {
  isOffline: boolean;
}

export function OfflineBanner({ isOffline }: OfflineBannerProps): React.ReactElement | null {
  if (!isOffline) {
    return null;
  }

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut}>
      <View className="bg-red-500 px-4 py-2">
        <Text className="text-center text-sm font-medium text-white">No internet connection</Text>
      </View>
    </Animated.View>
  );
}

import { Button } from "@repo/ui";
import type React from "react";
import { View } from "react-native";

export function SocialAuthButtons(): React.ReactElement {
  return (
    <View className="gap-3">
      <Button
        label="Continue with Apple"
        variant="outline"
        onPress={() => {
          // @todo implement Apple sign-in
        }}
      />
      <Button
        label="Continue with Google"
        variant="outline"
        onPress={() => {
          // @todo implement Google sign-in
        }}
      />
    </View>
  );
}

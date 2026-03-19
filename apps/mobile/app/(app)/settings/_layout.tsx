import { Stack } from "expo-router";
import type React from "react";

export default function SettingsLayout(): React.ReactElement {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerBackTitle: "Back",
      }}
    />
  );
}

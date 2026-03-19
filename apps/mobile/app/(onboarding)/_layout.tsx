import { Stack } from "expo-router";
import type React from "react";

export default function OnboardingLayout(): React.ReactElement {
  return <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }} />;
}

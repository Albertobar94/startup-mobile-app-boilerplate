import { KeyboardAware, Screen } from "@repo/ui";
import { Link } from "expo-router";
import type React from "react";
import { Text, View } from "react-native";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export default function ForgotPasswordScreen(): React.ReactElement {
  return (
    <Screen>
      <KeyboardAware>
        <View className="flex-1 justify-center px-6">
          <Text className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Reset password
          </Text>
          <Text className="mb-8 text-base text-gray-500 dark:text-gray-400">
            Enter your email and we'll send you a reset link
          </Text>
          <ForgotPasswordForm />
          <View className="mt-6 items-center">
            <Link href="/(auth)/sign-in">
              <Text className="text-sm font-semibold text-brand-600">Back to sign in</Text>
            </Link>
          </View>
        </View>
      </KeyboardAware>
    </Screen>
  );
}

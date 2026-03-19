import { KeyboardAware, Screen } from "@repo/ui";
import { Link } from "expo-router";
import type React from "react";
import { Text, View } from "react-native";
import { SignInForm } from "@/features/auth/components/sign-in-form";

export default function SignInScreen(): React.ReactElement {
  return (
    <Screen>
      <KeyboardAware>
        <View className="flex-1 justify-center px-6">
          <Text className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Welcome back
          </Text>
          <Text className="mb-8 text-base text-gray-500 dark:text-gray-400">
            Sign in to your account
          </Text>
          <SignInForm />
          <View className="mt-6 flex-row items-center justify-center gap-1">
            <Text className="text-sm text-gray-500">Don't have an account?</Text>
            <Link href="/(auth)/sign-up">
              <Text className="text-sm font-semibold text-brand-600">Sign up</Text>
            </Link>
          </View>
        </View>
      </KeyboardAware>
    </Screen>
  );
}

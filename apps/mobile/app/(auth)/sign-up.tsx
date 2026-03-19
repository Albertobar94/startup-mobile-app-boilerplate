import { KeyboardAware, Screen } from "@repo/ui";
import { Link } from "expo-router";
import type React from "react";
import { Text, View } from "react-native";
import { SignUpForm } from "@/features/auth/components/sign-up-form";

export default function SignUpScreen(): React.ReactElement {
  return (
    <Screen>
      <KeyboardAware>
        <View className="flex-1 justify-center px-6">
          <Text className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Create account
          </Text>
          <Text className="mb-8 text-base text-gray-500 dark:text-gray-400">
            Sign up to get started
          </Text>
          <SignUpForm />
          <View className="mt-6 flex-row items-center justify-center gap-1">
            <Text className="text-sm text-gray-500">Already have an account?</Text>
            <Link href="/(auth)/sign-in">
              <Text className="text-sm font-semibold text-brand-600">Sign in</Text>
            </Link>
          </View>
        </View>
      </KeyboardAware>
    </Screen>
  );
}

import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input } from "@repo/ui";
import type React from "react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { z } from "zod";
import { useForgotPassword } from "../api/use-forgot-password";

const schema = z.object({
  email: z.string().email("Invalid email address"),
});

type ForgotPasswordValues = z.infer<typeof schema>;

export function ForgotPasswordForm(): React.ReactElement {
  const [submitted, setSubmitted] = useState(false);
  const forgotPassword = useForgotPassword();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  function onSubmit(values: ForgotPasswordValues): void {
    forgotPassword.mutate(values, {
      onSuccess: () => setSubmitted(true),
    });
  }

  if (submitted) {
    return (
      <View className="items-center gap-2">
        <Text className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Check your email
        </Text>
        <Text className="text-center text-sm text-gray-500">
          We've sent you a password reset link.
        </Text>
      </View>
    );
  }

  return (
    <View className="gap-4">
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Email"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
          />
        )}
      />
      <Button
        label="Send Reset Link"
        onPress={handleSubmit(onSubmit)}
        isLoading={forgotPassword.isPending}
      />
    </View>
  );
}

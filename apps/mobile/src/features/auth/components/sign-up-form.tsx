import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input } from "@repo/ui";
import type React from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";
import type { z } from "zod";
import { useSignUp } from "../api/use-sign-up";
import { signUpSchema } from "../utils/validation";

type SignUpValues = z.infer<typeof signUpSchema>;

export function SignUpForm(): React.ReactElement {
  const signUp = useSignUp();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  });

  function onSubmit(values: SignUpValues): void {
    signUp.mutate(values);
  }

  return (
    <View className="gap-4">
      <Controller
        control={control}
        name="fullName"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Full Name"
            placeholder="John Doe"
            autoComplete="name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.fullName?.message}
          />
        )}
      />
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
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Password"
            placeholder="Create a password"
            secureTextEntry
            autoComplete="new-password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
          />
        )}
      />
      <Button
        label="Create Account"
        onPress={handleSubmit(onSubmit)}
        isLoading={signUp.isPending}
      />
      {signUp.error ? (
        <Text className="text-center text-sm text-red-500">{signUp.error.message}</Text>
      ) : null}
    </View>
  );
}

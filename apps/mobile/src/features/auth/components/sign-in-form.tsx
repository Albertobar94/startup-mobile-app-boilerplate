import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input } from "@repo/ui";
import { Link } from "expo-router";
import type React from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { z } from "zod";
import { useSignIn } from "../api/use-sign-in";

const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type SignInValues = z.infer<typeof signInSchema>;

export function SignInForm(): React.ReactElement {
  const signIn = useSignIn();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: SignInValues): void {
    signIn.mutate(values);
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
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
            autoComplete="password"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
          />
        )}
      />
      <View className="items-end">
        <Link href="/(auth)/forgot-password">
          <Text className="text-sm text-brand-600">Forgot password?</Text>
        </Link>
      </View>
      <Button label="Sign In" onPress={handleSubmit(onSubmit)} isLoading={signIn.isPending} />
      {signIn.error ? (
        <Text className="text-center text-sm text-red-500">{signIn.error.message}</Text>
      ) : null}
    </View>
  );
}

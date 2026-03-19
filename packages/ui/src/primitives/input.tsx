import { cn } from "@repo/utils";
import React, { forwardRef } from "react";
import type { TextInputProps } from "react-native";
import { Text, TextInput, View } from "react-native";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  className?: string;
  containerClassName?: string;
}

const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, error, className, containerClassName, ...props },
  ref,
) {
  return (
    <View className={cn("gap-1.5", containerClassName)}>
      {label ? (
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</Text>
      ) : null}
      <TextInput
        ref={ref}
        className={cn(
          "h-11 rounded-xl border bg-white px-4 text-base text-gray-900",
          "dark:bg-surface-dark-secondary dark:text-gray-100",
          error ? "border-red-500" : "border-gray-300 focus:border-brand-500 dark:border-gray-700",
          className,
        )}
        placeholderTextColor="#9ca3af"
        {...props}
      />
      {error ? <Text className="text-sm text-red-500">{error}</Text> : null}
    </View>
  );
});

export { Input };

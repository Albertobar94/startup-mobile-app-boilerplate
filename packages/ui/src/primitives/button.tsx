import { cn } from "@repo/utils";
import { cva } from "class-variance-authority";
import type React from "react";
import type { PressableProps } from "react-native";
import { ActivityIndicator, Pressable, Text } from "react-native";
import type { VariantProps } from "../types";

const buttonVariants = cva("flex-row items-center justify-center rounded-xl", {
  variants: {
    variant: {
      default: "bg-brand-600 active:bg-brand-700",
      secondary: "bg-surface-tertiary active:bg-surface-secondary dark:bg-surface-dark-tertiary",
      destructive: "bg-red-600 active:bg-red-700",
      outline: "border border-gray-300 active:bg-gray-50 dark:border-gray-700",
      ghost: "active:bg-gray-100 dark:active:bg-gray-800",
    },
    size: {
      sm: "h-9 px-3",
      md: "h-11 px-5",
      lg: "h-14 px-8",
      icon: "h-10 w-10",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

const buttonTextVariants = cva("font-semibold", {
  variants: {
    variant: {
      default: "text-white",
      secondary: "text-gray-900 dark:text-gray-100",
      destructive: "text-white",
      outline: "text-gray-900 dark:text-gray-100",
      ghost: "text-gray-900 dark:text-gray-100",
    },
    size: {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      icon: "text-base",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

interface ButtonProps extends PressableProps, VariantProps<typeof buttonVariants> {
  label?: string;
  isLoading?: boolean;
  className?: string;
  textClassName?: string;
  children?: React.ReactNode;
}

function Button({
  label,
  variant,
  size,
  isLoading,
  disabled,
  className,
  textClassName,
  children,
  ...props
}: ButtonProps): React.ReactElement {
  const isDisabled = disabled || isLoading;

  return (
    <Pressable
      className={cn(buttonVariants({ variant, size }), isDisabled && "opacity-50", className)}
      disabled={isDisabled}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator
          size="small"
          color={variant === "default" || variant === "destructive" ? "#fff" : "#6b7280"}
        />
      ) : children ? (
        children
      ) : label ? (
        <Text className={cn(buttonTextVariants({ variant, size }), textClassName)}>{label}</Text>
      ) : null}
    </Pressable>
  );
}

export { Button, buttonVariants };

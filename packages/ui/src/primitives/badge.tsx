import { cn } from "@repo/utils";
import { cva } from "class-variance-authority";
import type React from "react";
import { Text, View } from "react-native";
import type { VariantProps } from "../types";

const badgeVariants = cva("items-center justify-center rounded-full px-2.5 py-0.5", {
  variants: {
    variant: {
      default: "bg-brand-100 dark:bg-brand-900",
      success: "bg-green-100 dark:bg-green-900",
      warning: "bg-yellow-100 dark:bg-yellow-900",
      error: "bg-red-100 dark:bg-red-900",
      outline: "border border-gray-300 dark:border-gray-700",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const badgeTextVariants = cva("text-xs font-medium", {
  variants: {
    variant: {
      default: "text-brand-700 dark:text-brand-300",
      success: "text-green-700 dark:text-green-300",
      warning: "text-yellow-700 dark:text-yellow-300",
      error: "text-red-700 dark:text-red-300",
      outline: "text-gray-700 dark:text-gray-300",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  label: string;
  className?: string;
}

function Badge({ label, variant, className }: BadgeProps): React.ReactElement {
  return (
    <View className={cn(badgeVariants({ variant }), className)}>
      <Text className={badgeTextVariants({ variant })}>{label}</Text>
    </View>
  );
}

export { Badge, badgeVariants };

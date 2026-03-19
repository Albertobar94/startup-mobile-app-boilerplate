import { cn } from "@repo/utils";
import { cva } from "class-variance-authority";
import type React from "react";
import type { TextProps as RNTextProps } from "react-native";
import { Text as RNText } from "react-native";
import type { VariantProps } from "../types";

const textVariants = cva("text-gray-900 dark:text-gray-100", {
  variants: {
    variant: {
      h1: "text-3xl font-bold",
      h2: "text-2xl font-bold",
      h3: "text-xl font-semibold",
      h4: "text-lg font-semibold",
      body: "text-base",
      bodySmall: "text-sm",
      caption: "text-xs text-gray-500 dark:text-gray-400",
      label: "text-sm font-medium",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

interface TextComponentProps extends RNTextProps, VariantProps<typeof textVariants> {
  className?: string;
  children: React.ReactNode;
}

function Text({ variant, className, children, ...props }: TextComponentProps): React.ReactElement {
  return (
    <RNText className={cn(textVariants({ variant }), className)} {...props}>
      {children}
    </RNText>
  );
}

export { Text, textVariants };

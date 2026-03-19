import { cn } from "@repo/utils";
import type React from "react";
import type { TextProps, ViewProps } from "react-native";
import { Text, View } from "react-native";

interface CardProps extends ViewProps {
  className?: string;
  children: React.ReactNode;
}

function Card({ className, children, ...props }: CardProps): React.ReactElement {
  return (
    <View
      className={cn(
        "rounded-2xl border border-gray-200 bg-white p-4",
        "dark:border-gray-800 dark:bg-surface-dark-secondary",
        className,
      )}
      {...props}
    >
      {children}
    </View>
  );
}

function CardHeader({ className, children, ...props }: CardProps): React.ReactElement {
  return (
    <View className={cn("pb-3", className)} {...props}>
      {children}
    </View>
  );
}

interface CardTextProps extends TextProps {
  className?: string;
  children: React.ReactNode;
}

function CardTitle({ className, children, ...props }: CardTextProps): React.ReactElement {
  return (
    <Text
      className={cn("text-lg font-semibold text-gray-900 dark:text-gray-100", className)}
      {...props}
    >
      {children}
    </Text>
  );
}

function CardDescription({ className, children, ...props }: CardTextProps): React.ReactElement {
  return (
    <Text className={cn("text-sm text-gray-500 dark:text-gray-400", className)} {...props}>
      {children}
    </Text>
  );
}

function CardContent({ className, children, ...props }: CardProps): React.ReactElement {
  return (
    <View className={cn("py-2", className)} {...props}>
      {children}
    </View>
  );
}

function CardFooter({ className, children, ...props }: CardProps): React.ReactElement {
  return (
    <View className={cn("flex-row items-center pt-3", className)} {...props}>
      {children}
    </View>
  );
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };

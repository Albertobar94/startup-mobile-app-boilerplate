import { Button } from "@repo/ui";
import type { ErrorInfo, PropsWithChildren } from "react";
import React from "react";
import { Text, View } from "react-native";

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<PropsWithChildren, ErrorBoundaryState> {
  constructor(props: PropsWithChildren) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  override render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <View className="flex-1 items-center justify-center bg-white px-6 dark:bg-surface-dark">
          <Text className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-100">
            Something went wrong
          </Text>
          <Text className="mb-6 text-center text-sm text-gray-500">
            {this.state.error?.message ?? "An unexpected error occurred"}
          </Text>
          <Button
            label="Try Again"
            onPress={() => this.setState({ hasError: false, error: null })}
          />
        </View>
      );
    }

    return this.props.children;
  }
}

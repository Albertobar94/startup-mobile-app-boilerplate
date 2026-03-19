import { cn } from "@repo/utils";
import type React from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

interface KeyboardAwareProps {
  className?: string;
  children: React.ReactNode;
  scrollable?: boolean;
}

function KeyboardAware({
  className,
  children,
  scrollable = true,
}: KeyboardAwareProps): React.ReactElement {
  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 88 : 0}
    >
      {scrollable ? (
        <ScrollView
          className={cn("flex-1", className)}
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        children
      )}
    </KeyboardAvoidingView>
  );
}

export { KeyboardAware };

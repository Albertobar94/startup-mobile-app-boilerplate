import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input } from "@repo/ui";
import type React from "react";
import { Controller, useForm } from "react-hook-form";
import { Text, TextInput, View } from "react-native";
import type { z } from "zod";
import { useSubmitFeedback } from "../api/use-submit-feedback";
import { feedbackSchema } from "../utils/validation";

type FeedbackValues = z.infer<typeof feedbackSchema>;

interface FeedbackFormProps {
  onSuccess?: () => void;
}

export function FeedbackForm({ onSuccess }: FeedbackFormProps): React.ReactElement {
  const submitFeedback = useSubmitFeedback();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FeedbackValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { type: "general", message: "", contactEmail: "" },
  });

  function onSubmit(values: FeedbackValues): void {
    submitFeedback.mutate(values, {
      onSuccess: () => {
        reset();
        onSuccess?.();
      },
    });
  }

  return (
    <View className="gap-4">
      <Controller
        control={control}
        name="message"
        render={({ field: { onChange, onBlur, value } }) => (
          <View className="gap-1.5">
            <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">Message</Text>
            <TextInput
              className="h-32 rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 dark:border-gray-700 dark:bg-surface-dark-secondary dark:text-gray-100"
              placeholder="Tell us what's on your mind..."
              placeholderTextColor="#9ca3af"
              multiline
              textAlignVertical="top"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
            />
            {errors.message ? (
              <Text className="text-sm text-red-500">{errors.message.message}</Text>
            ) : null}
          </View>
        )}
      />
      <Controller
        control={control}
        name="contactEmail"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label="Email (optional)"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.contactEmail?.message}
          />
        )}
      />
      <Button
        label="Submit Feedback"
        onPress={handleSubmit(onSubmit)}
        isLoading={submitFeedback.isPending}
      />
    </View>
  );
}

import { MessageSquare, X } from "lucide-react-native";
import type React from "react";
import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { FeedbackForm } from "./feedback-form";

export function FeedbackButton(): React.ReactElement {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Pressable
        className="h-12 w-12 items-center justify-center rounded-full bg-brand-600 shadow-lg active:bg-brand-700"
        onPress={() => setIsOpen(true)}
        accessibilityLabel="Send feedback"
      >
        <MessageSquare size={20} color="#fff" />
      </Pressable>

      <Modal
        visible={isOpen}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setIsOpen(false)}
      >
        <View className="flex-1 bg-white px-6 pt-4 dark:bg-surface-dark">
          <View className="mb-6 flex-row items-center justify-between">
            <Text className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Send Feedback
            </Text>
            <Pressable onPress={() => setIsOpen(false)} accessibilityLabel="Close">
              <X size={24} color="#6b7280" />
            </Pressable>
          </View>
          <FeedbackForm onSuccess={() => setIsOpen(false)} />
        </View>
      </Modal>
    </>
  );
}

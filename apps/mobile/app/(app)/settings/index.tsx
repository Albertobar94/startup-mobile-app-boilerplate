import { Screen } from "@repo/ui";
import { useRouter } from "expo-router";
import { Bell, ChevronRight, CreditCard, LogOut, User } from "lucide-react-native";
import type React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSignOut } from "@/features/auth/api/use-sign-out";

function SettingsItem({
  icon,
  label,
  onPress,
  destructive,
}: {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  destructive?: boolean;
}): React.ReactElement {
  return (
    <Pressable
      className="flex-row items-center justify-between py-3 active:opacity-70"
      onPress={onPress}
    >
      <View className="flex-row items-center gap-3">
        {icon}
        <Text
          className={
            destructive ? "text-base text-red-600" : "text-base text-gray-900 dark:text-gray-100"
          }
        >
          {label}
        </Text>
      </View>
      {!destructive ? <ChevronRight size={20} color="#9ca3af" /> : null}
    </Pressable>
  );
}

export default function SettingsScreen(): React.ReactElement {
  const router = useRouter();
  const signOut = useSignOut();

  return (
    <Screen safeArea={false}>
      <ScrollView className="flex-1 px-6">
        <SettingsItem
          icon={<User size={20} color="#6b7280" />}
          label="Account"
          onPress={() => router.push("/(app)/settings/account")}
        />
        <SettingsItem
          icon={<Bell size={20} color="#6b7280" />}
          label="Notifications"
          onPress={() => router.push("/(app)/settings/notifications")}
        />
        <SettingsItem
          icon={<CreditCard size={20} color="#6b7280" />}
          label="Subscription"
          onPress={() => router.push("/(app)/settings/subscription")}
        />
        <View className="my-4 h-px bg-gray-200 dark:bg-gray-800" />
        <SettingsItem
          icon={<LogOut size={20} color="#dc2626" />}
          label="Sign Out"
          onPress={() => signOut.mutate()}
          destructive
        />
      </ScrollView>
    </Screen>
  );
}

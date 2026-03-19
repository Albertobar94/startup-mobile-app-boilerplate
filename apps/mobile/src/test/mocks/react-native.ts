import { vi } from "vitest";

const noop = vi.fn();

export const View = "View";
export const Text = "Text";
export const TextInput = "TextInput";
export const TouchableOpacity = "TouchableOpacity";
export const Pressable = "Pressable";
export const ScrollView = "ScrollView";
export const FlatList = "FlatList";
export const Image = "Image";
export const ActivityIndicator = "ActivityIndicator";
export const KeyboardAvoidingView = "KeyboardAvoidingView";
export const Modal = "Modal";
export const SafeAreaView = "SafeAreaView";

export const StyleSheet = {
  create: (styles: Record<string, unknown>) => styles,
  flatten: vi.fn((style: unknown) => style),
  hairlineWidth: 1,
};

export const Platform = {
  OS: "ios" as const,
  select: vi.fn((obj: Record<string, unknown>) => obj.ios),
  Version: 17,
};

export const Dimensions = {
  get: vi.fn(() => ({ width: 375, height: 812, scale: 3, fontScale: 1 })),
  addEventListener: vi.fn(() => ({ remove: noop })),
};

export const Appearance = {
  getColorScheme: vi.fn(() => "light"),
  addChangeListener: vi.fn(() => ({ remove: noop })),
};

export const AppState = {
  currentState: "active",
  addEventListener: vi.fn(() => ({ remove: noop })),
};

export const Keyboard = {
  addListener: vi.fn(() => ({ remove: noop })),
  dismiss: noop,
};

export const Alert = {
  alert: noop,
};

export const Linking = {
  openURL: vi.fn(),
  canOpenURL: vi.fn().mockResolvedValue(true),
};

export default {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  ScrollView,
  FlatList,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  SafeAreaView,
  StyleSheet,
  Platform,
  Dimensions,
  Appearance,
  AppState,
  Keyboard,
  Alert,
  Linking,
};

import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "react-native": path.resolve(__dirname, "./src/test/mocks/react-native.ts"),
      "react-native-safe-area-context": path.resolve(
        __dirname,
        "./src/test/mocks/react-native-safe-area-context.ts",
      ),
      "react-native-svg": path.resolve(__dirname, "./src/test/mocks/react-native-svg.ts"),
      "lucide-react-native": path.resolve(__dirname, "./src/test/mocks/lucide-react-native.ts"),
    },
  },
});

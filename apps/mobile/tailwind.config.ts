import preset from "@repo/config/tailwind";
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}", "../../packages/ui/src/**/*.{ts,tsx}"],
  presets: [preset],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;

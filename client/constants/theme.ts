import { Platform } from "react-native";

const evoBlack = "#0A0A0B";
const evoGraphite = "#1A1B1F";
const evoPurple = "#7A3CF0";
const evoBlue = "#3AA0FF";
const evoLilac = "#E9E3FF";
const evoText = "#EDEEF2";
const evoTextSecondary = "#9CA3AF";

export const Colors = {
  light: {
    text: "#11181C",
    textSecondary: "#64748B",
    buttonText: "#FFFFFF",
    tabIconDefault: "#687076",
    tabIconSelected: evoPurple,
    link: evoPurple,
    accent: evoBlue,
    success: "#10B981",
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F8FAFC",
    backgroundSecondary: "#F1F5F9",
    backgroundTertiary: "#E2E8F0",
    border: "#E2E8F0",
    cardBorder: "rgba(122, 60, 240, 0.15)",
  },
  dark: {
    text: evoText,
    textSecondary: evoTextSecondary,
    buttonText: "#FFFFFF",
    tabIconDefault: "#6B7280",
    tabIconSelected: evoPurple,
    link: evoPurple,
    accent: evoBlue,
    success: "#10B981",
    backgroundRoot: evoBlack,
    backgroundDefault: evoGraphite,
    backgroundSecondary: "#252629",
    backgroundTertiary: "#2F3035",
    border: "rgba(255, 255, 255, 0.1)",
    cardBorder: "rgba(122, 60, 240, 0.2)",
  },
};

export const BrandColors = {
  purple: evoPurple,
  blue: evoBlue,
  lilac: evoLilac,
  black: evoBlack,
  graphite: evoGraphite,
  neonCyan: "#00D4FF",
  neonMagenta: "#FF00FF",
  neonPink: "#F20089",
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  "6xl": 64,
  inputHeight: 52,
  buttonHeight: 56,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
};

export const Shadows = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  glow: {
    shadowColor: evoPurple,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

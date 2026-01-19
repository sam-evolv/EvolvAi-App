import { Platform } from "react-native";

// Core brand colors
const evoBlack = "#0A0A0B";
const evoGraphite = "#1A1B1F";
const evoPurple = "#7A3CF0";
const evoBlue = "#3AA0FF";
const evoLilac = "#E9E3FF";
const evoText = "#EDEEF2";
const evoTextSecondary = "#9CA3AF";

// Premium accent colors
const evoPurpleLight = "#9D6AF7";
const evoPurpleDark = "#5A1FD1";
const evoBlueLight = "#6BB8FF";
const evoBlueDark = "#1E7FE0";
const evoCyan = "#00D4FF";
const evoMagenta = "#E040FB";
const evoGold = "#FFD700";
const evoSuccess = "#10B981";
const evoWarning = "#F59E0B";
const evoError = "#EF4444";

export const Colors = {
  light: {
    text: "#11181C",
    textSecondary: "#64748B",
    textTertiary: "#94A3B8",
    buttonText: "#FFFFFF",
    tabIconDefault: "#687076",
    tabIconSelected: evoPurple,
    link: evoPurple,
    accent: evoBlue,
    success: evoSuccess,
    warning: evoWarning,
    error: evoError,
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F8FAFC",
    backgroundSecondary: "#F1F5F9",
    backgroundTertiary: "#E2E8F0",
    backgroundElevated: "#FFFFFF",
    border: "#E2E8F0",
    borderLight: "#F1F5F9",
    cardBorder: "rgba(122, 60, 240, 0.12)",
    cardBorderHover: "rgba(122, 60, 240, 0.25)",
    shimmer: "#F1F5F9",
    overlay: "rgba(0, 0, 0, 0.4)",
  },
  dark: {
    text: evoText,
    textSecondary: evoTextSecondary,
    textTertiary: "#6B7280",
    buttonText: "#FFFFFF",
    tabIconDefault: "#6B7280",
    tabIconSelected: evoPurple,
    link: evoPurple,
    accent: evoBlue,
    success: evoSuccess,
    warning: evoWarning,
    error: evoError,
    backgroundRoot: evoBlack,
    backgroundDefault: evoGraphite,
    backgroundSecondary: "#252629",
    backgroundTertiary: "#2F3035",
    backgroundElevated: "#1F2024",
    border: "rgba(255, 255, 255, 0.08)",
    borderLight: "rgba(255, 255, 255, 0.04)",
    cardBorder: "rgba(122, 60, 240, 0.18)",
    cardBorderHover: "rgba(122, 60, 240, 0.35)",
    shimmer: "#252629",
    overlay: "rgba(0, 0, 0, 0.7)",
  },
};

export const BrandColors = {
  // Primary
  purple: evoPurple,
  purpleLight: evoPurpleLight,
  purpleDark: evoPurpleDark,
  blue: evoBlue,
  blueLight: evoBlueLight,
  blueDark: evoBlueDark,

  // Accents
  lilac: evoLilac,
  cyan: evoCyan,
  magenta: evoMagenta,
  gold: evoGold,

  // Base
  black: evoBlack,
  graphite: evoGraphite,

  // Legacy (for compatibility)
  neonCyan: evoCyan,
  neonMagenta: evoMagenta,
  neonPink: "#F20089",
};

// Premium gradient definitions
export const Gradients = {
  // Hero gradients
  purpleBlue: ["#7A3CF0", "#3AA0FF"],
  purplePink: ["#7A3CF0", "#E040FB"],
  blueCyan: ["#3AA0FF", "#00D4FF"],
  darkPurple: ["#0A0A0B", "#1A1020", "#0A0A0B"],

  // Card gradients
  glassLight: ["rgba(255, 255, 255, 0.9)", "rgba(255, 255, 255, 0.7)"],
  glassDark: ["rgba(26, 27, 31, 0.9)", "rgba(26, 27, 31, 0.7)"],

  // Glow gradients
  purpleGlow: ["rgba(122, 60, 240, 0.4)", "rgba(122, 60, 240, 0)"],
  blueGlow: ["rgba(58, 160, 255, 0.4)", "rgba(58, 160, 255, 0)"],

  // Button gradients
  primaryButton: ["#8B4CF7", "#7A3CF0", "#6930E0"],
  secondaryButton: ["#4CB0FF", "#3AA0FF", "#2890EF"],

  // Background mesh
  meshDark: ["#0A0A0B", "#12101A", "#0A0A0B"],
  meshAccent: ["rgba(122, 60, 240, 0.08)", "rgba(58, 160, 255, 0.05)", "transparent"],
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
  "7xl": 80,
  "8xl": 96,
  inputHeight: 52,
  buttonHeight: 56,
  buttonHeightLarge: 64,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  "4xl": 48,
  full: 9999,
};

export const Typography = {
  hero: {
    fontSize: 40,
    lineHeight: 48,
    fontWeight: "800" as const,
    letterSpacing: -1,
  },
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
    letterSpacing: -0.2,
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
  bodyMedium: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500" as const,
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
    letterSpacing: 0.2,
  },
  overline: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "600" as const,
    letterSpacing: 1,
    textTransform: "uppercase" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500" as const,
  },
  button: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600" as const,
    letterSpacing: 0.3,
  },
  buttonSmall: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600" as const,
    letterSpacing: 0.2,
  },
};

export const Shadows = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  large: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 8,
  },
  glow: {
    shadowColor: evoPurple,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  glowIntense: {
    shadowColor: evoPurple,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 32,
    elevation: 12,
  },
  blueGlow: {
    shadowColor: evoBlue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  cardHover: {
    shadowColor: evoPurple,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 8,
  },
  floating: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 32,
    elevation: 16,
  },
};

// Animation presets
export const AnimationConfig = {
  // Spring configs
  springGentle: {
    damping: 20,
    mass: 1,
    stiffness: 100,
  },
  springBouncy: {
    damping: 12,
    mass: 0.8,
    stiffness: 150,
  },
  springSnappy: {
    damping: 18,
    mass: 0.5,
    stiffness: 200,
  },
  springResponsive: {
    damping: 15,
    mass: 0.3,
    stiffness: 150,
    overshootClamping: true,
  },

  // Timing configs (in ms)
  durationFast: 150,
  durationNormal: 300,
  durationSlow: 500,
  durationVerySlow: 800,

  // Stagger delays
  staggerFast: 50,
  staggerNormal: 100,
  staggerSlow: 150,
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

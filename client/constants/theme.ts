import { Platform } from "react-native";

// Core brand colors
const evoBlack = "#08080A";
const evoGraphite = "#141418";
const evoPurple = "#7C3AED";
const evoBlue = "#3B82F6";
const evoLilac = "#EDE9FE";
const evoText = "#F1F1F4";
const evoTextSecondary = "#A1A1AA";

// Premium accent colors
const evoPurpleLight = "#A78BFA";
const evoPurpleDark = "#5B21B6";
const evoBlueLight = "#60A5FA";
const evoBlueDark = "#2563EB";
const evoCyan = "#06B6D4";
const evoMagenta = "#D946EF";
const evoGold = "#FBBF24";
const evoSuccess = "#10B981";
const evoWarning = "#F59E0B";
const evoError = "#EF4444";
const evoRose = "#F43F5E";
const evoAmber = "#F59E0B";

export const Colors = {
  light: {
    text: "#0F172A",
    textSecondary: "#64748B",
    textTertiary: "#94A3B8",
    buttonText: "#FFFFFF",
    tabIconDefault: "#94A3B8",
    tabIconSelected: evoPurple,
    link: evoPurple,
    accent: evoBlue,
    success: evoSuccess,
    warning: evoWarning,
    error: evoError,
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#FAFAFE",
    backgroundSecondary: "#F1F5F9",
    backgroundTertiary: "#E2E8F0",
    backgroundElevated: "#FFFFFF",
    border: "#E2E8F0",
    borderLight: "#F1F5F9",
    cardBorder: "rgba(124, 58, 237, 0.10)",
    cardBorderHover: "rgba(124, 58, 237, 0.22)",
    shimmer: "#F1F5F9",
    overlay: "rgba(0, 0, 0, 0.4)",
  },
  dark: {
    text: evoText,
    textSecondary: evoTextSecondary,
    textTertiary: "#52525B",
    buttonText: "#FFFFFF",
    tabIconDefault: "#52525B",
    tabIconSelected: evoPurpleLight,
    link: evoPurpleLight,
    accent: evoBlue,
    success: evoSuccess,
    warning: evoWarning,
    error: evoError,
    backgroundRoot: evoBlack,
    backgroundDefault: evoGraphite,
    backgroundSecondary: "#1C1C22",
    backgroundTertiary: "#27272E",
    backgroundElevated: "#18181E",
    border: "rgba(255, 255, 255, 0.06)",
    borderLight: "rgba(255, 255, 255, 0.03)",
    cardBorder: "rgba(124, 58, 237, 0.15)",
    cardBorderHover: "rgba(124, 58, 237, 0.30)",
    shimmer: "#1C1C22",
    overlay: "rgba(0, 0, 0, 0.75)",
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
  rose: evoRose,
  amber: evoAmber,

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
  purpleBlue: ["#7C3AED", "#3B82F6"],
  purplePink: ["#7C3AED", "#D946EF"],
  blueCyan: ["#3B82F6", "#06B6D4"],
  cyanPurple: ["#06B6D4", "#7C3AED"],
  rosePurple: ["#F43F5E", "#7C3AED"],
  amberRose: ["#FBBF24", "#F43F5E"],
  darkPurple: ["#08080A", "#150E25", "#08080A"],

  // Card gradients
  glassLight: ["rgba(255, 255, 255, 0.92)", "rgba(255, 255, 255, 0.72)"],
  glassDark: ["rgba(20, 20, 24, 0.88)", "rgba(20, 20, 24, 0.65)"],

  // Glow gradients
  purpleGlow: ["rgba(124, 58, 237, 0.4)", "rgba(124, 58, 237, 0)"],
  blueGlow: ["rgba(59, 130, 246, 0.4)", "rgba(59, 130, 246, 0)"],

  // Button gradients
  primaryButton: ["#8B5CF6", "#7C3AED", "#6D28D9"],
  secondaryButton: ["#60A5FA", "#3B82F6", "#2563EB"],

  // Premium shimmer
  shimmer: ["transparent", "rgba(255, 255, 255, 0.12)", "transparent"],

  // Background mesh
  meshDark: ["#08080A", "#110D1C", "#08080A"],
  meshAccent: ["rgba(124, 58, 237, 0.06)", "rgba(59, 130, 246, 0.04)", "transparent"],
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
    fontSize: 44,
    lineHeight: 50,
    fontWeight: "800" as const,
    letterSpacing: -1.2,
  },
  h1: {
    fontSize: 34,
    lineHeight: 42,
    fontWeight: "700" as const,
    letterSpacing: -0.6,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
    letterSpacing: -0.4,
  },
  h3: {
    fontSize: 22,
    lineHeight: 30,
    fontWeight: "600" as const,
    letterSpacing: -0.2,
  },
  h4: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: "600" as const,
    letterSpacing: -0.1,
  },
  body: {
    fontSize: 16,
    lineHeight: 25,
    fontWeight: "400" as const,
  },
  bodyMedium: {
    fontSize: 16,
    lineHeight: 25,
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
    fontWeight: "700" as const,
    letterSpacing: 1.2,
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
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  large: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  glow: {
    shadowColor: evoPurple,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 8,
  },
  glowIntense: {
    shadowColor: evoPurple,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.55,
    shadowRadius: 36,
    elevation: 12,
  },
  blueGlow: {
    shadowColor: evoBlue,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 8,
  },
  cyanGlow: {
    shadowColor: evoCyan,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 8,
  },
  cardHover: {
    shadowColor: evoPurple,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 28,
    elevation: 8,
  },
  floating: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.18,
    shadowRadius: 40,
    elevation: 16,
  },
  subtle: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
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

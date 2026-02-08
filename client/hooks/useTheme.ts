import { useCallback } from "react";
import { Appearance } from "react-native";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/useColorScheme";

export function useTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const theme = Colors[colorScheme ?? "light"];

  const toggleTheme = useCallback(() => {
    Appearance.setColorScheme(isDark ? "light" : "dark");
  }, [isDark]);

  return {
    theme,
    isDark,
    toggleTheme,
  };
}

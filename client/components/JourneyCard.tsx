import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md;

interface JourneyCardProps {
  step: number;
  title: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
  isLast?: boolean;
}

export function JourneyCard({
  step,
  title,
  description,
  icon,
  isLast = false,
}: JourneyCardProps) {
  const { theme, isDark } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.cardBorder,
          marginRight: isLast ? 0 : Spacing.md,
        },
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.stepBadge,
            { backgroundColor: isDark ? "rgba(122, 60, 240, 0.2)" : "rgba(122, 60, 240, 0.1)" },
          ]}
        >
          <ThemedText
            type="caption"
            style={[styles.stepText, { color: BrandColors.purple }]}
          >
            Step {step}
          </ThemedText>
        </View>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: isDark ? "rgba(58, 160, 255, 0.15)" : "rgba(58, 160, 255, 0.1)" },
          ]}
        >
          <Feather name={icon} size={24} color={BrandColors.blue} />
        </View>
      </View>
      <ThemedText type="h4" style={styles.title}>
        {title}
      </ThemedText>
      <ThemedText
        type="body"
        style={[styles.description, { color: theme.textSecondary }]}
      >
        {description}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.lg,
  },
  stepBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  stepText: {
    fontWeight: "600",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    marginBottom: Spacing.sm,
  },
  description: {
    lineHeight: 22,
  },
});

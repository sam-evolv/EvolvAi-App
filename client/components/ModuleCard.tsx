import React from "react";
import { View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";

interface ModuleCardProps {
  icon: keyof typeof Feather.glyphMap;
  name: string;
  description: string;
  index: number;
}

export function ModuleCard({ icon, name, description, index }: ModuleCardProps) {
  const { theme, isDark } = useTheme();

  const colors = [
    BrandColors.purple,
    BrandColors.blue,
    BrandColors.neonCyan,
    BrandColors.purple,
    BrandColors.blue,
    BrandColors.neonCyan,
  ];
  const color = colors[index % colors.length];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.cardBorder,
        },
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: `${color}20` },
        ]}
      >
        <Feather name={icon} size={20} color={color} />
      </View>
      <View style={styles.textContainer}>
        <ThemedText type="body" style={styles.name}>
          {name}
        </ThemedText>
        <ThemedText
          type="small"
          style={{ color: theme.textSecondary }}
          numberOfLines={1}
        >
          {description}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontWeight: "600",
    marginBottom: 2,
  },
});

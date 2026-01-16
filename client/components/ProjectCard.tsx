import React from "react";
import { View, StyleSheet, Pressable, Dimensions } from "react-native";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";
import { Project } from "@/constants/portfolio";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md) / 2;

interface ProjectCardProps {
  project: Project;
  onPress: () => void;
  index?: number;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ProjectCard({ project, onPress, index = 0 }: ProjectCardProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.cardBorder,
        },
        animatedStyle,
      ]}
    >
      <Image
        source={project.image}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.content}>
        <View
          style={[
            styles.tagBadge,
            { backgroundColor: isDark ? "rgba(122, 60, 240, 0.15)" : "rgba(122, 60, 240, 0.1)" },
          ]}
        >
          <ThemedText
            type="caption"
            style={[styles.tagText, { color: BrandColors.purple }]}
            numberOfLines={1}
          >
            {project.tag}
          </ThemedText>
        </View>
        <ThemedText type="body" style={styles.name} numberOfLines={2}>
          {project.name}
        </ThemedText>
        <View style={styles.footer}>
          <Feather
            name={project.icon as keyof typeof Feather.glyphMap}
            size={14}
            color={theme.textSecondary}
          />
          <Feather name="arrow-up-right" size={14} color={BrandColors.blue} />
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 100,
  },
  content: {
    padding: Spacing.md,
  },
  tagBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
    marginBottom: Spacing.sm,
  },
  tagText: {
    fontSize: 10,
    fontWeight: "600",
  },
  name: {
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

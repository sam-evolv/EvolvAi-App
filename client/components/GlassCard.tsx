import React from "react";
import { View, StyleSheet, ViewStyle, Pressable } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Shadows, AnimationConfig } from "@/constants/theme";

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  intensity?: "light" | "medium" | "strong";
  glowColor?: string;
  enableHover?: boolean;
  disabled?: boolean;
  // Accessibility props
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: "button" | "link" | "none";
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function GlassCard({
  children,
  style,
  onPress,
  intensity = "medium",
  glowColor,
  enableHover = true,
  disabled = false,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole = "button",
  testID,
}: GlassCardProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const blurIntensity = {
    light: isDark ? 20 : 40,
    medium: isDark ? 40 : 60,
    strong: isDark ? 60 : 80,
  }[intensity];

  const handlePressIn = () => {
    if (disabled) return;
    scale.value = withSpring(0.97, AnimationConfig.springResponsive);
    pressed.value = withSpring(1, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
    pressed.value = withSpring(0, AnimationConfig.springResponsive);
  };

  const animatedStyle = useAnimatedStyle(() => {
    const shadowOpacity = interpolate(
      pressed.value,
      [0, 1],
      [0, 0.3],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ scale: scale.value }],
      shadowOpacity: enableHover ? shadowOpacity : 0,
    };
  });

  const borderAnimatedStyle = useAnimatedStyle(() => {
    const borderOpacity = interpolate(
      pressed.value,
      [0, 1],
      [isDark ? 0.15 : 0.1, isDark ? 0.35 : 0.25],
      Extrapolation.CLAMP
    );

    return {
      borderColor: glowColor
        ? `${glowColor}${Math.round(borderOpacity * 255).toString(16).padStart(2, "0")}`
        : `rgba(122, 60, 240, ${borderOpacity})`,
    };
  });

  const Container = onPress ? AnimatedPressable : Animated.View;

  return (
    <Container
      onPress={onPress}
      onPressIn={onPress ? handlePressIn : undefined}
      onPressOut={onPress ? handlePressOut : undefined}
      disabled={disabled}
      accessible={!!onPress}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityRole={onPress ? accessibilityRole : undefined}
      accessibilityState={onPress ? { disabled } : undefined}
      testID={testID}
      style={[
        styles.container,
        {
          shadowColor: glowColor || "#7A3CF0",
        },
        enableHover && Shadows.medium,
        animatedStyle,
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.border,
          borderAnimatedStyle,
        ]}
      >
        <BlurView
          intensity={blurIntensity}
          tint={isDark ? "dark" : "light"}
          style={styles.blur}
        >
          <LinearGradient
            colors={
              isDark
                ? ["rgba(26, 27, 31, 0.8)", "rgba(26, 27, 31, 0.6)"]
                : ["rgba(255, 255, 255, 0.9)", "rgba(255, 255, 255, 0.7)"]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            {children}
          </LinearGradient>
        </BlurView>
      </Animated.View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.xl,
    overflow: "hidden",
  },
  border: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: "hidden",
  },
  blur: {
    overflow: "hidden",
  },
  gradient: {
    overflow: "hidden",
  },
});

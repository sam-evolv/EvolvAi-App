import React, { useEffect } from "react";
import { View, StyleSheet, ViewStyle, Pressable } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withTiming,
  withDelay,
  interpolate,
  Extrapolation,
  Easing,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Shadows, AnimationConfig, BrandColors } from "@/constants/theme";

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  intensity?: "light" | "medium" | "strong";
  glowColor?: string;
  enableHover?: boolean;
  disabled?: boolean;
  animatedBorder?: boolean;
  neonBorder?: boolean;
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
  animatedBorder = false,
  neonBorder = false,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole = "button",
  testID,
}: GlassCardProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);
  const borderShimmer = useSharedValue(0);

  // Animated border glow effect
  useEffect(() => {
    if (animatedBorder || neonBorder) {
      borderShimmer.value = withDelay(
        Math.random() * 1500,
        withRepeat(
          withTiming(1, {
            duration: neonBorder ? 2000 : 3500,
            easing: Easing.inOut(Easing.ease),
          }),
          -1,
          true
        )
      );
    }
  }, [animatedBorder, neonBorder]);

  // Stronger blur for more visible glass
  const blurIntensity = {
    light: isDark ? 30 : 50,
    medium: isDark ? 50 : 70,
    strong: isDark ? 75 : 95,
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
      [0, 0.35],
      Extrapolation.CLAMP
    );
    return {
      transform: [{ scale: scale.value }],
      shadowOpacity: enableHover ? shadowOpacity : 0,
    };
  });

  const borderAnimatedStyle = useAnimatedStyle(() => {
    if (neonBorder) {
      const neonOpacity = interpolate(
        borderShimmer.value,
        [0, 0.5, 1],
        [0.3, 0.7, 0.3]
      );
      return {
        borderColor: glowColor
          ? `${glowColor}${Math.round(neonOpacity * 255).toString(16).padStart(2, "0")}`
          : `rgba(124, 58, 237, ${neonOpacity})`,
        borderWidth: 1.5,
      };
    }

    const baseBorderOpacity = isDark ? 0.15 : 0.1;
    const pressedBorderOpacity = isDark ? 0.4 : 0.25;

    const borderOpacity = interpolate(
      pressed.value,
      [0, 1],
      [baseBorderOpacity, pressedBorderOpacity],
      Extrapolation.CLAMP
    );

    const shimmerBoost = animatedBorder
      ? interpolate(borderShimmer.value, [0, 0.5, 1], [0, 0.15, 0])
      : 0;

    const finalOpacity = borderOpacity + shimmerBoost;

    return {
      borderColor: glowColor
        ? `${glowColor}${Math.round(finalOpacity * 255).toString(16).padStart(2, "0")}`
        : `rgba(124, 58, 237, ${finalOpacity})`,
    };
  });

  const Container = onPress ? AnimatedPressable : Animated.View;

  const accentColor = glowColor || BrandColors.purple;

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
          shadowColor: accentColor,
          shadowOpacity: neonBorder ? 0.3 : 0,
          shadowRadius: neonBorder ? 20 : 0,
          shadowOffset: { width: 0, height: 0 },
        },
        enableHover && Shadows.medium,
        animatedStyle,
        style,
      ]}
    >
      <Animated.View style={[styles.border, borderAnimatedStyle]}>
        <BlurView
          intensity={blurIntensity}
          tint={isDark ? "dark" : "light"}
          style={styles.blur}
        >
          <LinearGradient
            colors={
              isDark
                ? [
                    "rgba(22, 22, 28, 0.85)",
                    "rgba(18, 18, 24, 0.7)",
                  ]
                : [
                    "rgba(255, 255, 255, 0.95)",
                    "rgba(255, 255, 255, 0.8)",
                  ]
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            {/* Top highlight edge for glass realism */}
            <View
              style={[
                styles.topHighlight,
                {
                  backgroundColor: isDark
                    ? "rgba(255, 255, 255, 0.04)"
                    : "rgba(255, 255, 255, 0.6)",
                },
              ]}
            />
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
  topHighlight: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 1,
  },
});

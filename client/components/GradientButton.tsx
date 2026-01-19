import React from "react";
import { StyleSheet, Pressable, ViewStyle, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolateColor,
  useDerivedValue,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import {
  Spacing,
  BorderRadius,
  Shadows,
  AnimationConfig,
  Gradients,
  BrandColors,
} from "@/constants/theme";

interface GradientButtonProps {
  children: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "small" | "medium" | "large";
  icon?: keyof typeof Feather.glyphMap;
  iconPosition?: "left" | "right";
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export function GradientButton({
  children,
  onPress,
  variant = "primary",
  size = "medium",
  icon,
  iconPosition = "right",
  disabled = false,
  loading = false,
  style,
  fullWidth = false,
}: GradientButtonProps) {
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const isDisabled = disabled || loading;

  const handlePressIn = () => {
    if (isDisabled) return;
    scale.value = withSpring(0.96, AnimationConfig.springResponsive);
    pressed.value = withSpring(1, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
    pressed.value = withSpring(0, AnimationConfig.springResponsive);
  };

  const handlePress = () => {
    if (!isDisabled) {
      onPress();
    }
  };

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: isDisabled ? 0.5 : 1,
  }));

  const gradientColors =
    variant === "primary"
      ? Gradients.primaryButton
      : variant === "secondary"
      ? Gradients.secondaryButton
      : ["transparent", "transparent", "transparent"];

  const sizeStyles = {
    small: {
      height: 40,
      paddingHorizontal: Spacing.lg,
      fontSize: 14,
      iconSize: 16,
    },
    medium: {
      height: Spacing.buttonHeight,
      paddingHorizontal: Spacing.xl,
      fontSize: 16,
      iconSize: 18,
    },
    large: {
      height: Spacing.buttonHeightLarge,
      paddingHorizontal: Spacing["2xl"],
      fontSize: 18,
      iconSize: 20,
    },
  }[size];

  const shadowStyle = variant === "primary" ? Shadows.glow : variant === "secondary" ? Shadows.blueGlow : {};

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      style={[
        styles.container,
        shadowStyle,
        animatedContainerStyle,
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      <LinearGradient
        colors={gradientColors as [string, string, ...string[]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.gradient,
          {
            height: sizeStyles.height,
            paddingHorizontal: sizeStyles.paddingHorizontal,
            borderRadius: BorderRadius.md,
          },
          variant === "outline" && styles.outline,
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" size="small" />
        ) : (
          <>
            {icon && iconPosition === "left" && (
              <Feather
                name={icon}
                size={sizeStyles.iconSize}
                color="#FFFFFF"
                style={styles.iconLeft}
              />
            )}
            <ThemedText
              style={[
                styles.text,
                {
                  fontSize: sizeStyles.fontSize,
                  color: variant === "outline" ? BrandColors.purple : "#FFFFFF",
                },
              ]}
            >
              {children}
            </ThemedText>
            {icon && iconPosition === "right" && (
              <Feather
                name={icon}
                size={sizeStyles.iconSize}
                color={variant === "outline" ? BrandColors.purple : "#FFFFFF"}
                style={styles.iconRight}
              />
            )}
          </>
        )}
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  fullWidth: {
    width: "100%",
  },
  gradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  outline: {
    borderWidth: 2,
    borderColor: BrandColors.purple,
    backgroundColor: "transparent",
  },
  text: {
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  iconLeft: {
    marginRight: Spacing.sm,
  },
  iconRight: {
    marginLeft: Spacing.sm,
  },
});

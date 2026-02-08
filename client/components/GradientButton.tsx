import React, { useEffect } from "react";
import { StyleSheet, Pressable, ViewStyle, ActivityIndicator, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
  interpolate,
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
  const shimmerX = useSharedValue(-1);

  const isDisabled = disabled || loading;

  // Shimmer animation for primary buttons
  useEffect(() => {
    if (variant === "primary" && !isDisabled) {
      shimmerX.value = withDelay(
        1000,
        withRepeat(
          withTiming(1, {
            duration: 2500,
            easing: Easing.inOut(Easing.ease),
          }),
          -1,
          false
        )
      );
    }
  }, [variant, isDisabled]);

  const handlePressIn = () => {
    if (isDisabled) return;
    scale.value = withSpring(0.96, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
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

  const shimmerStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      shimmerX.value,
      [-1, 0, 1],
      [-200, 0, 200]
    );
    return {
      transform: [{ translateX }, { skewX: "-20deg" }],
    };
  });

  const gradientColors =
    variant === "primary"
      ? Gradients.primaryButton
      : variant === "secondary"
      ? Gradients.secondaryButton
      : ["transparent", "transparent", "transparent"];

  const sizeStyles = {
    small: {
      height: 42,
      paddingHorizontal: Spacing.lg,
      fontSize: 14,
      iconSize: 16,
      borderRadius: BorderRadius.sm,
    },
    medium: {
      height: Spacing.buttonHeight,
      paddingHorizontal: Spacing.xl,
      fontSize: 16,
      iconSize: 18,
      borderRadius: BorderRadius.md,
    },
    large: {
      height: Spacing.buttonHeightLarge,
      paddingHorizontal: Spacing["2xl"],
      fontSize: 17,
      iconSize: 20,
      borderRadius: BorderRadius.lg,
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
        { borderRadius: sizeStyles.borderRadius },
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
            borderRadius: sizeStyles.borderRadius,
          },
          variant === "outline" && [styles.outline, { borderRadius: sizeStyles.borderRadius }],
        ]}
      >
        {/* Shimmer overlay */}
        {variant === "primary" && !isDisabled && (
          <Animated.View style={[styles.shimmerContainer, shimmerStyle]}>
            <LinearGradient
              colors={["transparent", "rgba(255, 255, 255, 0.15)", "transparent"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.shimmerGradient}
            />
          </Animated.View>
        )}

        {loading ? (
          <ActivityIndicator color="#FFFFFF" size="small" />
        ) : (
          <View style={styles.contentRow}>
            {icon && iconPosition === "left" && (
              <Feather
                name={icon}
                size={sizeStyles.iconSize}
                color={variant === "outline" ? BrandColors.purple : "#FFFFFF"}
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
          </View>
        )}
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  fullWidth: {
    width: "100%",
  },
  gradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  contentRow: {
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
  shimmerContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  shimmerGradient: {
    width: 80,
    height: "100%",
  },
});

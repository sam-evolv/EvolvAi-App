import React, { useEffect } from "react";
import { StyleSheet, Dimensions, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
  interpolate,
} from "react-native-reanimated";

import { useTheme } from "@/hooks/useTheme";
import { BrandColors } from "@/constants/theme";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

interface AnimatedBackgroundProps {
  variant?: "hero" | "subtle" | "vibrant";
  children?: React.ReactNode;
}

export function AnimatedBackground({
  variant = "subtle",
  children,
}: AnimatedBackgroundProps) {
  const { isDark } = useTheme();
  const animation = useSharedValue(0);

  useEffect(() => {
    animation.value = withRepeat(
      withTiming(1, {
        duration: 8000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const orb1Style = useAnimatedStyle(() => {
    const translateX = interpolate(animation.value, [0, 1], [-50, 50]);
    const translateY = interpolate(animation.value, [0, 1], [-30, 30]);
    const scale = interpolate(animation.value, [0, 0.5, 1], [1, 1.2, 1]);

    return {
      transform: [
        { translateX },
        { translateY },
        { scale },
      ],
    };
  });

  const orb2Style = useAnimatedStyle(() => {
    const translateX = interpolate(animation.value, [0, 1], [40, -40]);
    const translateY = interpolate(animation.value, [0, 1], [20, -20]);
    const scale = interpolate(animation.value, [0, 0.5, 1], [1.1, 0.9, 1.1]);

    return {
      transform: [
        { translateX },
        { translateY },
        { scale },
      ],
    };
  });

  const orb3Style = useAnimatedStyle(() => {
    const translateX = interpolate(animation.value, [0, 1], [30, -30]);
    const translateY = interpolate(animation.value, [0, 1], [-40, 40]);
    const scale = interpolate(animation.value, [0, 0.5, 1], [0.9, 1.15, 0.9]);

    return {
      transform: [
        { translateX },
        { translateY },
        { scale },
      ],
    };
  });

  const getOrbOpacity = () => {
    switch (variant) {
      case "hero":
        return isDark ? 0.25 : 0.15;
      case "vibrant":
        return isDark ? 0.35 : 0.2;
      default:
        return isDark ? 0.15 : 0.08;
    }
  };

  const orbOpacity = getOrbOpacity();

  return (
    <View style={styles.container}>
      {/* Base gradient */}
      <LinearGradient
        colors={
          isDark
            ? ["#0A0A0B", "#0D0B12", "#0A0A0B"]
            : ["#FFFFFF", "#F8FAFC", "#FFFFFF"]
        }
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Animated orbs */}
      <Animated.View
        style={[
          styles.orb,
          styles.orb1,
          { opacity: orbOpacity },
          orb1Style,
        ]}
      >
        <LinearGradient
          colors={[BrandColors.purple, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.orb,
          styles.orb2,
          { opacity: orbOpacity * 0.8 },
          orb2Style,
        ]}
      >
        <LinearGradient
          colors={[BrandColors.blue, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.orb,
          styles.orb3,
          { opacity: orbOpacity * 0.6 },
          orb3Style,
        ]}
      >
        <LinearGradient
          colors={[BrandColors.cyan, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>

      {/* Content */}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  },
  orb: {
    position: "absolute",
    borderRadius: 9999,
  },
  orbGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 9999,
  },
  orb1: {
    width: SCREEN_WIDTH * 0.8,
    height: SCREEN_WIDTH * 0.8,
    top: -SCREEN_WIDTH * 0.2,
    right: -SCREEN_WIDTH * 0.2,
  },
  orb2: {
    width: SCREEN_WIDTH * 0.6,
    height: SCREEN_WIDTH * 0.6,
    bottom: SCREEN_HEIGHT * 0.3,
    left: -SCREEN_WIDTH * 0.2,
  },
  orb3: {
    width: SCREEN_WIDTH * 0.5,
    height: SCREEN_WIDTH * 0.5,
    bottom: -SCREEN_WIDTH * 0.1,
    right: -SCREEN_WIDTH * 0.1,
  },
});

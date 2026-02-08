import React, { useEffect, useMemo } from "react";
import { StyleSheet, Dimensions, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withDelay,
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

// Floating particle component
function FloatingParticle({
  size,
  color,
  startX,
  startY,
  duration,
  delay,
}: {
  size: number;
  color: string;
  startX: number;
  startY: number;
  duration: number;
  delay: number;
}) {
  const animation = useSharedValue(0);

  useEffect(() => {
    animation.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, {
          duration,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(animation.value, [0, 1], [0, -40]);
    const translateX = interpolate(animation.value, [0, 0.5, 1], [0, 15, 0]);
    const opacity = interpolate(animation.value, [0, 0.3, 0.7, 1], [0.15, 0.5, 0.5, 0.15]);
    const scale = interpolate(animation.value, [0, 0.5, 1], [0.8, 1.1, 0.8]);

    return {
      transform: [{ translateX }, { translateY }, { scale }],
      opacity,
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: startX,
          top: startY,
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
        },
        animatedStyle,
      ]}
    />
  );
}

export function AnimatedBackground({
  variant = "subtle",
  children,
}: AnimatedBackgroundProps) {
  const { isDark } = useTheme();
  const animation = useSharedValue(0);
  const secondaryAnimation = useSharedValue(0);

  useEffect(() => {
    animation.value = withRepeat(
      withTiming(1, {
        duration: 10000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
    secondaryAnimation.value = withDelay(
      2000,
      withRepeat(
        withTiming(1, {
          duration: 14000,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );
  }, []);

  const orb1Style = useAnimatedStyle(() => {
    const translateX = interpolate(animation.value, [0, 1], [-60, 60]);
    const translateY = interpolate(animation.value, [0, 1], [-40, 40]);
    const scale = interpolate(animation.value, [0, 0.5, 1], [1, 1.3, 1]);

    return {
      transform: [{ translateX }, { translateY }, { scale }],
    };
  });

  const orb2Style = useAnimatedStyle(() => {
    const translateX = interpolate(secondaryAnimation.value, [0, 1], [50, -50]);
    const translateY = interpolate(secondaryAnimation.value, [0, 1], [30, -30]);
    const scale = interpolate(secondaryAnimation.value, [0, 0.5, 1], [1.15, 0.85, 1.15]);

    return {
      transform: [{ translateX }, { translateY }, { scale }],
    };
  });

  const orb3Style = useAnimatedStyle(() => {
    const translateX = interpolate(animation.value, [0, 1], [35, -35]);
    const translateY = interpolate(animation.value, [0, 1], [-50, 50]);
    const scale = interpolate(animation.value, [0, 0.5, 1], [0.85, 1.2, 0.85]);

    return {
      transform: [{ translateX }, { translateY }, { scale }],
    };
  });

  const orb4Style = useAnimatedStyle(() => {
    const translateX = interpolate(secondaryAnimation.value, [0, 1], [-25, 25]);
    const translateY = interpolate(secondaryAnimation.value, [0, 1], [35, -35]);
    const scale = interpolate(secondaryAnimation.value, [0, 0.5, 1], [1, 1.25, 1]);

    return {
      transform: [{ translateX }, { translateY }, { scale }],
    };
  });

  const getOrbOpacity = () => {
    switch (variant) {
      case "hero":
        return isDark ? 0.22 : 0.12;
      case "vibrant":
        return isDark ? 0.32 : 0.18;
      default:
        return isDark ? 0.12 : 0.06;
    }
  };

  const orbOpacity = getOrbOpacity();

  // Generate particles for hero/vibrant variants
  const particles = useMemo(() => {
    if (variant !== "hero" && variant !== "vibrant") return [];
    const count = variant === "vibrant" ? 12 : 8;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: 2 + Math.random() * 3,
      color: isDark
        ? `rgba(124, 58, 237, ${0.2 + Math.random() * 0.3})`
        : `rgba(124, 58, 237, ${0.1 + Math.random() * 0.15})`,
      startX: Math.random() * SCREEN_WIDTH,
      startY: Math.random() * SCREEN_HEIGHT,
      duration: 4000 + Math.random() * 6000,
      delay: Math.random() * 3000,
    }));
  }, [variant, isDark]);

  return (
    <View style={styles.container}>
      {/* Base gradient */}
      <LinearGradient
        colors={
          isDark
            ? ["#08080A", "#0E0B18", "#08080A"]
            : ["#FFFFFF", "#FAFAFF", "#FFFFFF"]
        }
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      {/* Primary purple orb */}
      <Animated.View
        style={[styles.orb, styles.orb1, { opacity: orbOpacity }, orb1Style]}
      >
        <LinearGradient
          colors={[BrandColors.purple, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>

      {/* Secondary blue orb */}
      <Animated.View
        style={[styles.orb, styles.orb2, { opacity: orbOpacity * 0.8 }, orb2Style]}
      >
        <LinearGradient
          colors={[BrandColors.blue, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>

      {/* Cyan accent orb */}
      <Animated.View
        style={[styles.orb, styles.orb3, { opacity: orbOpacity * 0.6 }, orb3Style]}
      >
        <LinearGradient
          colors={[BrandColors.cyan, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </Animated.View>

      {/* Fourth accent orb for extra depth */}
      {(variant === "hero" || variant === "vibrant") && (
        <Animated.View
          style={[styles.orb, styles.orb4, { opacity: orbOpacity * 0.5 }, orb4Style]}
        >
          <LinearGradient
            colors={[BrandColors.magenta, "transparent"]}
            style={styles.orbGradient}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />
        </Animated.View>
      )}

      {/* Floating particles */}
      {particles.map((p) => (
        <FloatingParticle key={p.id} {...p} />
      ))}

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
    width: SCREEN_WIDTH * 0.85,
    height: SCREEN_WIDTH * 0.85,
    top: -SCREEN_WIDTH * 0.25,
    right: -SCREEN_WIDTH * 0.2,
  },
  orb2: {
    width: SCREEN_WIDTH * 0.65,
    height: SCREEN_WIDTH * 0.65,
    bottom: SCREEN_HEIGHT * 0.3,
    left: -SCREEN_WIDTH * 0.25,
  },
  orb3: {
    width: SCREEN_WIDTH * 0.55,
    height: SCREEN_WIDTH * 0.55,
    bottom: -SCREEN_WIDTH * 0.15,
    right: -SCREEN_WIDTH * 0.1,
  },
  orb4: {
    width: SCREEN_WIDTH * 0.45,
    height: SCREEN_WIDTH * 0.45,
    top: SCREEN_HEIGHT * 0.4,
    right: SCREEN_WIDTH * 0.2,
  },
});

import React, { useEffect, useMemo } from "react";
import { StyleSheet, Dimensions, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withDelay,
  withSequence,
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

// Glowing particle that floats and pulses
function GlowParticle({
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
        withTiming(1, { duration, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(animation.value, [0, 1], [0, -60]);
    const translateX = interpolate(animation.value, [0, 0.5, 1], [0, 20, 0]);
    const opacity = interpolate(animation.value, [0, 0.3, 0.7, 1], [0.1, 0.7, 0.7, 0.1]);
    const scale = interpolate(animation.value, [0, 0.5, 1], [0.6, 1.4, 0.6]);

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
          shadowColor: color,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.8,
          shadowRadius: size * 2,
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

  // Primary orb animation
  const anim1 = useSharedValue(0);
  const anim2 = useSharedValue(0);
  const anim3 = useSharedValue(0);

  // Breathing pulse for hero
  const breathe = useSharedValue(0);

  useEffect(() => {
    anim1.value = withRepeat(
      withTiming(1, { duration: 12000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    anim2.value = withDelay(
      1500,
      withRepeat(
        withTiming(1, { duration: 16000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );
    anim3.value = withDelay(
      3000,
      withRepeat(
        withTiming(1, { duration: 14000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      )
    );
    breathe.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 4000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  // Large vivid purple orb - top right
  const orb1Style = useAnimatedStyle(() => {
    const translateX = interpolate(anim1.value, [0, 1], [-40, 80]);
    const translateY = interpolate(anim1.value, [0, 1], [-30, 60]);
    const scale = interpolate(breathe.value, [0, 1], [1, 1.25]);
    return { transform: [{ translateX }, { translateY }, { scale }] };
  });

  // Blue orb - left center
  const orb2Style = useAnimatedStyle(() => {
    const translateX = interpolate(anim2.value, [0, 1], [60, -60]);
    const translateY = interpolate(anim2.value, [0, 1], [40, -40]);
    const scale = interpolate(breathe.value, [0, 1], [1.1, 0.85]);
    return { transform: [{ translateX }, { translateY }, { scale }] };
  });

  // Cyan orb - bottom
  const orb3Style = useAnimatedStyle(() => {
    const translateX = interpolate(anim3.value, [0, 1], [40, -50]);
    const translateY = interpolate(anim3.value, [0, 1], [-40, 60]);
    const scale = interpolate(breathe.value, [0, 1], [0.9, 1.2]);
    return { transform: [{ translateX }, { translateY }, { scale }] };
  });

  // Magenta orb - hero/vibrant only
  const orb4Style = useAnimatedStyle(() => {
    const translateX = interpolate(anim1.value, [0, 1], [-30, 50]);
    const translateY = interpolate(anim2.value, [0, 1], [30, -50]);
    const scale = interpolate(breathe.value, [0, 1], [1, 1.3]);
    return { transform: [{ translateX }, { translateY }, { scale }] };
  });

  // MUCH more visible opacity for dramatic effect
  const getOrbOpacity = () => {
    switch (variant) {
      case "hero":
        return isDark ? 0.45 : 0.25;
      case "vibrant":
        return isDark ? 0.55 : 0.3;
      default:
        return isDark ? 0.2 : 0.1;
    }
  };

  const orbOpacity = getOrbOpacity();

  // Generate glowing particles
  const particles = useMemo(() => {
    if (variant === "subtle") return [];
    const count = variant === "vibrant" ? 18 : 12;
    const particleColors = [
      BrandColors.purple,
      BrandColors.blue,
      BrandColors.cyan,
      BrandColors.magenta,
    ];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      size: 3 + Math.random() * 5,
      color: particleColors[i % particleColors.length],
      startX: Math.random() * SCREEN_WIDTH,
      startY: Math.random() * SCREEN_HEIGHT,
      duration: 3000 + Math.random() * 5000,
      delay: Math.random() * 4000,
    }));
  }, [variant]);

  return (
    <View style={styles.container}>
      {/* Deep base gradient */}
      <LinearGradient
        colors={
          isDark
            ? variant === "vibrant"
              ? ["#08080A", "#1A0B2E", "#0B1120", "#08080A"]
              : variant === "hero"
              ? ["#08080A", "#140E22", "#0C1018", "#08080A"]
              : ["#08080A", "#0E0B15", "#08080A"]
            : variant === "vibrant"
            ? ["#FFFFFF", "#F0EBFF", "#EBF4FF", "#FFFFFF"]
            : variant === "hero"
            ? ["#FFFFFF", "#F5F0FF", "#F0F5FF", "#FFFFFF"]
            : ["#FFFFFF", "#FAFAFF", "#FFFFFF"]
        }
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        locations={variant === "subtle" ? [0, 0.5, 1] : [0, 0.3, 0.7, 1]}
      />

      {/* Large vivid purple orb */}
      <Animated.View
        style={[
          styles.orb,
          styles.orbPurple,
          { opacity: orbOpacity },
          orb1Style,
        ]}
      >
        <LinearGradient
          colors={[BrandColors.purple, `${BrandColors.purple}40`, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.3, y: 0.2 }}
          end={{ x: 0.8, y: 0.9 }}
        />
      </Animated.View>

      {/* Large vivid blue orb */}
      <Animated.View
        style={[
          styles.orb,
          styles.orbBlue,
          { opacity: orbOpacity * 0.85 },
          orb2Style,
        ]}
      >
        <LinearGradient
          colors={[BrandColors.blue, `${BrandColors.blue}40`, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.3, y: 0.2 }}
          end={{ x: 0.8, y: 0.9 }}
        />
      </Animated.View>

      {/* Cyan accent orb */}
      <Animated.View
        style={[
          styles.orb,
          styles.orbCyan,
          { opacity: orbOpacity * 0.7 },
          orb3Style,
        ]}
      >
        <LinearGradient
          colors={[BrandColors.cyan, `${BrandColors.cyan}40`, "transparent"]}
          style={styles.orbGradient}
          start={{ x: 0.3, y: 0.2 }}
          end={{ x: 0.8, y: 0.9 }}
        />
      </Animated.View>

      {/* Magenta orb for hero/vibrant */}
      {(variant === "hero" || variant === "vibrant") && (
        <Animated.View
          style={[
            styles.orb,
            styles.orbMagenta,
            { opacity: orbOpacity * 0.6 },
            orb4Style,
          ]}
        >
          <LinearGradient
            colors={[BrandColors.magenta, `${BrandColors.magenta}40`, "transparent"]}
            style={styles.orbGradient}
            start={{ x: 0.3, y: 0.2 }}
            end={{ x: 0.8, y: 0.9 }}
          />
        </Animated.View>
      )}

      {/* Glowing particles */}
      {particles.map((p) => (
        <GlowParticle key={p.id} {...p} />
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
  // MUCH larger orbs for visible impact
  orbPurple: {
    width: SCREEN_WIDTH * 1.2,
    height: SCREEN_WIDTH * 1.2,
    top: -SCREEN_WIDTH * 0.4,
    right: -SCREEN_WIDTH * 0.3,
  },
  orbBlue: {
    width: SCREEN_WIDTH * 0.9,
    height: SCREEN_WIDTH * 0.9,
    bottom: SCREEN_HEIGHT * 0.25,
    left: -SCREEN_WIDTH * 0.35,
  },
  orbCyan: {
    width: SCREEN_WIDTH * 0.8,
    height: SCREEN_WIDTH * 0.8,
    bottom: -SCREEN_WIDTH * 0.2,
    right: -SCREEN_WIDTH * 0.15,
  },
  orbMagenta: {
    width: SCREEN_WIDTH * 0.7,
    height: SCREEN_WIDTH * 0.7,
    top: SCREEN_HEIGHT * 0.35,
    right: SCREEN_WIDTH * 0.1,
  },
});

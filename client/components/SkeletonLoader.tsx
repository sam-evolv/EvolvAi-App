import React, { useEffect } from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  interpolate,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function SkeletonLoader({
  width = "100%",
  height = 20,
  borderRadius = BorderRadius.sm,
  style,
}: SkeletonLoaderProps) {
  const { isDark } = useTheme();
  const animation = useSharedValue(0);

  useEffect(() => {
    animation.value = withRepeat(
      withTiming(1, {
        duration: 1200,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      animation.value,
      [0, 1],
      [-200, 200]
    );

    return {
      transform: [{ translateX }],
    };
  });

  const backgroundColor = isDark
    ? "rgba(255, 255, 255, 0.05)"
    : "rgba(0, 0, 0, 0.05)";

  const shimmerColors = isDark
    ? ["transparent", "rgba(255, 255, 255, 0.08)", "transparent"]
    : ["transparent", "rgba(0, 0, 0, 0.03)", "transparent"];

  return (
    <View
      style={[
        styles.container,
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor,
        },
        style,
      ]}
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
    >
      <Animated.View style={[styles.shimmer, animatedStyle]}>
        <LinearGradient
          colors={shimmerColors as [string, string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        />
      </Animated.View>
    </View>
  );
}

// Preset skeleton components
export function SkeletonCard({ style }: { style?: ViewStyle }) {
  return (
    <View style={[styles.card, style]}>
      <SkeletonLoader height={160} borderRadius={BorderRadius.lg} />
      <View style={styles.cardContent}>
        <SkeletonLoader width="70%" height={24} style={{ marginBottom: Spacing.sm }} />
        <SkeletonLoader width="100%" height={16} style={{ marginBottom: Spacing.xs }} />
        <SkeletonLoader width="85%" height={16} />
      </View>
    </View>
  );
}

export function SkeletonListItem({ style }: { style?: ViewStyle }) {
  return (
    <View style={[styles.listItem, style]}>
      <SkeletonLoader width={48} height={48} borderRadius={BorderRadius.md} />
      <View style={styles.listItemContent}>
        <SkeletonLoader width="60%" height={18} style={{ marginBottom: Spacing.xs }} />
        <SkeletonLoader width="40%" height={14} />
      </View>
    </View>
  );
}

export function SkeletonText({
  lines = 3,
  style,
}: {
  lines?: number;
  style?: ViewStyle;
}) {
  return (
    <View style={style}>
      {Array.from({ length: lines }).map((_, index) => (
        <SkeletonLoader
          key={index}
          width={index === lines - 1 ? "60%" : "100%"}
          height={16}
          style={{ marginBottom: index < lines - 1 ? Spacing.sm : 0 }}
        />
      ))}
    </View>
  );
}

export function SkeletonAvatar({
  size = 48,
  style,
}: {
  size?: number;
  style?: ViewStyle;
}) {
  return (
    <SkeletonLoader
      width={size}
      height={size}
      borderRadius={size / 2}
      style={style}
    />
  );
}

export function SkeletonButton({ style }: { style?: ViewStyle }) {
  return (
    <SkeletonLoader
      width="100%"
      height={52}
      borderRadius={BorderRadius.lg}
      style={style}
    />
  );
}

// Full page skeleton
export function SkeletonPage() {
  return (
    <View style={styles.page}>
      <SkeletonLoader width="60%" height={32} style={{ marginBottom: Spacing.md }} />
      <SkeletonLoader width="80%" height={18} style={{ marginBottom: Spacing["2xl"] }} />
      <SkeletonCard style={{ marginBottom: Spacing.lg }} />
      <SkeletonCard style={{ marginBottom: Spacing.lg }} />
      <SkeletonListItem style={{ marginBottom: Spacing.md }} />
      <SkeletonListItem style={{ marginBottom: Spacing.md }} />
      <SkeletonListItem />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  shimmer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: 200,
  },
  gradient: {
    flex: 1,
  },
  card: {
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
  },
  cardContent: {
    padding: Spacing.md,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
  },
  listItemContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  page: {
    flex: 1,
    padding: Spacing.lg,
  },
});

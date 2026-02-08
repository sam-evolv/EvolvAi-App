import React, { useCallback } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { GlassCard } from "@/components/GlassCard";
import { useTheme } from "@/hooks/useTheme";
import {
  Spacing,
  BrandColors,
  BorderRadius,
  Shadows,
  AnimationConfig,
  Gradients,
} from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_GAP = Spacing.md;
const CARD_WIDTH = (SCREEN_WIDTH - Spacing.lg * 2 - CARD_GAP) / 2;

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// ─── Action card data ────────────────────────────────────────────────────────

const ACTIONS = [
  {
    id: "demo",
    icon: "send" as const,
    title: "Demo Request",
    description: "See a live walkthrough tailored to your business",
    gradient: ["#A855F7", "#7C3AED", "#6D28D9"] as string[],
    accentColor: BrandColors.purple,
    route: "DemoRequest" as const,
  },
  {
    id: "pricing",
    icon: "credit-card" as const,
    title: "Get Estimate",
    description: "Transparent pricing built around your needs",
    gradient: ["#60A5FA", "#3B82F6", "#2563EB"] as string[],
    accentColor: BrandColors.blue,
    route: "Pricing" as const,
  },
  {
    id: "preview",
    icon: "eye" as const,
    title: "AI Preview",
    description: "Watch AI design your site in real time",
    gradient: ["#F0ABFC", "#D946EF", "#A21CAF"] as string[],
    accentColor: BrandColors.magenta,
    route: "AIPreview" as const,
  },
  {
    id: "roi",
    icon: "trending-up" as const,
    title: "ROI Calculator",
    description: "Quantify the value before you commit",
    gradient: ["#67E8F9", "#06B6D4", "#0891B2"] as string[],
    accentColor: BrandColors.cyan,
    route: "ROICalculator" as const,
  },
] as const;

// ─── Trust items ─────────────────────────────────────────────────────────────

const TRUST_ITEMS = [
  "No Commitment",
  "Free Consultation",
  "Cancel Anytime",
] as const;

// ─── Action Card Component ───────────────────────────────────────────────────

function ActionCard({
  action,
  index,
}: {
  action: (typeof ACTIONS)[number];
  index: number;
}) {
  const navigation = useNavigation<NavigationProp>();
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.96, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, []);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, AnimationConfig.springBouncy);
  }, []);

  const handlePress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate(action.route);
  }, [navigation, action.route]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      entering={FadeInDown.delay(300 + index * 100)
        .duration(600)
        .springify()}
      style={styles.cardWrapper}
    >
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedStyle}
        accessibilityRole="button"
        accessibilityLabel={action.title}
        accessibilityHint={action.description}
      >
        <GlassCard
          intensity="medium"
          animatedBorder
          glowColor={action.accentColor}
          style={styles.actionCard}
        >
          {/* Large gradient icon circle */}
          <LinearGradient
            colors={action.gradient as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.iconCircle}
          >
            <Feather name={action.icon} size={26} color="#FFFFFF" />
          </LinearGradient>

          {/* Title */}
          <ThemedText type="h4" style={styles.cardTitle} numberOfLines={1}>
            {action.title}
          </ThemedText>

          {/* Description */}
          <ThemedText
            type="small"
            style={[styles.cardDescription, { color: theme.textSecondary }]}
            numberOfLines={1}
          >
            {action.description}
          </ThemedText>

          {/* Explore link */}
          <View style={styles.exploreRow}>
            <ThemedText
              type="small"
              style={[styles.exploreText, { color: action.accentColor }]}
            >
              Explore
            </ThemedText>
            <Feather name="arrow-right" size={14} color={action.accentColor} />
          </View>
        </GlassCard>
      </AnimatedPressable>
    </Animated.View>
  );
}

// ─── Main Screen ─────────────────────────────────────────────────────────────

export default function GetStartedScreen() {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  return (
    <AnimatedBackground variant="hero">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero Section ──────────────────────────────────── */}
        <Animated.View
          entering={FadeInDown.delay(80).duration(600).springify()}
          style={styles.heroSection}
        >
          {/* Gradient badge pill */}
          <View style={styles.badgePillWrap}>
            <LinearGradient
              colors={Gradients.primaryButton as [string, string, ...string[]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.badgePill}
            >
              <Feather
                name="zap"
                size={12}
                color="#FFFFFF"
                style={{ marginRight: Spacing.xs }}
              />
              <ThemedText type="overline" style={styles.badgePillText}>
                START YOUR JOURNEY
              </ThemedText>
            </LinearGradient>
          </View>

          {/* Large gradient hero text */}
          <View style={styles.heroTextWrap}>
            <ThemedText type="hero" style={styles.heroLine}>
              Let's Build
            </ThemedText>
            <LinearGradient
              colors={
                Gradients.purpleBlue as [string, string, ...string[]]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.heroGradientMask}
            >
              <ThemedText
                type="hero"
                style={[styles.heroLine, styles.heroGradientText]}
              >
                Something
              </ThemedText>
            </LinearGradient>
            <ThemedText type="hero" style={styles.heroLine}>
              Amazing
            </ThemedText>
          </View>
        </Animated.View>

        {/* ── 2x2 Action Grid ──────────────────────────────── */}
        <View style={styles.grid}>
          {ACTIONS.map((action, index) => (
            <ActionCard key={action.id} action={action} index={index} />
          ))}
        </View>

        {/* ── Trust Strip ──────────────────────────────────── */}
        <Animated.View
          entering={FadeInUp.delay(750).duration(600).springify()}
        >
          <GlassCard
            intensity="light"
            neonBorder
            glowColor={BrandColors.cyan}
            style={styles.trustCard}
          >
            <View style={styles.trustRow}>
              {TRUST_ITEMS.map((label, idx) => (
                <View key={label} style={styles.trustItem}>
                  <Feather
                    name="check-circle"
                    size={18}
                    color={BrandColors.cyan}
                  />
                  <ThemedText
                    type="small"
                    style={[
                      styles.trustLabel,
                      { color: theme.textSecondary },
                    ]}
                    numberOfLines={1}
                  >
                    {label}
                  </ThemedText>
                </View>
              ))}
            </View>
          </GlassCard>
        </Animated.View>
      </ScrollView>
    </AnimatedBackground>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },

  // Hero
  heroSection: {
    marginBottom: Spacing["3xl"],
  },
  badgePillWrap: {
    alignSelf: "flex-start",
    marginBottom: Spacing.lg,
  },
  badgePill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  badgePillText: {
    color: "#FFFFFF",
    fontWeight: "700",
    letterSpacing: 1.2,
    fontSize: 11,
  },
  heroTextWrap: {
    gap: 0,
  },
  heroLine: {
    lineHeight: 58,
  },
  heroGradientMask: {
    alignSelf: "flex-start",
    borderRadius: BorderRadius.xs,
  },
  heroGradientText: {
    color: "#FFFFFF",
  },

  // Grid
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: CARD_GAP,
    marginBottom: Spacing["2xl"],
  },
  cardWrapper: {
    width: CARD_WIDTH,
  },
  actionCard: {
    padding: Spacing.lg,
    minHeight: 200,
    justifyContent: "flex-start",
  },

  // Card internals
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
    ...Shadows.medium,
  },
  cardTitle: {
    marginBottom: Spacing.xs,
  },
  cardDescription: {
    lineHeight: 18,
    marginBottom: Spacing.md,
  },
  exploreRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    marginTop: "auto",
  },
  exploreText: {
    fontWeight: "700",
  },

  // Trust strip
  trustCard: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  trustRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  trustItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    flex: 1,
    justifyContent: "center",
  },
  trustLabel: {
    fontWeight: "600",
    fontSize: 12,
  },
});

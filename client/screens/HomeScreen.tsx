import React, { useEffect, useCallback } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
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
  withTiming,
  withDelay,
  withRepeat,
  withSequence,
  interpolate,
  Easing,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { GlassCard } from "@/components/GlassCard";
import { GradientButton } from "@/components/GradientButton";
import { useTheme } from "@/hooks/useTheme";
import {
  Spacing,
  BrandColors,
  BorderRadius,
  Shadows,
  AnimationConfig,
  Gradients,
} from "@/constants/theme";
import { bookingStackModules } from "@/constants/portfolio";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Animated counter component
function AnimatedStat({
  value,
  suffix,
  label,
  color,
  delay: animDelay,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
  delay: number;
}) {
  const { theme } = useTheme();
  const displayValue = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(animDelay, withTiming(1, { duration: 400 }));
    displayValue.value = withDelay(
      animDelay + 200,
      withTiming(value, { duration: 1200, easing: Easing.out(Easing.cubic) })
    );
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const numberStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.statItem, containerStyle]}>
      <Animated.View style={numberStyle}>
        <ThemedText type="h2" style={{ color }}>
          {Math.round(value)}
          {suffix}
        </ThemedText>
      </Animated.View>
      <ThemedText type="small" style={{ color: theme.textSecondary }}>
        {label}
      </ThemedText>
    </Animated.View>
  );
}

// Journey step card
function JourneyCard({
  step,
  title,
  description,
  icon,
  color,
  index,
}: {
  step: number;
  title: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
  color: string;
  index: number;
}) {
  const { theme, isDark } = useTheme();

  return (
    <Animated.View
      entering={FadeInDown.delay(400 + index * 100).duration(500).springify()}
      style={styles.journeyCard}
    >
      <View
        style={[
          styles.journeyCardInner,
          {
            backgroundColor: isDark
              ? "rgba(20, 20, 24, 0.8)"
              : "rgba(255, 255, 255, 0.9)",
            borderColor: `${color}18`,
          },
          Shadows.medium,
        ]}
      >
        <View style={styles.journeyCardHeader}>
          <View style={[styles.journeyStep, { backgroundColor: `${color}15` }]}>
            <ThemedText type="caption" style={{ color, fontWeight: "700" }}>
              {step}
            </ThemedText>
          </View>
          <View style={[styles.journeyIcon, { backgroundColor: `${color}12` }]}>
            <Feather name={icon} size={20} color={color} />
          </View>
        </View>
        <ThemedText type="bodyMedium" style={styles.journeyTitle}>
          {title}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary, lineHeight: 20 }}>
          {description}
        </ThemedText>
      </View>
    </Animated.View>
  );
}

// Module card
function ModuleItem({
  module,
  index,
}: {
  module: (typeof bookingStackModules)[0];
  index: number;
}) {
  const { theme, isDark } = useTheme();
  const colors = [BrandColors.purple, BrandColors.blue, BrandColors.cyan, BrandColors.magenta, BrandColors.purpleLight, BrandColors.blue];
  const color = colors[index % colors.length];

  return (
    <Animated.View
      entering={FadeInUp.delay(600 + index * 60).duration(400).springify()}
      style={styles.moduleItem}
    >
      <View style={[styles.moduleIcon, { backgroundColor: `${color}12` }]}>
        <Feather
          name={module.icon as keyof typeof Feather.glyphMap}
          size={18}
          color={color}
        />
      </View>
      <View style={styles.moduleText}>
        <ThemedText type="bodyMedium">{module.name}</ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {module.description}
        </ThemedText>
      </View>
      <View style={[styles.moduleCheck, { backgroundColor: `${BrandColors.cyan}12` }]}>
        <Feather name="check" size={14} color={BrandColors.cyan} />
      </View>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();

  // Hero glow animation
  const glowPulse = useSharedValue(0);

  useEffect(() => {
    glowPulse.value = withRepeat(
      withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => {
    const scale = interpolate(glowPulse.value, [0, 1], [1, 1.15]);
    const opacity = interpolate(glowPulse.value, [0, 1], [0.3, 0.6]);
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  const handleDemoPress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("DemoRequest");
  }, [navigation]);

  const handlePricingPress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("Pricing");
  }, [navigation]);

  const JOURNEY_STEPS = [
    {
      step: 1,
      title: "Tell Us Your Vision",
      description: "Share your business goals and we'll craft the perfect plan.",
      icon: "message-circle" as const,
      color: BrandColors.purple,
    },
    {
      step: 2,
      title: "We Build It Fast",
      description: "Custom design & development delivered in just 7 days.",
      icon: "code" as const,
      color: BrandColors.blue,
    },
    {
      step: 3,
      title: "Go Live & Grow",
      description: "Launch your presence and start winning customers online.",
      icon: "trending-up" as const,
      color: BrandColors.cyan,
    },
  ];

  return (
    <AnimatedBackground variant="hero">
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["3xl"],
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.hero}>
          {/* Breathing glow */}
          <Animated.View style={[styles.heroGlow, glowStyle]}>
            <LinearGradient
              colors={[BrandColors.purple, "transparent"]}
              style={styles.heroGlowGradient}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
            />
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(100).duration(600)}
            style={styles.heroBadge}
          >
            <LinearGradient
              colors={Gradients.primaryButton as [string, string, ...string[]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.heroBadgeGradient}
            >
              <Feather name="zap" size={12} color="#FFFFFF" style={{ marginRight: 4 }} />
              <ThemedText type="caption" style={{ color: "#FFFFFF", fontWeight: "700" }}>
                LIVE IN 7 DAYS
              </ThemedText>
            </LinearGradient>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(200).duration(600)}>
            <ThemedText type="hero" style={styles.heroTitle}>
              Your Business{"\n"}Deserves{" "}
              <ThemedText type="hero" style={{ color: BrandColors.purple }}>
                Better
              </ThemedText>
            </ThemedText>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(300).duration(600)}>
            <ThemedText
              type="body"
              style={[styles.heroSubtitle, { color: theme.textSecondary }]}
            >
              Beautiful websites & booking systems for Irish businesses.
              Custom-built, blazing fast, ready in days.
            </ThemedText>
          </Animated.View>

          {/* CTA Buttons */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(600)}
            style={styles.ctaRow}
          >
            <GradientButton
              onPress={handleDemoPress}
              icon="arrow-right"
              size="large"
              fullWidth
            >
              Get Started Free
            </GradientButton>
            <Pressable
              onPress={handlePricingPress}
              style={styles.secondaryCta}
              accessibilityRole="button"
              accessibilityLabel="View pricing"
            >
              <ThemedText type="bodyMedium" style={{ color: BrandColors.purple }}>
                See Pricing
              </ThemedText>
              <Feather name="chevron-right" size={16} color={BrandColors.purple} />
            </Pressable>
          </Animated.View>
        </View>

        {/* Stats Section */}
        <Animated.View
          entering={FadeInUp.delay(500).duration(500)}
          style={styles.statsSection}
        >
          <GlassCard intensity="light" animatedBorder style={styles.statsCard}>
            <View style={styles.statsRow}>
              <AnimatedStat
                value={7}
                suffix=" Days"
                label="Avg. Delivery"
                color={BrandColors.purple}
                delay={600}
              />
              <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
              <AnimatedStat
                value={100}
                suffix="%"
                label="Satisfaction"
                color={BrandColors.blue}
                delay={800}
              />
              <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
              <AnimatedStat
                value={24}
                suffix="/7"
                label="Support"
                color={BrandColors.cyan}
                delay={1000}
              />
            </View>
          </GlassCard>
        </Animated.View>

        {/* Journey Section */}
        <View style={styles.section}>
          <Animated.View entering={FadeInDown.delay(600).duration(500)}>
            <ThemedText type="overline" style={{ color: BrandColors.purple, marginBottom: Spacing.xs }}>
              HOW IT WORKS
            </ThemedText>
            <ThemedText type="h2" style={styles.sectionTitle}>
              Simple 3-Step Process
            </ThemedText>
          </Animated.View>

          <View style={styles.journeyList}>
            {JOURNEY_STEPS.map((step, index) => (
              <JourneyCard key={step.step} {...step} index={index} />
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Animated.View entering={FadeInDown.delay(700).duration(500)}>
            <ThemedText type="overline" style={{ color: BrandColors.blue, marginBottom: Spacing.xs }}>
              EXPLORE
            </ThemedText>
            <ThemedText type="h2" style={styles.sectionTitle}>
              Try Our Tools
            </ThemedText>
          </Animated.View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickActionsScroll}
            decelerationRate="fast"
            snapToInterval={SCREEN_WIDTH * 0.6 + Spacing.md}
          >
            {[
              {
                title: "AI Preview",
                description: "See your website in seconds",
                icon: "eye" as const,
                color: BrandColors.magenta,
                gradient: ["#D946EF", "#7C3AED"],
                route: "AIPreview" as const,
              },
              {
                title: "ROI Calculator",
                description: "How much could you save?",
                icon: "trending-up" as const,
                color: BrandColors.cyan,
                gradient: ["#06B6D4", "#3B82F6"],
                route: "ROICalculator" as const,
              },
              {
                title: "Get Estimate",
                description: "Transparent pricing",
                icon: "credit-card" as const,
                color: BrandColors.blue,
                gradient: ["#3B82F6", "#2563EB"],
                route: "Pricing" as const,
              },
            ].map((action, index) => (
              <QuickActionCard
                key={action.title}
                action={action}
                index={index}
              />
            ))}
          </ScrollView>
        </View>

        {/* Booking Stack Section */}
        <View style={styles.section}>
          <Animated.View entering={FadeInDown.delay(800).duration(500)}>
            <ThemedText type="overline" style={{ color: BrandColors.cyan, marginBottom: Spacing.xs }}>
              ALL-IN-ONE PLATFORM
            </ThemedText>
            <ThemedText type="h2" style={styles.sectionTitle}>
              The EvolvAi Stack
            </ThemedText>
            <ThemedText type="body" style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
              Everything you need to run your business online
            </ThemedText>
          </Animated.View>

          <GlassCard intensity="light" style={styles.modulesCard}>
            {bookingStackModules.map((module, index) => (
              <React.Fragment key={module.id}>
                <ModuleItem module={module} index={index} />
                {index < bookingStackModules.length - 1 && (
                  <View
                    style={[styles.moduleDivider, { backgroundColor: theme.border }]}
                  />
                )}
              </React.Fragment>
            ))}
          </GlassCard>
        </View>

        {/* Bottom CTA */}
        <View style={styles.section}>
          <Animated.View entering={FadeInUp.delay(900).duration(500)}>
            <GlassCard intensity="strong" glowColor={BrandColors.purple} animatedBorder style={styles.bottomCta}>
              <View style={styles.bottomCtaContent}>
                <ThemedText type="h3" style={{ textAlign: "center", marginBottom: Spacing.sm }}>
                  Ready to Evolv?
                </ThemedText>
                <ThemedText
                  type="body"
                  style={{ color: theme.textSecondary, textAlign: "center", marginBottom: Spacing.xl }}
                >
                  Join Irish businesses already growing with EvolvAi
                </ThemedText>
                <GradientButton
                  onPress={handleDemoPress}
                  icon="arrow-right"
                  size="large"
                  fullWidth
                >
                  Start Your Journey
                </GradientButton>
              </View>
            </GlassCard>
          </Animated.View>
        </View>
      </ScrollView>
    </AnimatedBackground>
  );
}

// Quick Action Card (horizontal scroll)
function QuickActionCard({
  action,
  index,
}: {
  action: {
    title: string;
    description: string;
    icon: keyof typeof Feather.glyphMap;
    color: string;
    gradient: string[];
    route: keyof RootStackParamList;
  };
  index: number;
}) {
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springBouncy);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      entering={FadeInUp.delay(750 + index * 80).duration(500).springify()}
    >
      <AnimatedPressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          navigation.navigate(action.route);
        }}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.quickActionCard, animatedStyle]}
      >
        <View
          style={[
            styles.quickActionInner,
            {
              backgroundColor: isDark
                ? "rgba(20, 20, 24, 0.8)"
                : "rgba(255, 255, 255, 0.9)",
              borderColor: `${action.color}18`,
            },
            Shadows.medium,
          ]}
        >
          <LinearGradient
            colors={action.gradient as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.quickActionAccent}
          />
          <View style={styles.quickActionBody}>
            <View style={[styles.quickActionIcon, { backgroundColor: `${action.color}12` }]}>
              <Feather name={action.icon} size={20} color={action.color} />
            </View>
            <ThemedText type="bodyMedium" style={{ marginBottom: 2 }}>
              {action.title}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {action.description}
            </ThemedText>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // Hero
  hero: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing["2xl"],
    alignItems: "flex-start",
  },
  heroGlow: {
    position: "absolute",
    top: -80,
    right: -40,
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  heroGlowGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 100,
  },
  heroBadge: {
    marginBottom: Spacing.lg,
  },
  heroBadgeGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
  },
  heroTitle: {
    marginBottom: Spacing.md,
  },
  heroSubtitle: {
    lineHeight: 26,
    marginBottom: Spacing.xl,
    maxWidth: SCREEN_WIDTH * 0.85,
  },
  ctaRow: {
    width: "100%",
    gap: Spacing.md,
    alignItems: "center",
  },
  secondaryCta: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
  },
  // Stats
  statsSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing["2xl"],
  },
  statsCard: {
    padding: Spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    gap: 2,
  },
  statDivider: {
    width: 1,
    height: 36,
  },
  // Journey
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  sectionSubtitle: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    lineHeight: 24,
  },
  journeyList: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  journeyCard: {},
  journeyCardInner: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    overflow: "hidden",
  },
  journeyCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  journeyStep: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  journeyIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  journeyTitle: {
    marginBottom: Spacing.xs,
  },
  // Quick Actions
  quickActionsScroll: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  quickActionCard: {
    width: SCREEN_WIDTH * 0.6,
  },
  quickActionInner: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: "hidden",
  },
  quickActionAccent: {
    height: 3,
  },
  quickActionBody: {
    padding: Spacing.lg,
  },
  quickActionIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  // Modules
  modulesCard: {
    marginHorizontal: Spacing.lg,
    padding: 0,
    overflow: "hidden",
  },
  moduleItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    gap: Spacing.md,
  },
  moduleIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  moduleText: {
    flex: 1,
    gap: 1,
  },
  moduleCheck: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  moduleDivider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: Spacing.md + 40 + Spacing.md,
  },
  // Bottom CTA
  bottomCta: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.xl,
  },
  bottomCtaContent: {
    alignItems: "center",
  },
});

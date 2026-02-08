import React, { useEffect, useCallback, useState } from "react";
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

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// ---------------------------------------------------------------------------
// Animated "E" Logo Mark
// ---------------------------------------------------------------------------
function LogoMark({ pulseAnim }: { pulseAnim: Animated.SharedValue<number> }) {
  const logoScale = useAnimatedStyle(() => ({
    transform: [{ scale: pulseAnim.value }],
  }));

  const glowRing = useAnimatedStyle(() => {
    const ringScale = interpolate(pulseAnim.value, [1, 1.08], [1.15, 1.35]);
    const ringOpacity = interpolate(pulseAnim.value, [1, 1.08], [0.5, 0.15]);
    return {
      transform: [{ scale: ringScale }],
      opacity: ringOpacity,
    };
  });

  const outerGlow = useAnimatedStyle(() => {
    const ringScale = interpolate(pulseAnim.value, [1, 1.08], [1.3, 1.6]);
    const ringOpacity = interpolate(pulseAnim.value, [1, 1.08], [0.25, 0.05]);
    return {
      transform: [{ scale: ringScale }],
      opacity: ringOpacity,
    };
  });

  return (
    <View style={logoStyles.wrapper}>
      {/* Outer glow ring */}
      <Animated.View style={[logoStyles.glowRingOuter, outerGlow]}>
        <LinearGradient
          colors={[BrandColors.purple, BrandColors.magenta, BrandColors.blue]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={logoStyles.glowRingGradient}
        />
      </Animated.View>

      {/* Inner glow ring */}
      <Animated.View style={[logoStyles.glowRing, glowRing]}>
        <LinearGradient
          colors={[BrandColors.purple, BrandColors.cyan, BrandColors.magenta]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={logoStyles.glowRingGradient}
        />
      </Animated.View>

      {/* Logo body */}
      <Animated.View style={[logoStyles.body, logoScale]}>
        <LinearGradient
          colors={["#8B5CF6", "#7C3AED", "#6D28D9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={logoStyles.bodyGradient}
        >
          {/* Stylized "E" built from Views */}
          <View style={logoStyles.eContainer}>
            {/* Top horizontal bar */}
            <View style={logoStyles.eBarTop} />
            {/* Middle horizontal bar (shorter) */}
            <View style={logoStyles.eBarMiddle} />
            {/* Bottom horizontal bar */}
            <View style={logoStyles.eBarBottom} />
            {/* Vertical spine */}
            <View style={logoStyles.eSpine} />
          </View>
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const logoStyles = StyleSheet.create({
  wrapper: {
    width: 140,
    height: 140,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing["2xl"],
  },
  glowRingOuter: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  glowRing: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
  },
  glowRingGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 70,
  },
  body: {
    width: 120,
    height: 120,
    borderRadius: 36,
    overflow: "hidden",
    ...Shadows.glowIntense,
  },
  bodyGradient: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  eContainer: {
    width: 52,
    height: 58,
    position: "relative",
  },
  eSpine: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 10,
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
  },
  eBarTop: {
    position: "absolute",
    left: 0,
    top: 0,
    width: 52,
    height: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
  },
  eBarMiddle: {
    position: "absolute",
    left: 0,
    top: 24,
    width: 40,
    height: 10,
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderRadius: 4,
  },
  eBarBottom: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: 52,
    height: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
  },
});

// ---------------------------------------------------------------------------
// Animated Counter Component
// ---------------------------------------------------------------------------
function MetricCounter({
  target,
  suffix,
  label,
  gradientColors,
  delay: animDelay,
}: {
  target: number;
  suffix: string;
  label: string;
  gradientColors: [string, string];
  delay: number;
}) {
  const { theme } = useTheme();
  const [displayNum, setDisplayNum] = useState(0);
  const progress = useSharedValue(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const duration = 1400;
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const t = Math.min(elapsed / duration, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplayNum(Math.round(eased * target));
        if (t >= 1) clearInterval(interval);
      }, 16);
      return () => clearInterval(interval);
    }, animDelay);
    return () => clearTimeout(timeout);
  }, [target, animDelay]);

  return (
    <Animated.View
      entering={FadeInDown.delay(animDelay).duration(600).springify()}
      style={metricStyles.card}
    >
      <GlassCard neonBorder glowColor={gradientColors[0]} style={metricStyles.glass}>
        <View style={metricStyles.inner}>
          <View style={metricStyles.numberRow}>
            <ThemedText
              type="hero"
              style={[metricStyles.number, { color: gradientColors[0] }]}
            >
              {displayNum}
            </ThemedText>
            <ThemedText
              type="h3"
              style={[metricStyles.suffix, { color: gradientColors[1] }]}
            >
              {suffix}
            </ThemedText>
          </View>
          <ThemedText type="caption" style={{ color: theme.textSecondary, textAlign: "center" }}>
            {label}
          </ThemedText>
        </View>
      </GlassCard>
    </Animated.View>
  );
}

const metricStyles = StyleSheet.create({
  card: {
    flex: 1,
  },
  glass: {
    padding: Spacing.lg,
  },
  inner: {
    alignItems: "center",
    gap: 4,
  },
  numberRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  number: {
    fontSize: 48,
    lineHeight: 54,
    fontWeight: "800",
    letterSpacing: -2,
  },
  suffix: {
    fontWeight: "700",
    marginLeft: 2,
  },
});

// ---------------------------------------------------------------------------
// Premium Service Card
// ---------------------------------------------------------------------------
function ServiceCard({
  title,
  icon,
  features,
  accentColors,
  index,
}: {
  title: string;
  icon: keyof typeof Feather.glyphMap;
  features: string[];
  accentColors: [string, string];
  index: number;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.975, AnimationConfig.springResponsive);
  };
  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springBouncy);
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(600 + index * 120)
        .duration(600)
        .springify()}
    >
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedCardStyle}
      >
        <View
          style={[
            serviceStyles.card,
            {
              backgroundColor: isDark
                ? "rgba(20, 20, 24, 0.85)"
                : "rgba(255, 255, 255, 0.95)",
              borderColor: isDark
                ? `${accentColors[0]}20`
                : `${accentColors[0]}15`,
            },
            Shadows.large,
          ]}
        >
          {/* Top gradient accent bar */}
          <LinearGradient
            colors={accentColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={serviceStyles.accentBar}
          />

          <View style={serviceStyles.cardBody}>
            {/* Icon + Title row */}
            <View style={serviceStyles.headerRow}>
              <View
                style={[
                  serviceStyles.iconCircle,
                  { backgroundColor: `${accentColors[0]}15` },
                ]}
              >
                <Feather name={icon} size={24} color={accentColors[0]} />
              </View>
              <ThemedText type="h3" style={serviceStyles.cardTitle}>
                {title}
              </ThemedText>
            </View>

            {/* Feature bullets */}
            <View style={serviceStyles.features}>
              {features.map((feature, i) => (
                <View key={i} style={serviceStyles.featureRow}>
                  <View
                    style={[
                      serviceStyles.bullet,
                      { backgroundColor: accentColors[0] },
                    ]}
                  />
                  <ThemedText
                    type="body"
                    style={{ color: theme.textSecondary, flex: 1 }}
                  >
                    {feature}
                  </ThemedText>
                </View>
              ))}
            </View>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

const serviceStyles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: "hidden",
  },
  accentBar: {
    height: 5,
    width: "100%",
  },
  cardBody: {
    padding: Spacing.xl,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    flex: 1,
  },
  features: {
    gap: Spacing.md,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  bullet: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
});

// ---------------------------------------------------------------------------
// Timeline Step Card (How It Works)
// ---------------------------------------------------------------------------
function TimelineStep({
  step,
  title,
  description,
  icon,
  color,
  isLast,
  index,
}: {
  step: number;
  title: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
  color: string;
  isLast: boolean;
  index: number;
}) {
  const { theme, isDark } = useTheme();

  return (
    <Animated.View
      entering={FadeInDown.delay(800 + index * 140)
        .duration(600)
        .springify()}
      style={timelineStyles.row}
    >
      {/* Left: number circle + connecting line */}
      <View style={timelineStyles.left}>
        <View style={[timelineStyles.circle, { backgroundColor: color }]}>
          <ThemedText
            type="bodyMedium"
            style={{ color: "#FFFFFF", fontWeight: "800", fontSize: 15 }}
          >
            {step}
          </ThemedText>
        </View>
        {!isLast && (
          <LinearGradient
            colors={[color, BrandColors.purple, "transparent"]}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={timelineStyles.line}
          />
        )}
      </View>

      {/* Right: content card */}
      <View
        style={[
          timelineStyles.content,
          {
            backgroundColor: isDark
              ? "rgba(20, 20, 24, 0.7)"
              : "rgba(255, 255, 255, 0.9)",
            borderColor: `${color}18`,
          },
          Shadows.medium,
        ]}
      >
        <View style={[timelineStyles.stepIcon, { backgroundColor: `${color}12` }]}>
          <Feather name={icon} size={20} color={color} />
        </View>
        <ThemedText type="h4" style={{ marginBottom: Spacing.xs }}>
          {title}
        </ThemedText>
        <ThemedText type="body" style={{ color: theme.textSecondary, lineHeight: 24 }}>
          {description}
        </ThemedText>
      </View>
    </Animated.View>
  );
}

const timelineStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: Spacing.lg,
  },
  left: {
    alignItems: "center",
    width: 44,
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  line: {
    width: 3,
    flex: 1,
    marginTop: -2,
    borderRadius: 2,
  },
  content: {
    flex: 1,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  stepIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
});

// ===========================================================================
// MAIN HOME SCREEN
// ===========================================================================
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();

  // ------ Animations ------
  const logoPulse = useSharedValue(1);
  const badgeFloat = useSharedValue(0);

  useEffect(() => {
    // Logo pulsing: 1 -> 1.08 -> 1, repeating
    logoPulse.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 1600, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );

    // Badge floating up/down
    badgeFloat.value = withRepeat(
      withSequence(
        withTiming(-6, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(6, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: badgeFloat.value }],
  }));

  // ------ Callbacks ------
  const handleDemoPress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("DemoRequest");
  }, [navigation]);

  const handleWorkPress = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate("Pricing");
  }, [navigation]);

  // ------ Data ------
  const SERVICES = [
    {
      title: "Stunning Websites",
      icon: "globe" as const,
      accentColors: [BrandColors.purple, BrandColors.magenta] as [string, string],
      features: [
        "Bespoke design tailored to your brand",
        "Blazing fast, mobile-first performance",
        "Built-in SEO & analytics from day one",
      ],
    },
    {
      title: "Booking Systems",
      icon: "calendar" as const,
      accentColors: [BrandColors.blue, BrandColors.cyan] as [string, string],
      features: [
        "Real-time availability & online payments",
        "Automated email & SMS confirmations",
        "Customer dashboard with review collection",
      ],
    },
    {
      title: "Growth Tools",
      icon: "trending-up" as const,
      accentColors: [BrandColors.cyan, BrandColors.gold] as [string, string],
      features: [
        "Conversion-optimised landing pages",
        "Integrated CRM & lead management",
        "Performance analytics & ROI tracking",
      ],
    },
  ];

  const TIMELINE = [
    {
      step: 1,
      title: "Discovery Call",
      description:
        "We learn your business inside-out -- goals, audience, and brand vision. No jargon, just a real conversation.",
      icon: "message-circle" as const,
      color: BrandColors.purple,
    },
    {
      step: 2,
      title: "Design & Build",
      description:
        "Our team designs, develops, and tests your full platform in 7 days flat. You see progress daily.",
      icon: "code" as const,
      color: BrandColors.blue,
    },
    {
      step: 3,
      title: "Launch & Scale",
      description:
        "Go live with confidence. We handle hosting, maintenance, and support so you can focus on growth.",
      icon: "rocket" as const,
      color: BrandColors.cyan,
    },
  ];

  return (
    <AnimatedBackground variant="hero">
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight,
          paddingBottom: tabBarHeight + Spacing["4xl"],
        }}
        showsVerticalScrollIndicator={false}
        bounces
      >
        {/* =============================================================
            HERO SECTION  (~70% viewport)
        ============================================================= */}
        <View style={[styles.hero, { minHeight: SCREEN_HEIGHT * 0.72 }]}>
          {/* Ambient glow behind hero */}
          <View style={styles.heroAmbient}>
            <LinearGradient
              colors={[
                "rgba(124, 58, 237, 0.20)",
                "rgba(59, 130, 246, 0.08)",
                "transparent",
              ]}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={StyleSheet.absoluteFillObject}
            />
          </View>

          {/* Animated Logo */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(700).springify()}
          >
            <LogoMark pulseAnim={logoPulse} />
          </Animated.View>

          {/* Hero Text */}
          <Animated.View
            entering={FadeInDown.delay(250).duration(700).springify()}
            style={styles.heroTextBlock}
          >
            <ThemedText type="hero" style={styles.heroTitle}>
              Your Business{"\n"}Deserves{" "}
            </ThemedText>
            {/* "Better" with gradient background effect */}
            <View style={styles.gradientTextWrapper}>
              <LinearGradient
                colors={[BrandColors.purple, BrandColors.magenta, BrandColors.blue]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.gradientTextBg}
              />
              <ThemedText
                type="hero"
                style={styles.heroHighlight}
              >
                Better
              </ThemedText>
            </View>
          </Animated.View>

          {/* Subtitle */}
          <Animated.View
            entering={FadeInDown.delay(400).duration(700).springify()}
          >
            <ThemedText
              type="body"
              style={[styles.heroSubtitle, { color: theme.textSecondary }]}
            >
              Custom websites & booking systems for Irish businesses.{"\n"}
              Designed, built, and launched in 7 days.
            </ThemedText>
          </Animated.View>

          {/* Floating badge */}
          <Animated.View
            entering={FadeInDown.delay(500).duration(700).springify()}
            style={badgeStyle}
          >
            <View style={styles.badgeOuter}>
              <LinearGradient
                colors={[BrandColors.purple, BrandColors.magenta]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.badgePill}
              >
                <Feather
                  name="zap"
                  size={13}
                  color="#FFFFFF"
                  style={{ marginRight: 6 }}
                />
                <ThemedText
                  type="caption"
                  style={{
                    color: "#FFFFFF",
                    fontWeight: "800",
                    letterSpacing: 1.5,
                    fontSize: 11,
                  }}
                >
                  WEBSITES IN 7 DAYS
                </ThemedText>
              </LinearGradient>
            </View>
          </Animated.View>

          {/* CTA Buttons */}
          <Animated.View
            entering={FadeInDown.delay(650).duration(700).springify()}
            style={styles.ctaStack}
          >
            <GradientButton
              onPress={handleDemoPress}
              icon="arrow-right"
              size="large"
              fullWidth
            >
              Book Free Demo
            </GradientButton>
            <Pressable
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                handleWorkPress();
              }}
              style={[
                styles.outlineButton,
                {
                  borderColor: isDark
                    ? "rgba(124, 58, 237, 0.4)"
                    : "rgba(124, 58, 237, 0.3)",
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="See our work"
            >
              <Feather
                name="eye"
                size={16}
                color={BrandColors.purpleLight}
                style={{ marginRight: 8 }}
              />
              <ThemedText
                type="bodyMedium"
                style={{ color: BrandColors.purpleLight }}
              >
                See Our Work
              </ThemedText>
            </Pressable>
          </Animated.View>
        </View>

        {/* =============================================================
            METRICS STRIP
        ============================================================= */}
        <View style={styles.section}>
          <Animated.View
            entering={FadeInUp.delay(200).duration(600).springify()}
          >
            <ThemedText
              type="overline"
              style={[styles.sectionLabel, { color: BrandColors.cyan }]}
            >
              BY THE NUMBERS
            </ThemedText>
          </Animated.View>

          <View style={styles.metricsRow}>
            <MetricCounter
              target={50}
              suffix="+"
              label="Projects Delivered"
              gradientColors={[BrandColors.purple, BrandColors.purpleLight]}
              delay={400}
            />
            <MetricCounter
              target={100}
              suffix="%"
              label="Client Satisfaction"
              gradientColors={[BrandColors.blue, BrandColors.cyan]}
              delay={550}
            />
            <MetricCounter
              target={7}
              suffix=""
              label="Day Delivery"
              gradientColors={[BrandColors.cyan, BrandColors.gold]}
              delay={700}
            />
          </View>
        </View>

        {/* =============================================================
            WHAT WE BUILD
        ============================================================= */}
        <View style={styles.section}>
          <Animated.View
            entering={FadeInDown.delay(400).duration(600).springify()}
            style={styles.sectionHeader}
          >
            <ThemedText
              type="overline"
              style={[styles.sectionLabel, { color: BrandColors.purple }]}
            >
              WHAT WE BUILD
            </ThemedText>
            <ThemedText type="h2" style={styles.sectionTitle}>
              Premium Digital Products
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.sectionSub, { color: theme.textSecondary }]}
            >
              Everything your business needs to thrive online, crafted with
              obsessive attention to detail.
            </ThemedText>
          </Animated.View>

          <View style={styles.servicesStack}>
            {SERVICES.map((svc, i) => (
              <ServiceCard key={svc.title} {...svc} index={i} />
            ))}
          </View>
        </View>

        {/* =============================================================
            HOW IT WORKS (Timeline)
        ============================================================= */}
        <View style={styles.section}>
          <Animated.View
            entering={FadeInDown.delay(600).duration(600).springify()}
            style={styles.sectionHeader}
          >
            <ThemedText
              type="overline"
              style={[styles.sectionLabel, { color: BrandColors.blue }]}
            >
              HOW IT WORKS
            </ThemedText>
            <ThemedText type="h2" style={styles.sectionTitle}>
              Three Steps to Launch
            </ThemedText>
          </Animated.View>

          <View style={styles.timeline}>
            {TIMELINE.map((step, i) => (
              <TimelineStep
                key={step.step}
                {...step}
                isLast={i === TIMELINE.length - 1}
                index={i}
              />
            ))}
          </View>
        </View>

        {/* =============================================================
            BOTTOM CTA
        ============================================================= */}
        <View style={[styles.section, { marginBottom: 0 }]}>
          <Animated.View
            entering={FadeInUp.delay(800).duration(600).springify()}
          >
            <GlassCard
              neonBorder
              glowColor={BrandColors.purple}
              style={styles.bottomCta}
            >
              <View style={styles.bottomCtaInner}>
                {/* Decorative gradient orb */}
                <View style={styles.ctaOrb}>
                  <LinearGradient
                    colors={[
                      "rgba(124, 58, 237, 0.2)",
                      "rgba(217, 70, 239, 0.1)",
                      "transparent",
                    ]}
                    style={styles.ctaOrbGradient}
                  />
                </View>

                <ThemedText type="h2" style={styles.bottomCtaTitle}>
                  Ready to Transform{"\n"}Your Business?
                </ThemedText>
                <ThemedText
                  type="body"
                  style={[styles.bottomCtaSub, { color: theme.textSecondary }]}
                >
                  Join dozens of Irish businesses already growing with EvolvAi.
                  Your new website is just one conversation away.
                </ThemedText>

                <GradientButton
                  onPress={handleDemoPress}
                  icon="arrow-right"
                  size="large"
                  fullWidth
                >
                  Get Started Today
                </GradientButton>
              </View>
            </GlassCard>
          </Animated.View>
        </View>
      </ScrollView>
    </AnimatedBackground>
  );
}

// ===========================================================================
// STYLES
// ===========================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // ----- Hero -----
  hero: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing["3xl"],
    paddingBottom: Spacing["4xl"],
    overflow: "hidden",
  },
  heroAmbient: {
    ...StyleSheet.absoluteFillObject,
    top: -100,
    height: SCREEN_HEIGHT * 0.85,
  },
  heroTextBlock: {
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  heroTitle: {
    textAlign: "center",
    fontSize: 52,
    lineHeight: 56,
    letterSpacing: -1.8,
    fontWeight: "800",
  },
  gradientTextWrapper: {
    position: "relative",
    overflow: "hidden",
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    marginTop: Spacing.xs,
  },
  gradientTextBg: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.18,
  },
  heroHighlight: {
    fontSize: 52,
    lineHeight: 56,
    letterSpacing: -1.8,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  heroSubtitle: {
    textAlign: "center",
    lineHeight: 26,
    maxWidth: SCREEN_WIDTH * 0.85,
    marginBottom: Spacing.xl,
  },

  // Badge
  badgeOuter: {
    marginBottom: Spacing["2xl"],
    ...Shadows.glow,
  },
  badgePill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },

  // CTAs
  ctaStack: {
    width: "100%",
    gap: Spacing.md,
    alignItems: "center",
    paddingHorizontal: Spacing.md,
  },
  outlineButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md + 2,
    paddingHorizontal: Spacing["2xl"],
    width: "100%",
  },

  // ----- Sections -----
  section: {
    marginBottom: Spacing["4xl"],
    paddingHorizontal: Spacing.lg,
  },
  sectionHeader: {
    marginBottom: Spacing.xl,
  },
  sectionLabel: {
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    marginBottom: Spacing.sm,
  },
  sectionSub: {
    lineHeight: 24,
    maxWidth: SCREEN_WIDTH * 0.9,
  },

  // Metrics
  metricsRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },

  // Services
  servicesStack: {
    gap: Spacing.lg,
  },

  // Timeline
  timeline: {
    paddingLeft: Spacing.xs,
  },

  // Bottom CTA
  bottomCta: {
    padding: Spacing["2xl"],
    overflow: "hidden",
  },
  bottomCtaInner: {
    alignItems: "center",
    position: "relative",
  },
  ctaOrb: {
    position: "absolute",
    top: -60,
    right: -40,
    width: 180,
    height: 180,
  },
  ctaOrbGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 90,
  },
  bottomCtaTitle: {
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  bottomCtaSub: {
    textAlign: "center",
    lineHeight: 24,
    marginBottom: Spacing["2xl"],
    maxWidth: SCREEN_WIDTH * 0.8,
  },
});

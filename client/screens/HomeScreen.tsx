import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  Pressable,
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
  withDelay,
  withSequence,
  withTiming,
  interpolate,
  Extrapolation,
  useAnimatedScrollHandler,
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
const CARD_WIDTH = SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md;

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const journeySteps = [
  {
    step: 1,
    title: "Share your vision",
    description: "One quick conversation to understand your business and goals.",
    icon: "message-circle" as const,
    color: BrandColors.purple,
  },
  {
    step: 2,
    title: "Watch it come alive",
    description: "Your custom site built in days with real-time previews.",
    icon: "code" as const,
    color: BrandColors.blue,
  },
  {
    step: 3,
    title: "Go live instantly",
    description: "Launch with bookings, payments, and everything connected.",
    icon: "globe" as const,
    color: BrandColors.cyan,
  },
  {
    step: 4,
    title: "Grow your business",
    description: "Watch real bookings flow in and your business expand.",
    icon: "trending-up" as const,
    color: BrandColors.magenta,
  },
];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Premium Stat Card Component
function PremiumStatCard({
  icon,
  value,
  label,
  color,
  delay = 0,
}: {
  icon: keyof typeof Feather.glyphMap;
  value: string;
  label: string;
  color: string;
  delay?: number;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      scale.value = withSpring(1, AnimationConfig.springBouncy);
      opacity.value = withTiming(1, { duration: 400 });
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.statCard, animatedStyle]}>
      <GlassCard intensity="medium" style={styles.statCardInner}>
        <View style={styles.statContent}>
          <View
            style={[
              styles.statIconContainer,
              { backgroundColor: `${color}20` },
            ]}
          >
            <Feather name={icon} size={22} color={color} />
          </View>
          <ThemedText type="h2" style={[styles.statValue, { color }]}>
            {value}
          </ThemedText>
          <ThemedText
            type="small"
            style={[styles.statLabel, { color: theme.textSecondary }]}
          >
            {label}
          </ThemedText>
        </View>
      </GlassCard>
    </Animated.View>
  );
}

// Premium Journey Card Component
function PremiumJourneyCard({
  step,
  title,
  description,
  icon,
  color,
  isLast,
}: {
  step: number;
  title: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
  color: string;
  isLast?: boolean;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.97, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.journeyCard,
        { marginRight: isLast ? 0 : Spacing.md },
        animatedStyle,
      ]}
    >
      <LinearGradient
        colors={
          isDark
            ? [`${color}15`, `${color}05`]
            : [`${color}10`, `${color}03`]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.journeyCardGradient,
          {
            borderColor: `${color}30`,
          },
        ]}
      >
        <View style={styles.journeyHeader}>
          <View
            style={[
              styles.stepBadge,
              { backgroundColor: `${color}20` },
            ]}
          >
            <ThemedText
              type="caption"
              style={[styles.stepText, { color }]}
            >
              Step {step}
            </ThemedText>
          </View>
          <View
            style={[
              styles.journeyIconContainer,
              { backgroundColor: `${color}15` },
            ]}
          >
            <Feather name={icon} size={24} color={color} />
          </View>
        </View>

        <ThemedText type="h4" style={styles.journeyTitle}>
          {title}
        </ThemedText>
        <ThemedText
          type="body"
          style={[styles.journeyDescription, { color: theme.textSecondary }]}
        >
          {description}
        </ThemedText>

        {/* Progress indicator */}
        <View style={styles.journeyProgress}>
          <View
            style={[
              styles.journeyProgressBar,
              { backgroundColor: theme.border },
            ]}
          >
            <View
              style={[
                styles.journeyProgressFill,
                {
                  backgroundColor: color,
                  width: `${(step / 4) * 100}%`,
                },
              ]}
            />
          </View>
        </View>
      </LinearGradient>
    </AnimatedPressable>
  );
}

// Premium Module Card Component
function PremiumModuleCard({
  icon,
  name,
  description,
  index,
}: {
  icon: keyof typeof Feather.glyphMap;
  name: string;
  description: string;
  index: number;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const colors = [
    BrandColors.purple,
    BrandColors.blue,
    BrandColors.cyan,
    BrandColors.magenta,
    BrandColors.purple,
    BrandColors.blue,
  ];
  const color = colors[index % colors.length];

  const handlePressIn = () => {
    scale.value = withSpring(0.98, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={animatedStyle}
    >
      <View
        style={[
          styles.moduleCard,
          {
            backgroundColor: isDark
              ? "rgba(26, 27, 31, 0.6)"
              : "rgba(255, 255, 255, 0.8)",
            borderColor: `${color}25`,
          },
        ]}
      >
        <View
          style={[
            styles.moduleIconContainer,
            { backgroundColor: `${color}15` },
          ]}
        >
          <Feather name={icon} size={20} color={color} />
        </View>
        <View style={styles.moduleTextContainer}>
          <ThemedText type="bodyMedium" style={styles.moduleName}>
            {name}
          </ThemedText>
          <ThemedText
            type="small"
            style={{ color: theme.textSecondary }}
            numberOfLines={1}
          >
            {description}
          </ThemedText>
        </View>
        <Feather
          name="chevron-right"
          size={16}
          color={theme.textTertiary}
        />
      </View>
    </AnimatedPressable>
  );
}

// Quick Action Card Component
function QuickActionCard({
  icon,
  title,
  subtitle,
  color,
  onPress,
  delay = 0,
}: {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
  delay?: number;
}) {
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
      entering={FadeInUp.delay(delay).duration(500)}
      style={styles.quickActionWrapper}
    >
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.quickActionCard, animatedStyle]}
        accessibilityLabel={`${title}, ${subtitle}`}
        accessibilityRole="button"
      >
        <LinearGradient
          colors={[`${color}20`, `${color}08`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.quickActionGradient, { borderColor: `${color}30` }]}
        >
          <View style={[styles.quickActionIcon, { backgroundColor: `${color}25` }]}>
            <Feather name={icon} size={24} color={color} />
          </View>
          <ThemedText type="bodyMedium" style={{ marginBottom: 2 }}>
            {title}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {subtitle}
          </ThemedText>
        </LinearGradient>
      </AnimatedPressable>
    </Animated.View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const heroAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, 150],
      [1, 0.3],
      Extrapolation.CLAMP
    );
    const translateY = interpolate(
      scrollY.value,
      [0, 150],
      [0, -30],
      Extrapolation.CLAMP
    );
    const scale = interpolate(
      scrollY.value,
      [0, 150],
      [1, 0.95],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY }, { scale }],
    };
  });

  return (
    <AnimatedBackground variant="hero">
      <Animated.ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing["2xl"],
          paddingBottom: tabBarHeight + Spacing["4xl"],
        }}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={scrollHandler}
      >
        {/* Hero Section */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(700).springify()}
          style={[styles.heroSection, heroAnimatedStyle]}
        >
          <Image
            source={require("../../assets/images/evolvai-full-logo.png")}
            style={styles.heroLogo}
            resizeMode="contain"
          />

          <View style={styles.heroTextContainer}>
            <ThemedText type="h1" style={styles.heroTitle}>
              Websites & Bookings
            </ThemedText>
            <View style={styles.heroSubtitleContainer}>
              <LinearGradient
                colors={Gradients.purpleBlue as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.heroGradientText}
              >
                <ThemedText type="h1" style={styles.heroHighlight}>
                  Live in Days
                </ThemedText>
              </LinearGradient>
            </View>
          </View>

          <ThemedText
            type="body"
            style={[styles.heroDescription, { color: theme.textSecondary }]}
          >
            Beautiful, custom solutions for Irish businesses.{"\n"}
            No templates. No delays. Just results.
          </ThemedText>

          <View style={styles.heroCTA}>
            <GradientButton
              onPress={() => navigation.navigate("DemoRequest")}
              icon="zap"
              size="large"
            >
              Generate My Demo
            </GradientButton>
          </View>
        </Animated.View>

        {/* Stats Section */}
        <Animated.View
          entering={FadeInUp.delay(400).duration(600)}
          style={styles.statsSection}
        >
          <View style={styles.statsRow}>
            <PremiumStatCard
              icon="clock"
              value="7"
              label="Days to Launch"
              color={BrandColors.purple}
              delay={500}
            />
            <View style={{ width: Spacing.md }} />
            <PremiumStatCard
              icon="star"
              value="100%"
              label="Satisfaction"
              color={BrandColors.blue}
              delay={600}
            />
          </View>
        </Animated.View>

        {/* Trust badges */}
        <Animated.View
          entering={FadeInUp.delay(600).duration(600)}
          style={styles.trustSection}
        >
          <View style={styles.trustBadges}>
            {["Irish Owned", "24/7 Support", "No Hidden Fees"].map(
              (badge, index) => (
                <View
                  key={badge}
                  style={[
                    styles.trustBadge,
                    {
                      backgroundColor: isDark
                        ? "rgba(122, 60, 240, 0.1)"
                        : "rgba(122, 60, 240, 0.08)",
                      borderColor: isDark
                        ? "rgba(122, 60, 240, 0.2)"
                        : "rgba(122, 60, 240, 0.15)",
                    },
                  ]}
                >
                  <Feather
                    name="check"
                    size={12}
                    color={BrandColors.purple}
                    style={{ marginRight: 4 }}
                  />
                  <ThemedText type="caption" style={{ color: BrandColors.purple }}>
                    {badge}
                  </ThemedText>
                </View>
              )
            )}
          </View>
        </Animated.View>

        {/* Journey Section */}
        <Animated.View
          entering={FadeInUp.delay(700).duration(600)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <ThemedText type="overline" style={{ color: BrandColors.purple }}>
              THE PROCESS
            </ThemedText>
            <ThemedText type="h3" style={styles.sectionTitle}>
              From Idea to Online
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.sectionSubtitle, { color: theme.textSecondary }]}
            >
              Your journey from first message to live site
            </ThemedText>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(800).duration(600)}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.journeyScroll}
            decelerationRate="fast"
            snapToInterval={CARD_WIDTH + Spacing.md}
            snapToAlignment="start"
          >
            {journeySteps.map((step, index) => (
              <PremiumJourneyCard
                key={step.step}
                {...step}
                isLast={index === journeySteps.length - 1}
              />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Quick Actions - AI Preview & ROI Calculator */}
        <Animated.View
          entering={FadeInUp.delay(850).duration(600)}
          style={[styles.section, { marginTop: Spacing["2xl"] }]}
        >
          <View style={styles.sectionHeader}>
            <ThemedText type="overline" style={{ color: BrandColors.cyan }}>
              EXPLORE
            </ThemedText>
            <ThemedText type="h3" style={styles.sectionTitle}>
              Try Our Tools
            </ThemedText>
          </View>
          <View style={styles.quickActionsRow}>
            <QuickActionCard
              icon="cpu"
              title="AI Preview"
              subtitle="See your site"
              color={BrandColors.purple}
              onPress={() => navigation.navigate("AIPreview")}
              delay={900}
            />
            <QuickActionCard
              icon="trending-up"
              title="ROI Calculator"
              subtitle="Your savings"
              color={BrandColors.cyan}
              onPress={() => navigation.navigate("ROICalculator")}
              delay={950}
            />
          </View>
        </Animated.View>

        {/* Booking Stack Section */}
        <Animated.View
          entering={FadeInUp.delay(1000).duration(600)}
          style={[styles.section, { marginTop: Spacing["2xl"] }]}
        >
          <View style={styles.sectionHeader}>
            <ThemedText type="overline" style={{ color: BrandColors.blue }}>
              ALL-IN-ONE SOLUTION
            </ThemedText>
            <ThemedText type="h3" style={styles.sectionTitle}>
              The Booking Stack
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.sectionSubtitle, { color: theme.textSecondary }]}
            >
              Six powerful modules working together
            </ThemedText>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(1000).duration(600)}
          style={styles.modulesSection}
        >
          {bookingStackModules.map((module, index) => (
            <PremiumModuleCard
              key={module.id}
              icon={module.icon as any}
              name={module.name}
              description={module.description}
              index={index}
            />
          ))}
        </Animated.View>

        {/* Bottom CTA */}
        <Animated.View
          entering={FadeInUp.delay(1100).duration(600)}
          style={styles.bottomCTA}
        >
          <GlassCard intensity="strong" style={styles.ctaCard}>
            <View style={styles.ctaContent}>
              <ThemedText type="h4" style={styles.ctaTitle}>
                Ready to transform your business?
              </ThemedText>
              <ThemedText
                type="body"
                style={[styles.ctaSubtitle, { color: theme.textSecondary }]}
              >
                Get a personalized demo in minutes
              </ThemedText>
              <View style={styles.ctaButtons}>
                <GradientButton
                  onPress={() => navigation.navigate("DemoRequest")}
                  icon="arrow-right"
                  fullWidth
                >
                  Get Started Free
                </GradientButton>
              </View>
            </View>
          </GlassCard>
        </Animated.View>
      </Animated.ScrollView>
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroSection: {
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  heroLogo: {
    width: 140,
    height: 44,
    marginBottom: Spacing["2xl"],
  },
  heroTextContainer: {
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  heroTitle: {
    textAlign: "center",
    marginBottom: Spacing.xs,
  },
  heroSubtitleContainer: {
    overflow: "hidden",
    borderRadius: BorderRadius.sm,
  },
  heroGradientText: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  heroHighlight: {
    color: "#FFFFFF",
    textAlign: "center",
  },
  heroDescription: {
    textAlign: "center",
    maxWidth: 300,
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  heroCTA: {
    width: "100%",
    maxWidth: 280,
  },
  statsSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  statsRow: {
    flexDirection: "row",
  },
  statCard: {
    flex: 1,
  },
  statCardInner: {
    padding: 0,
  },
  statContent: {
    padding: Spacing.lg,
    alignItems: "center",
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  statValue: {
    marginBottom: Spacing.xs,
  },
  statLabel: {
    textAlign: "center",
  },
  trustSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing["3xl"],
  },
  trustBadges: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  trustBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    marginTop: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  sectionSubtitle: {},
  journeyScroll: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  journeyCard: {
    width: CARD_WIDTH,
  },
  journeyCardGradient: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
  },
  journeyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.lg,
  },
  stepBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  stepText: {
    fontWeight: "600",
  },
  journeyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  journeyTitle: {
    marginBottom: Spacing.sm,
  },
  journeyDescription: {
    lineHeight: 22,
    marginBottom: Spacing.lg,
  },
  journeyProgress: {
    marginTop: "auto",
  },
  journeyProgressBar: {
    height: 3,
    borderRadius: 2,
    overflow: "hidden",
  },
  journeyProgressFill: {
    height: "100%",
    borderRadius: 2,
  },
  modulesSection: {
    paddingHorizontal: Spacing.lg,
  },
  moduleCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  moduleIconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  moduleTextContainer: {
    flex: 1,
  },
  moduleName: {
    marginBottom: 2,
  },
  quickActionsRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  quickActionWrapper: {
    flex: 1,
  },
  quickActionCard: {
    flex: 1,
  },
  quickActionGradient: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    alignItems: "center",
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  bottomCTA: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing["3xl"],
  },
  ctaCard: {
    padding: 0,
  },
  ctaContent: {
    padding: Spacing.xl,
    alignItems: "center",
  },
  ctaTitle: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  ctaSubtitle: {
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  ctaButtons: {
    width: "100%",
  },
});

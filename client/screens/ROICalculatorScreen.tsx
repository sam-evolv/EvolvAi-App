import React, { useState, useMemo, useCallback } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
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
  interpolate,
  Extrapolation,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector, GestureHandlerRootView } from "react-native-gesture-handler";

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
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const SLIDER_WIDTH = SCREEN_WIDTH - Spacing.lg * 4;

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface SliderConfig {
  min: number;
  max: number;
  step: number;
  formatValue: (value: number) => string;
}

const SLIDER_CONFIGS: Record<string, SliderConfig> = {
  averageBookingValue: {
    min: 20,
    max: 500,
    step: 10,
    formatValue: (v) => `€${v}`,
  },
  currentBookingsPerWeek: {
    min: 1,
    max: 100,
    step: 1,
    formatValue: (v) => `${v}`,
  },
  missedBookingsPercent: {
    min: 5,
    max: 50,
    step: 5,
    formatValue: (v) => `${v}%`,
  },
  hoursOnAdmin: {
    min: 1,
    max: 40,
    step: 1,
    formatValue: (v) => `${v}h`,
  },
};

export default function ROICalculatorScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();

  // Slider values
  const [averageBookingValue, setAverageBookingValue] = useState(80);
  const [currentBookingsPerWeek, setCurrentBookingsPerWeek] = useState(25);
  const [missedBookingsPercent, setMissedBookingsPercent] = useState(20);
  const [hoursOnAdmin, setHoursOnAdmin] = useState(10);

  // Calculate ROI
  const calculations = useMemo(() => {
    // Monthly figures
    const monthlyBookings = currentBookingsPerWeek * 4;
    const currentMonthlyRevenue = monthlyBookings * averageBookingValue;

    // Missed revenue recovery (capturing previously missed bookings)
    const missedBookingsRecovered = Math.round((monthlyBookings * missedBookingsPercent) / 100);
    const recoveredRevenue = missedBookingsRecovered * averageBookingValue;

    // Time savings (valued at €25/hour - average Irish wage)
    const hoursSavedPerMonth = hoursOnAdmin * 0.6 * 4; // 60% time saving
    const timeSavingsValue = hoursSavedPerMonth * 25;

    // Additional revenue from 24/7 online booking (estimated 15% increase)
    const onlineBookingIncrease = currentMonthlyRevenue * 0.15;

    // Total monthly benefit
    const totalMonthlyBenefit = recoveredRevenue + timeSavingsValue + onlineBookingIncrease;

    // Annual figures
    const annualBenefit = totalMonthlyBenefit * 12;

    // EvolvAi cost (example pricing)
    const monthlyCost = 149; // Example price
    const annualCost = monthlyCost * 12;

    // ROI calculation
    const netAnnualGain = annualBenefit - annualCost;
    const roiPercentage = ((netAnnualGain / annualCost) * 100).toFixed(0);

    return {
      currentMonthlyRevenue,
      recoveredRevenue,
      timeSavingsValue,
      onlineBookingIncrease,
      totalMonthlyBenefit,
      annualBenefit,
      hoursSavedPerMonth,
      missedBookingsRecovered,
      monthlyCost,
      annualCost,
      netAnnualGain,
      roiPercentage,
    };
  }, [averageBookingValue, currentBookingsPerWeek, missedBookingsPercent, hoursOnAdmin]);

  const handleGetStarted = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.navigate("DemoRequest");
  };

  return (
    <AnimatedBackground variant="hero">
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.xl, paddingBottom: insets.bottom + Spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          style={styles.header}
        >
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Feather name="arrow-left" size={24} color={theme.text} />
          </Pressable>

          <View style={styles.headerContent}>
            <LinearGradient
              colors={[BrandColors.cyan, BrandColors.blue]}
              style={styles.headerIcon}
            >
              <Feather name="trending-up" size={24} color="#FFFFFF" />
            </LinearGradient>
            <ThemedText type="h2" style={styles.headerTitle}>
              ROI Calculator
            </ThemedText>
            <ThemedText type="body" style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
              See how much you could save with EvolvAi
            </ThemedText>
          </View>
        </Animated.View>

        {/* Sliders Section */}
        <Animated.View entering={FadeInUp.delay(200).duration(500)}>
          <GlassCard intensity="medium" style={styles.slidersCard}>
            <ThemedText type="h4" style={styles.cardTitle}>
              Your Business Numbers
            </ThemedText>

            <PremiumSlider
              label="Average Booking Value"
              value={averageBookingValue}
              onChange={setAverageBookingValue}
              config={SLIDER_CONFIGS.averageBookingValue}
              color={BrandColors.purple}
            />

            <PremiumSlider
              label="Bookings Per Week"
              value={currentBookingsPerWeek}
              onChange={setCurrentBookingsPerWeek}
              config={SLIDER_CONFIGS.currentBookingsPerWeek}
              color={BrandColors.blue}
            />

            <PremiumSlider
              label="Estimated Missed Bookings"
              value={missedBookingsPercent}
              onChange={setMissedBookingsPercent}
              config={SLIDER_CONFIGS.missedBookingsPercent}
              color={BrandColors.cyan}
            />

            <PremiumSlider
              label="Hours on Admin Per Week"
              value={hoursOnAdmin}
              onChange={setHoursOnAdmin}
              config={SLIDER_CONFIGS.hoursOnAdmin}
              color={BrandColors.magenta}
            />
          </GlassCard>
        </Animated.View>

        {/* Results Section */}
        <Animated.View entering={FadeInUp.delay(400).duration(500)}>
          <GlassCard intensity="strong" glowColor={BrandColors.cyan} style={styles.resultsCard}>
            <ThemedText type="overline" style={{ color: BrandColors.cyan }}>
              YOUR POTENTIAL SAVINGS
            </ThemedText>

            <View style={styles.bigNumber}>
              <ThemedText type="hero" style={styles.savingsAmount}>
                €{calculations.netAnnualGain.toLocaleString()}
              </ThemedText>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                per year
              </ThemedText>
            </View>

            <View style={styles.roiBadge}>
              <LinearGradient
                colors={[`${BrandColors.cyan}30`, `${BrandColors.cyan}10`]}
                style={styles.roiBadgeGradient}
              >
                <ThemedText type="h4" style={{ color: BrandColors.cyan }}>
                  {calculations.roiPercentage}% ROI
                </ThemedText>
              </LinearGradient>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Breakdown Section */}
        <Animated.View entering={FadeInUp.delay(500).duration(500)}>
          <ThemedText type="h4" style={styles.breakdownTitle}>
            Monthly Breakdown
          </ThemedText>

          <View style={styles.breakdownGrid}>
            <BreakdownCard
              icon="calendar"
              label="Recovered Bookings"
              value={`+${calculations.missedBookingsRecovered}`}
              subvalue={`€${calculations.recoveredRevenue.toLocaleString()}/mo`}
              color={BrandColors.purple}
              delay={600}
            />
            <BreakdownCard
              icon="clock"
              label="Hours Saved"
              value={`${calculations.hoursSavedPerMonth.toFixed(0)}h`}
              subvalue={`€${calculations.timeSavingsValue.toLocaleString()}/mo`}
              color={BrandColors.blue}
              delay={700}
            />
            <BreakdownCard
              icon="globe"
              label="24/7 Booking Boost"
              value="+15%"
              subvalue={`€${calculations.onlineBookingIncrease.toLocaleString()}/mo`}
              color={BrandColors.cyan}
              delay={800}
            />
            <BreakdownCard
              icon="trending-up"
              label="Total Monthly Gain"
              value={`€${calculations.totalMonthlyBenefit.toLocaleString()}`}
              subvalue="Combined benefit"
              color={BrandColors.magenta}
              delay={900}
            />
          </View>
        </Animated.View>

        {/* CTA */}
        <Animated.View entering={FadeInUp.delay(1000).duration(500)} style={styles.cta}>
          <GradientButton
            onPress={handleGetStarted}
            icon="arrow-right"
            iconPosition="right"
            size="large"
            fullWidth
          >
            Start Saving Today
          </GradientButton>

          <ThemedText type="caption" style={[styles.disclaimer, { color: theme.textTertiary }]}>
            *Calculations based on industry averages. Actual results may vary.
          </ThemedText>
        </Animated.View>
      </ScrollView>
    </AnimatedBackground>
  );
}

// Premium Slider Component
function PremiumSlider({
  label,
  value,
  onChange,
  config,
  color,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  config: SliderConfig;
  color: string;
}) {
  const { theme, isDark } = useTheme();
  const sliderPosition = useSharedValue(
    ((value - config.min) / (config.max - config.min)) * SLIDER_WIDTH
  );

  const updateValue = useCallback((position: number) => {
    const clampedPosition = Math.max(0, Math.min(SLIDER_WIDTH, position));
    const percentage = clampedPosition / SLIDER_WIDTH;
    const rawValue = config.min + percentage * (config.max - config.min);
    const steppedValue = Math.round(rawValue / config.step) * config.step;
    const finalValue = Math.max(config.min, Math.min(config.max, steppedValue));

    if (finalValue !== value) {
      Haptics.selectionAsync();
      onChange(finalValue);
    }
  }, [config, value, onChange]);

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      sliderPosition.value = Math.max(0, Math.min(SLIDER_WIDTH, e.x));
      runOnJS(updateValue)(e.x);
    });

  const tapGesture = Gesture.Tap()
    .onEnd((e) => {
      sliderPosition.value = withSpring(Math.max(0, Math.min(SLIDER_WIDTH, e.x)));
      runOnJS(updateValue)(e.x);
    });

  const gesture = Gesture.Exclusive(panGesture, tapGesture);

  const fillStyle = useAnimatedStyle(() => ({
    width: sliderPosition.value,
  }));

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: sliderPosition.value - 12 }],
  }));

  // Update slider position when value changes externally
  React.useEffect(() => {
    const newPosition = ((value - config.min) / (config.max - config.min)) * SLIDER_WIDTH;
    sliderPosition.value = withSpring(newPosition, AnimationConfig.springResponsive);
  }, [value, config.min, config.max]);

  return (
    <View style={styles.sliderContainer}>
      <View style={styles.sliderHeader}>
        <ThemedText type="bodyMedium">{label}</ThemedText>
        <ThemedText type="h4" style={{ color }}>
          {config.formatValue(value)}
        </ThemedText>
      </View>

      <GestureHandlerRootView>
        <GestureDetector gesture={gesture}>
          <View style={styles.sliderTrackContainer}>
            <View
              style={[
                styles.sliderTrack,
                { backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" },
              ]}
            >
              <Animated.View style={[styles.sliderFill, { backgroundColor: color }, fillStyle]} />
            </View>
            <Animated.View style={[styles.sliderThumb, { backgroundColor: color }, thumbStyle]}>
              <View style={styles.sliderThumbInner} />
            </Animated.View>
          </View>
        </GestureDetector>
      </GestureHandlerRootView>

      <View style={styles.sliderLabels}>
        <ThemedText type="caption" style={{ color: theme.textTertiary }}>
          {config.formatValue(config.min)}
        </ThemedText>
        <ThemedText type="caption" style={{ color: theme.textTertiary }}>
          {config.formatValue(config.max)}
        </ThemedText>
      </View>
    </View>
  );
}

// Breakdown Card Component
function BreakdownCard({
  icon,
  label,
  value,
  subvalue,
  color,
  delay,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string;
  subvalue: string;
  color: string;
  delay: number;
}) {
  const { theme, isDark } = useTheme();

  return (
    <Animated.View
      entering={FadeInUp.delay(delay).duration(400)}
      style={styles.breakdownCard}
    >
      <GlassCard intensity="light" style={styles.breakdownCardInner}>
        <View style={[styles.breakdownIcon, { backgroundColor: `${color}20` }]}>
          <Feather name={icon} size={18} color={color} />
        </View>
        <ThemedText type="h4" style={{ color }}>
          {value}
        </ThemedText>
        <ThemedText type="caption" style={{ color: theme.textSecondary }}>
          {label}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textTertiary }}>
          {subvalue}
        </ThemedText>
      </GlassCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  header: {
    marginBottom: Spacing["2xl"],
  },
  backButton: {
    marginBottom: Spacing.lg,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  headerContent: {
    alignItems: "center",
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
    ...Shadows.blueGlow,
  },
  headerTitle: {
    textAlign: "center",
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    textAlign: "center",
  },
  slidersCard: {
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  cardTitle: {
    marginBottom: Spacing.xl,
  },
  sliderContainer: {
    marginBottom: Spacing.xl,
  },
  sliderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  sliderTrackContainer: {
    height: 44,
    justifyContent: "center",
  },
  sliderTrack: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  sliderFill: {
    height: "100%",
    borderRadius: 3,
  },
  sliderThumb: {
    position: "absolute",
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.medium,
  },
  sliderThumbInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Spacing.xs,
  },
  resultsCard: {
    padding: Spacing.xl,
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  bigNumber: {
    alignItems: "center",
    marginVertical: Spacing.lg,
  },
  savingsAmount: {
    color: BrandColors.cyan,
  },
  roiBadge: {
    overflow: "hidden",
    borderRadius: BorderRadius.full,
  },
  roiBadgeGradient: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: `${BrandColors.cyan}30`,
  },
  breakdownTitle: {
    marginBottom: Spacing.lg,
  },
  breakdownGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  breakdownCard: {
    width: (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md) / 2,
  },
  breakdownCardInner: {
    padding: Spacing.md,
    alignItems: "center",
    gap: Spacing.xs,
  },
  breakdownIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
  },
  cta: {
    marginTop: Spacing.lg,
  },
  disclaimer: {
    textAlign: "center",
    marginTop: Spacing.md,
  },
});

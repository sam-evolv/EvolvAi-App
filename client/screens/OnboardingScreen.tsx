import React, { useRef, useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  Dimensions,
  Pressable,
  FlatList,
  ViewToken,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
  runOnJS,
} from "react-native-reanimated";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ThemedText } from "@/components/ThemedText";
import { AnimatedBackground } from "@/components/AnimatedBackground";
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

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

const ONBOARDING_COMPLETE_KEY = "@evolvai_onboarding_complete";

interface OnboardingSlide {
  id: string;
  icon: keyof typeof Feather.glyphMap;
  iconColor: string;
  title: string;
  subtitle: string;
  features: string[];
}

const slides: OnboardingSlide[] = [
  {
    id: "1",
    icon: "zap",
    iconColor: BrandColors.purple,
    title: "Websites Built\nin Days, Not Months",
    subtitle: "Your custom website live in just 7 days",
    features: [
      "No templates — 100% custom design",
      "Mobile-first, blazing fast",
      "SEO optimized from day one",
    ],
  },
  {
    id: "2",
    icon: "calendar",
    iconColor: BrandColors.blue,
    title: "Bookings That\nWork for You",
    subtitle: "Integrated scheduling that runs 24/7",
    features: [
      "Online bookings while you sleep",
      "Automatic reminders",
      "Calendar sync built-in",
    ],
  },
  {
    id: "3",
    icon: "credit-card",
    iconColor: BrandColors.cyan,
    title: "Get Paid\nInstantly",
    subtitle: "Accept payments without the hassle",
    features: [
      "Stripe integration included",
      "Invoicing on autopilot",
      "No hidden transaction fees",
    ],
  },
  {
    id: "4",
    icon: "heart",
    iconColor: BrandColors.magenta,
    title: "Built for\nIrish Business",
    subtitle: "Local support, local understanding",
    features: [
      "Irish-owned & operated",
      "24/7 dedicated support",
      "GDPR compliant by default",
    ],
  },
];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useSharedValue(0);

  const handleComplete = useCallback(async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_COMPLETE_KEY, "true");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onComplete();
    } catch (error) {
      onComplete();
    }
  }, [onComplete]);

  const handleNext = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      handleComplete();
    }
  }, [currentIndex, handleComplete]);

  const handleSkip = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    handleComplete();
  }, [handleComplete]);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems[0]) {
        setCurrentIndex(viewableItems[0].index ?? 0);
      }
    },
    []
  );

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const renderSlide = useCallback(
    ({ item, index }: { item: OnboardingSlide; index: number }) => (
      <SlideItem item={item} index={index} scrollX={scrollX} />
    ),
    [scrollX]
  );

  const isLastSlide = currentIndex === slides.length - 1;

  return (
    <AnimatedBackground variant="hero">
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Skip button */}
        <Animated.View
          entering={FadeIn.delay(500).duration(400)}
          style={styles.skipContainer}
        >
          <Pressable
            onPress={handleSkip}
            style={styles.skipButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            accessibilityLabel="Skip onboarding"
            accessibilityRole="button"
          >
            <ThemedText
              type="bodyMedium"
              style={{ color: theme.textSecondary }}
            >
              Skip
            </ThemedText>
          </Pressable>
        </Animated.View>

        {/* Slides */}
        <FlatList
          ref={flatListRef}
          data={slides}
          renderItem={renderSlide}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          onScroll={(e) => {
            scrollX.value = e.nativeEvent.contentOffset.x;
          }}
          scrollEventThrottle={16}
          getItemLayout={(_, index) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * index,
            index,
          })}
        />

        {/* Bottom section */}
        <Animated.View
          entering={FadeInUp.delay(600).duration(500)}
          style={[styles.bottomSection, { paddingBottom: insets.bottom + Spacing.xl }]}
        >
          {/* Pagination dots */}
          <View style={styles.pagination}>
            {slides.map((_, index) => (
              <PaginationDot
                key={index}
                index={index}
                currentIndex={currentIndex}
                scrollX={scrollX}
              />
            ))}
          </View>

          {/* Action button */}
          <View style={styles.actionContainer}>
            <GradientButton
              onPress={handleNext}
              icon={isLastSlide ? "check" : "arrow-right"}
              iconPosition="right"
              size="large"
              fullWidth
            >
              {isLastSlide ? "Get Started" : "Continue"}
            </GradientButton>
          </View>

          {/* Privacy note */}
          <ThemedText
            type="caption"
            style={[styles.privacyNote, { color: theme.textTertiary }]}
          >
            By continuing, you agree to our Terms of Service and Privacy Policy
          </ThemedText>
        </Animated.View>
      </View>
    </AnimatedBackground>
  );
}

// Slide Item Component
function SlideItem({
  item,
  index,
  scrollX,
}: {
  item: OnboardingSlide;
  index: number;
  scrollX: Animated.SharedValue<number>;
}) {
  const { theme, isDark } = useTheme();

  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];

    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.8, 1, 0.8],
      Extrapolation.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.4, 1, 0.4],
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollX.value,
      inputRange,
      [30, 0, 30],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ scale }, { translateY }],
      opacity,
    };
  });

  return (
    <View style={styles.slide}>
      <Animated.View style={[styles.slideContent, animatedStyle]}>
        {/* Icon */}
        <View style={styles.iconWrapper}>
          <LinearGradient
            colors={[`${item.iconColor}30`, `${item.iconColor}10`]}
            style={[styles.iconGradient, { borderColor: `${item.iconColor}40` }]}
          >
            <LinearGradient
              colors={[item.iconColor, `${item.iconColor}CC`]}
              style={styles.iconInner}
            >
              <Feather name={item.icon} size={40} color="#FFFFFF" />
            </LinearGradient>
          </LinearGradient>
        </View>

        {/* Text content */}
        <View style={styles.textContent}>
          <ThemedText type="hero" style={styles.title}>
            {item.title}
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.subtitle, { color: theme.textSecondary }]}
          >
            {item.subtitle}
          </ThemedText>
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          {item.features.map((feature, featureIndex) => (
            <FeatureItem
              key={feature}
              feature={feature}
              color={item.iconColor}
              delay={featureIndex * 100}
            />
          ))}
        </View>
      </Animated.View>
    </View>
  );
}

// Feature Item Component
function FeatureItem({
  feature,
  color,
  delay,
}: {
  feature: string;
  color: string;
  delay: number;
}) {
  const { theme, isDark } = useTheme();

  return (
    <View style={styles.featureItem}>
      <View
        style={[
          styles.featureIcon,
          { backgroundColor: `${color}20` },
        ]}
      >
        <Feather name="check" size={14} color={color} />
      </View>
      <ThemedText type="bodyMedium" style={{ color: theme.text, flex: 1 }}>
        {feature}
      </ThemedText>
    </View>
  );
}

// Pagination Dot Component
function PaginationDot({
  index,
  currentIndex,
  scrollX,
}: {
  index: number;
  currentIndex: number;
  scrollX: Animated.SharedValue<number>;
}) {
  const { theme } = useTheme();
  const isActive = index === currentIndex;

  const animatedStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];

    const width = interpolate(
      scrollX.value,
      inputRange,
      [8, 24, 8],
      Extrapolation.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.3, 1, 0.3],
      Extrapolation.CLAMP
    );

    return {
      width,
      opacity,
    };
  });

  return (
    <Animated.View
      style={[
        styles.paginationDot,
        {
          backgroundColor: isActive ? BrandColors.purple : theme.textTertiary,
        },
        animatedStyle,
      ]}
    />
  );
}

// Static function to check if onboarding is complete
export async function isOnboardingComplete(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(ONBOARDING_COMPLETE_KEY);
    return value === "true";
  } catch {
    return false;
  }
}

// Static function to reset onboarding (for testing)
export async function resetOnboarding(): Promise<void> {
  try {
    await AsyncStorage.removeItem(ONBOARDING_COMPLETE_KEY);
  } catch {
    // Ignore errors
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipContainer: {
    position: "absolute",
    top: 60,
    right: Spacing.lg,
    zIndex: 10,
  },
  skipButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
  },
  slideContent: {
    alignItems: "center",
  },
  iconWrapper: {
    marginBottom: Spacing["3xl"],
  },
  iconGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  iconInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.glow,
  },
  textContent: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  title: {
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  subtitle: {
    textAlign: "center",
    maxWidth: 280,
  },
  featuresContainer: {
    width: "100%",
    maxWidth: 320,
    gap: Spacing.md,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  featureIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  bottomSection: {
    paddingHorizontal: Spacing.xl,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  paginationDot: {
    height: 8,
    borderRadius: 4,
  },
  actionContainer: {
    marginBottom: Spacing.lg,
  },
  privacyNote: {
    textAlign: "center",
    paddingHorizontal: Spacing.lg,
  },
});

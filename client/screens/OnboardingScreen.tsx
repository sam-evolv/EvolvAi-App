import React, { useEffect, useRef, useState, useCallback } from "react";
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
  withRepeat,
  withSequence,
  withDelay,
  interpolate,
  Extrapolation,
  Easing,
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

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } =
  Dimensions.get("window");
const ONBOARDING_COMPLETE_KEY = "@evolvai_onboarding_complete";

const ICON_OUTER_RING = 156;
const ICON_MIDDLE_RING = 118;
const ICON_INNER_CIRCLE = 78;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface OnboardingSlide {
  id: string;
  icon: keyof typeof Feather.glyphMap;
  iconColor: string;
  title: string;
  subtitle: string;
  features: string[];
}

// ---------------------------------------------------------------------------
// Slide data
// ---------------------------------------------------------------------------

const slides: OnboardingSlide[] = [
  {
    id: "1",
    icon: "zap",
    iconColor: BrandColors.purple,
    title: "Websites Built\nin Days, Not Months",
    subtitle: "Your custom website live in just 7 days",
    features: [
      "No templates \u2014 100% custom design",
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

// ---------------------------------------------------------------------------
// Async storage helpers (exported)
// ---------------------------------------------------------------------------

export async function isOnboardingComplete(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(ONBOARDING_COMPLETE_KEY);
    return value === "true";
  } catch {
    return false;
  }
}

export async function resetOnboarding(): Promise<void> {
  try {
    await AsyncStorage.removeItem(ONBOARDING_COMPLETE_KEY);
  } catch {
    // Silently ignore
  }
}

// ---------------------------------------------------------------------------
// Animated Pressable wrapper
// ---------------------------------------------------------------------------

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// ===========================================================================
// ConcentricIcon -- the hero icon presentation with rotating rings
// ===========================================================================

function ConcentricIcon({
  icon,
  color,
}: {
  icon: keyof typeof Feather.glyphMap;
  color: string;
}) {
  const outerRotation = useSharedValue(0);
  const outerScale = useSharedValue(1);
  const middleRotation = useSharedValue(0);
  const innerPulse = useSharedValue(1);

  useEffect(() => {
    // Outer ring: slow continuous clockwise rotation
    outerRotation.value = withRepeat(
      withTiming(360, { duration: 18000, easing: Easing.linear }),
      -1,
      false
    );

    // Outer ring: gentle breathing scale pulse
    outerScale.value = withRepeat(
      withSequence(
        withTiming(1.06, {
          duration: 3000,
          easing: Easing.inOut(Easing.ease),
        }),
        withTiming(1.0, {
          duration: 3000,
          easing: Easing.inOut(Easing.ease),
        })
      ),
      -1,
      false
    );

    // Middle ring: slow counter-rotation for depth
    middleRotation.value = withRepeat(
      withTiming(-360, { duration: 24000, easing: Easing.linear }),
      -1,
      false
    );

    // Inner icon circle: subtle breathing
    innerPulse.value = withRepeat(
      withSequence(
        withTiming(1.05, {
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
        }),
        withTiming(0.97, {
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
        })
      ),
      -1,
      false
    );
  }, [outerRotation, outerScale, middleRotation, innerPulse]);

  const outerRingAnimStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${outerRotation.value}deg` },
      { scale: outerScale.value },
    ],
  }));

  const middleRingAnimStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${middleRotation.value}deg` }],
  }));

  const innerCircleAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: innerPulse.value }],
  }));

  return (
    <View style={iconStyles.container}>
      {/* Ambient soft glow behind everything */}
      <View
        style={[
          iconStyles.ambientGlow,
          { backgroundColor: color, shadowColor: color },
        ]}
      />

      {/* Outer rotating ring with dashed border */}
      <Animated.View style={[iconStyles.outerRing, outerRingAnimStyle]}>
        <LinearGradient
          colors={[`${color}18`, `${color}06`, `${color}18`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[iconStyles.outerRingFill, { borderColor: `${color}30` }]}
        />
      </Animated.View>

      {/* Middle counter-rotating ring */}
      <Animated.View style={[iconStyles.middleRing, middleRingAnimStyle]}>
        <LinearGradient
          colors={[`${color}28`, `${color}10`, `${color}28`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[iconStyles.middleRingFill, { borderColor: `${color}40` }]}
        />
      </Animated.View>

      {/* Inner solid gradient circle with icon */}
      <Animated.View style={[iconStyles.innerWrapper, innerCircleAnimStyle]}>
        <LinearGradient
          colors={[color, `${color}CC`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={iconStyles.innerCircle}
        >
          <Feather name={icon} size={36} color="#FFFFFF" />
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const iconStyles = StyleSheet.create({
  container: {
    width: ICON_OUTER_RING,
    height: ICON_OUTER_RING,
    alignItems: "center",
    justifyContent: "center",
  },
  ambientGlow: {
    position: "absolute",
    width: ICON_OUTER_RING * 0.55,
    height: ICON_OUTER_RING * 0.55,
    borderRadius: ICON_OUTER_RING * 0.275,
    opacity: 0.12,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 52,
    elevation: 0,
    zIndex: -1,
  },
  outerRing: {
    position: "absolute",
    width: ICON_OUTER_RING,
    height: ICON_OUTER_RING,
    alignItems: "center",
    justifyContent: "center",
  },
  outerRingFill: {
    width: ICON_OUTER_RING,
    height: ICON_OUTER_RING,
    borderRadius: ICON_OUTER_RING / 2,
    borderWidth: 1.5,
    borderStyle: "dashed",
  },
  middleRing: {
    position: "absolute",
    width: ICON_MIDDLE_RING,
    height: ICON_MIDDLE_RING,
    alignItems: "center",
    justifyContent: "center",
  },
  middleRingFill: {
    width: ICON_MIDDLE_RING,
    height: ICON_MIDDLE_RING,
    borderRadius: ICON_MIDDLE_RING / 2,
    borderWidth: 1,
  },
  innerWrapper: {
    width: ICON_INNER_CIRCLE,
    height: ICON_INNER_CIRCLE,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.glow,
  },
  innerCircle: {
    width: ICON_INNER_CIRCLE,
    height: ICON_INNER_CIRCLE,
    borderRadius: ICON_INNER_CIRCLE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
});

// ===========================================================================
// SlideItem -- a single slide with parallax transitions
// ===========================================================================

function SlideItem({
  item,
  index,
  scrollX,
  currentIndex,
}: {
  item: OnboardingSlide;
  index: number;
  scrollX: Animated.SharedValue<number>;
  currentIndex: number;
}) {
  const { theme } = useTheme();
  const isActive = currentIndex === index;

  // Overall content: scale + opacity + vertical shift
  const contentAnimStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];

    return {
      transform: [
        {
          scale: interpolate(
            scrollX.value,
            inputRange,
            [0.82, 1, 0.82],
            Extrapolation.CLAMP
          ),
        },
        {
          translateY: interpolate(
            scrollX.value,
            inputRange,
            [40, 0, 40],
            Extrapolation.CLAMP
          ),
        },
      ],
      opacity: interpolate(
        scrollX.value,
        inputRange,
        [0, 1, 0],
        Extrapolation.CLAMP
      ),
    };
  });

  // Icon: slower horizontal parallax for depth
  const iconParallaxStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];
    return {
      transform: [
        {
          translateX: interpolate(
            scrollX.value,
            inputRange,
            [-SCREEN_WIDTH * 0.12, 0, SCREEN_WIDTH * 0.12],
            Extrapolation.CLAMP
          ),
        },
        {
          scale: interpolate(
            scrollX.value,
            inputRange,
            [0.72, 1, 0.72],
            Extrapolation.CLAMP
          ),
        },
      ],
    };
  });

  // Title: faster horizontal parallax for depth separation
  const titleParallaxStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];
    return {
      transform: [
        {
          translateX: interpolate(
            scrollX.value,
            inputRange,
            [-SCREEN_WIDTH * 0.28, 0, SCREEN_WIDTH * 0.28],
            Extrapolation.CLAMP
          ),
        },
      ],
    };
  });

  return (
    <View style={styles.slide}>
      <Animated.View style={[styles.slideContent, contentAnimStyle]}>
        {/* Concentric ring icon with parallax */}
        <Animated.View style={[styles.iconSection, iconParallaxStyle]}>
          <ConcentricIcon icon={item.icon} color={item.iconColor} />
        </Animated.View>

        {/* Title and subtitle with separate parallax layer */}
        <Animated.View style={[styles.textContent, titleParallaxStyle]}>
          <ThemedText type="hero" style={styles.title}>
            {item.title}
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.subtitle, { color: theme.textSecondary }]}
          >
            {item.subtitle}
          </ThemedText>
        </Animated.View>

        {/* Staggered feature items */}
        <View style={styles.featuresContainer}>
          {item.features.map((feature, featureIndex) => (
            <StaggeredFeatureItem
              key={feature}
              feature={feature}
              color={item.iconColor}
              featureIndex={featureIndex}
              slideIndex={index}
              scrollX={scrollX}
            />
          ))}
        </View>
      </Animated.View>
    </View>
  );
}

// ===========================================================================
// StaggeredFeatureItem -- each feature slides in with a stagger
// ===========================================================================

function StaggeredFeatureItem({
  feature,
  color,
  featureIndex,
  slideIndex,
  scrollX,
}: {
  feature: string;
  color: string;
  featureIndex: number;
  slideIndex: number;
  scrollX: Animated.SharedValue<number>;
}) {
  const { theme } = useTheme();

  const staggeredStyle = useAnimatedStyle(() => {
    const slideCenter = slideIndex * SCREEN_WIDTH;
    const inputRange = [
      slideCenter - SCREEN_WIDTH * 0.5,
      slideCenter,
      slideCenter + SCREEN_WIDTH * 0.5,
    ];

    const progress = interpolate(
      scrollX.value,
      inputRange,
      [-1, 0, 1],
      Extrapolation.CLAMP
    );

    // Each subsequent item is delayed slightly more
    const staggerOffset = featureIndex * 0.08;
    const itemDistance = interpolate(
      Math.abs(progress),
      [0, 0.12 + staggerOffset, 0.5 + staggerOffset],
      [0, 0, 1],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        {
          translateX: interpolate(itemDistance, [0, 1], [0, 60]),
        },
      ],
      opacity: interpolate(itemDistance, [0, 1], [1, 0]),
    };
  });

  return (
    <Animated.View style={[styles.featureItem, staggeredStyle]}>
      <View style={[styles.featureIcon, { backgroundColor: `${color}18` }]}>
        <Feather name="check" size={14} color={color} />
      </View>
      <ThemedText type="bodyMedium" style={{ color: theme.text, flex: 1 }}>
        {feature}
      </ThemedText>
    </Animated.View>
  );
}

// ===========================================================================
// PaginationDot -- bouncy spring width animation
// ===========================================================================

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

    const rawWidth = interpolate(
      scrollX.value,
      inputRange,
      [8, 32, 8],
      Extrapolation.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.25, 1, 0.25],
      Extrapolation.CLAMP
    );

    const scaleY = interpolate(
      scrollX.value,
      inputRange,
      [0.85, 1, 0.85],
      Extrapolation.CLAMP
    );

    return {
      width: withSpring(rawWidth, AnimationConfig.springBouncy),
      opacity,
      transform: [{ scaleY }],
    };
  });

  const dotColorStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * SCREEN_WIDTH,
      index * SCREEN_WIDTH,
      (index + 1) * SCREEN_WIDTH,
    ];

    const colorProgress = interpolate(
      scrollX.value,
      inputRange,
      [0, 1, 0],
      Extrapolation.CLAMP
    );

    return {
      backgroundColor:
        colorProgress > 0.5 ? BrandColors.purple : theme.textTertiary,
    };
  });

  return (
    <Animated.View
      style={[styles.paginationDot, animatedStyle, dotColorStyle]}
    />
  );
}

// ===========================================================================
// Main OnboardingScreen component
// ===========================================================================

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({
  onComplete,
}: OnboardingScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useSharedValue(0);
  const skipOpacity = useSharedValue(1);

  // ---- Handlers -----------------------------------------------------------

  const handleComplete = useCallback(async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_COMPLETE_KEY, "true");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onComplete();
    } catch {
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

  // Fade skip button out on the last slide
  useEffect(() => {
    const target = currentIndex >= slides.length - 1 ? 0 : 1;
    skipOpacity.value = withTiming(target, { duration: 280 });
  }, [currentIndex, skipOpacity]);

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setCurrentIndex(viewableItems[0].index);
      }
    },
    []
  );

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const renderSlide = useCallback(
    ({ item, index }: { item: OnboardingSlide; index: number }) => (
      <SlideItem
        item={item}
        index={index}
        scrollX={scrollX}
        currentIndex={currentIndex}
      />
    ),
    [scrollX, currentIndex]
  );

  // ---- Animated styles ----------------------------------------------------

  const skipAnimatedStyle = useAnimatedStyle(() => ({
    opacity: skipOpacity.value,
  }));

  const isLastSlide = currentIndex === slides.length - 1;

  // ---- Render -------------------------------------------------------------

  return (
    <AnimatedBackground variant="hero">
      <View style={[styles.container, { paddingTop: insets.top }]}>
        {/* Skip button -- fades subtly on last slide */}
        <Animated.View
          entering={FadeIn.delay(800).duration(500)}
          style={[styles.skipContainer, skipAnimatedStyle]}
        >
          <AnimatedPressable
            onPress={handleSkip}
            style={styles.skipButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            accessibilityLabel="Skip onboarding"
            accessibilityRole="button"
            disabled={isLastSlide}
          >
            <ThemedText
              type="bodyMedium"
              style={{ color: theme.textSecondary, letterSpacing: 0.2 }}
            >
              Skip
            </ThemedText>
          </AnimatedPressable>
        </Animated.View>

        {/* Horizontal paged carousel */}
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
          getItemLayout={(_, idx) => ({
            length: SCREEN_WIDTH,
            offset: SCREEN_WIDTH * idx,
            index: idx,
          })}
        />

        {/* Bottom: pagination, CTA, privacy */}
        <Animated.View
          entering={FadeInUp.delay(700).duration(600).springify().damping(18)}
          style={[
            styles.bottomSection,
            { paddingBottom: insets.bottom + Spacing.xl },
          ]}
        >
          {/* Pagination dots */}
          <View style={styles.pagination}>
            {slides.map((_, idx) => (
              <PaginationDot
                key={idx}
                index={idx}
                currentIndex={currentIndex}
                scrollX={scrollX}
              />
            ))}
          </View>

          {/* Gradient CTA -- text changes on last slide */}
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
          <Animated.View entering={FadeIn.delay(1200).duration(600)}>
            <ThemedText
              type="caption"
              style={[styles.privacyNote, { color: theme.textTertiary }]}
            >
              By continuing, you agree to our Terms of Service and Privacy
              Policy
            </ThemedText>
          </Animated.View>
        </Animated.View>
      </View>
    </AnimatedBackground>
  );
}

// ===========================================================================
// StyleSheet
// ===========================================================================

const styles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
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

  // Skip
  skipContainer: {
    position: "absolute",
    top: 60,
    right: Spacing.lg,
    zIndex: 10,
  },
  skipButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
  },

  // Icon section
  iconSection: {
    marginBottom: Spacing["3xl"],
    alignItems: "center",
    justifyContent: "center",
  },

  // Text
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
    lineHeight: 24,
  },

  // Features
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
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  // Bottom section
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

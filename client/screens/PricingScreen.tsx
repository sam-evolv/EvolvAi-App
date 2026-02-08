import React, { useState, useEffect, useCallback, useMemo } from "react";
import { View, StyleSheet, Alert, Pressable, Switch, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@tanstack/react-query";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  withDelay,
  withSequence,
  interpolate,
  interpolateColor,
  Extrapolation,
  Easing,
  useDerivedValue,
  runOnJS,
  FadeIn,
  FadeInDown,
  FadeInUp,
  SlideInRight,
  Layout,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { TextInput } from "@/components/TextInput";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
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
import { apiRequest } from "@/lib/query-client";
import { businessTypes, pageOptions, pricingPackages } from "@/constants/portfolio";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface PricingFormData {
  name: string;
  email: string;
  phone: string;
  businessType: string;
  pagesNeeded: string;
  needsBooking: boolean;
  addOns: {
    logoDesign: boolean;
    customEmail: boolean;
    advancedSeo: boolean;
  };
  notes: string;
}

// ---------------------------------------------------------------------------
// Animated Estimate Display
// ---------------------------------------------------------------------------

function AnimatedEstimateNumber({ value }: { value: number }) {
  const animatedValue = useSharedValue(value);
  const displayValue = useSharedValue(value);
  const pulse = useSharedValue(1);

  useEffect(() => {
    // Trigger a subtle pulse when the value changes
    pulse.value = withSequence(
      withSpring(1.08, { damping: 8, mass: 0.4, stiffness: 200 }),
      withSpring(1, AnimationConfig.springBouncy)
    );
    animatedValue.value = withSpring(value, {
      damping: 18,
      mass: 0.6,
      stiffness: 120,
    });
  }, [value]);

  // Derive the integer display from the animated value
  useDerivedValue(() => {
    displayValue.value = Math.round(animatedValue.value);
  });

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  // We use a text-based approach: show the target value and animate the
  // container so the spring "pulse" conveys the change.
  return (
    <Animated.View style={pulseStyle}>
      <ThemedText
        type="h1"
        style={{
          color: BrandColors.purple,
          fontSize: 36,
          fontWeight: "800",
          letterSpacing: -1,
        }}
      >
        &euro;{value.toLocaleString()}
      </ThemedText>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Staggered Section Wrapper
// ---------------------------------------------------------------------------

function StaggeredSection({
  children,
  index,
  style,
}: {
  children: React.ReactNode;
  index: number;
  style?: any;
}) {
  return (
    <Animated.View
      entering={FadeInDown.delay(index * AnimationConfig.staggerNormal + 200)
        .duration(AnimationConfig.durationSlow)
        .springify()
        .damping(18)
        .stiffness(100)}
      layout={Layout.springify()}
      style={style}
    >
      {children}
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Gradient Chip (for sector / business type selection)
// ---------------------------------------------------------------------------

function GradientChip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);
  const selectionProgress = useSharedValue(selected ? 1 : 0);

  useEffect(() => {
    selectionProgress.value = withSpring(selected ? 1 : 0, AnimationConfig.springSnappy);
  }, [selected]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.93, AnimationConfig.springResponsive);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  return (
    <Animated.View style={containerStyle}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
      >
        {selected ? (
          <LinearGradient
            colors={Gradients.purpleBlue as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.chip}
          >
            <ThemedText type="small" style={{ color: "#FFFFFF", fontWeight: "600" }}>
              {label}
            </ThemedText>
          </LinearGradient>
        ) : (
          <View
            style={[
              styles.chip,
              {
                backgroundColor: theme.backgroundDefault,
                borderWidth: 1,
                borderColor: theme.border,
              },
            ]}
          >
            <ThemedText type="small" style={{ color: theme.text }}>
              {label}
            </ThemedText>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Premium Page Pill Selector
// ---------------------------------------------------------------------------

function PagePill({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.93, AnimationConfig.springResponsive);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  return (
    <Animated.View style={[{ flex: 1 }, containerStyle]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
      >
        {selected ? (
          <LinearGradient
            colors={Gradients.primaryButton as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.pagePill}
          >
            <ThemedText
              type="small"
              style={{ color: "#FFFFFF", fontWeight: "600", textAlign: "center" }}
            >
              {label}
            </ThemedText>
          </LinearGradient>
        ) : (
          <View
            style={[
              styles.pagePill,
              {
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(0,0,0,0.03)",
                borderWidth: 1,
                borderColor: theme.border,
              },
            ]}
          >
            <ThemedText
              type="small"
              style={{ color: theme.textSecondary, textAlign: "center" }}
            >
              {label}
            </ThemedText>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Add-on Card with Animated Check
// ---------------------------------------------------------------------------

function AddOnCard({
  label,
  price,
  description,
  icon,
  checked,
  onToggle,
}: {
  label: string;
  price: string;
  description: string;
  icon: keyof typeof Feather.glyphMap;
  checked: boolean;
  onToggle: () => void;
}) {
  const { theme, isDark } = useTheme();
  const checkScale = useSharedValue(checked ? 1 : 0);
  const cardScale = useSharedValue(1);
  const borderProgress = useSharedValue(checked ? 1 : 0);

  useEffect(() => {
    checkScale.value = withSpring(checked ? 1 : 0, AnimationConfig.springBouncy);
    borderProgress.value = withSpring(checked ? 1 : 0, AnimationConfig.springSnappy);
  }, [checked]);

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
    opacity: checkScale.value,
  }));

  const uncheckedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(checkScale.value, [0, 1], [1, 0]) }],
    opacity: interpolate(checkScale.value, [0, 1], [1, 0]),
  }));

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
    borderColor: interpolateColor(
      borderProgress.value,
      [0, 1],
      [isDark ? "rgba(255,255,255,0.06)" : "#E2E8F0", BrandColors.purple]
    ),
  }));

  const handlePressIn = () => {
    cardScale.value = withSpring(0.97, AnimationConfig.springResponsive);
  };

  const handlePressOut = () => {
    cardScale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  return (
    <Animated.View style={cardAnimatedStyle}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onToggle}
        style={[
          styles.addOnCard,
          {
            backgroundColor: isDark
              ? "rgba(20, 20, 24, 0.6)"
              : "rgba(255, 255, 255, 0.8)",
            borderWidth: 1.5,
            borderColor: "transparent", // handled by animated style
          },
        ]}
      >
        <View style={styles.addOnLeft}>
          <View
            style={[
              styles.addOnIconWrap,
              {
                backgroundColor: checked
                  ? `${BrandColors.purple}18`
                  : isDark
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(0,0,0,0.03)",
              },
            ]}
          >
            <Feather
              name={icon}
              size={18}
              color={checked ? BrandColors.purple : theme.textSecondary}
            />
          </View>
          <View style={styles.addOnTextWrap}>
            <ThemedText type="bodyMedium">{label}</ThemedText>
            <ThemedText
              type="caption"
              style={{ color: theme.textSecondary, marginTop: 2 }}
            >
              {description}
            </ThemedText>
          </View>
        </View>
        <View style={styles.addOnRight}>
          <ThemedText
            type="small"
            style={{
              color: BrandColors.purple,
              fontWeight: "700",
              marginRight: Spacing.md,
            }}
          >
            {price}
          </ThemedText>
          <View style={styles.checkContainer}>
            <Animated.View style={[styles.checkCircle, uncheckedStyle]}>
              <View
                style={[
                  styles.checkInner,
                  {
                    borderColor: theme.textTertiary,
                    borderWidth: 1.5,
                    backgroundColor: "transparent",
                  },
                ]}
              />
            </Animated.View>
            <Animated.View style={[styles.checkCircle, styles.checkAbsolute, checkStyle]}>
              <LinearGradient
                colors={Gradients.purpleBlue as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.checkInner}
              >
                <Feather name="check" size={12} color="#FFFFFF" />
              </LinearGradient>
            </Animated.View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Main Screen
// ---------------------------------------------------------------------------

export default function PricingScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation();

  // ---- Form State ----
  const [formData, setFormData] = useState<PricingFormData>({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    pagesNeeded: "3-5",
    needsBooking: false,
    addOns: {
      logoDesign: false,
      customEmail: false,
      advancedSeo: false,
    },
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<{ name: string; email: string }>>({});

  // ---- Estimate Calculation ----
  const calculateEstimate = useCallback(() => {
    let base = formData.needsBooking ? 2400 : 1200;

    const pageOption = pageOptions.find((p) => p.value === formData.pagesNeeded);
    const pageCount = pageOption?.count || 5;
    if (pageCount > 5) {
      base += (pageCount - 5) * 150;
    }

    if (formData.addOns.logoDesign) base += 300;
    if (formData.addOns.customEmail) base += 15;
    if (formData.addOns.advancedSeo) base += 400;

    return {
      min: base,
      max: Math.round(base * 1.2),
    };
  }, [formData.needsBooking, formData.pagesNeeded, formData.addOns]);

  const estimate = calculateEstimate();

  // ---- Glow pulse on the estimate card ----
  const glowOpacity = useSharedValue(0.4);
  useEffect(() => {
    glowOpacity.value = withSequence(
      withTiming(0.9, { duration: 250, easing: Easing.out(Easing.ease) }),
      withTiming(0.4, { duration: 600, easing: Easing.inOut(Easing.ease) })
    );
  }, [estimate.min]);

  const estimateGlowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  // ---- Mutation ----
  const mutation = useMutation({
    mutationFn: async (
      data: PricingFormData & { estimateMin: number; estimateMax: number }
    ) => {
      const response = await apiRequest("POST", "/api/pricing-inquiries", data);
      return response.json();
    },
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        "Estimate Sent!",
        "We'll be in touch within 24 hours with a detailed quote.",
        [{ text: "OK", onPress: () => navigation.goBack() }]
      );
    },
    onError: (error: Error) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        "Error",
        error.message || "Failed to send request. Please try again."
      );
    },
  });

  // ---- Validation ----
  const validateForm = (): boolean => {
    const newErrors: Partial<{ name: string; email: string }> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (validateForm()) {
      mutation.mutate({
        ...formData,
        estimateMin: estimate.min,
        estimateMax: estimate.max,
      });
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  };

  const isFormValid = formData.name.trim() && formData.email.trim();

  // ---- Add-on definitions ----
  const addOns = useMemo(
    () => [
      {
        key: "logoDesign" as const,
        label: "Logo Design",
        price: "\u20AC300",
        description: "Professional brand identity",
        icon: "pen-tool" as keyof typeof Feather.glyphMap,
      },
      {
        key: "customEmail" as const,
        label: "Custom Email Inbox",
        price: "\u20AC15/mo",
        description: "you@yourbrand.com",
        icon: "mail" as keyof typeof Feather.glyphMap,
      },
      {
        key: "advancedSeo" as const,
        label: "Advanced SEO",
        price: "\u20AC400",
        description: "Rank higher on Google",
        icon: "trending-up" as keyof typeof Feather.glyphMap,
      },
    ],
    []
  );

  // ---- Render ----
  return (
    <AnimatedBackground variant="subtle">
      <KeyboardAwareScrollViewCompat
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing["4xl"],
          paddingHorizontal: Spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* ---- Header ---- */}
        <StaggeredSection index={0} style={styles.header}>
          <ThemedText type="overline" style={{ color: BrandColors.purpleLight, marginBottom: Spacing.sm }}>
            TRANSPARENT PRICING
          </ThemedText>
          <ThemedText type="h2" style={styles.title}>
            Get Your Estimate
          </ThemedText>
          <ThemedText
            type="body"
            style={{ color: theme.textSecondary, marginTop: Spacing.xs }}
          >
            No hidden fees. Adjust the options below and see your price update
            in real time.
          </ThemedText>
        </StaggeredSection>

        {/* ---- Floating Estimate Card ---- */}
        <StaggeredSection index={1} style={styles.estimateSection}>
          <View style={[styles.estimateOuter, Shadows.glowIntense]}>
            {/* Gradient border achieved via outer gradient + inner content */}
            <LinearGradient
              colors={[
                BrandColors.purple,
                BrandColors.blue,
                BrandColors.cyan,
                BrandColors.purple,
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.estimateGradientBorder}
            >
              <View
                style={[
                  styles.estimateInner,
                  {
                    backgroundColor: isDark
                      ? BrandColors.graphite
                      : "#FFFFFF",
                  },
                ]}
              >
                {/* Glow overlay behind the number */}
                <Animated.View style={[styles.estimateGlow, estimateGlowStyle]}>
                  <LinearGradient
                    colors={
                      isDark
                        ? ["rgba(124, 58, 237, 0.12)", "transparent"]
                        : ["rgba(124, 58, 237, 0.06)", "transparent"]
                    }
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                  />
                </Animated.View>

                <ThemedText
                  type="overline"
                  style={{
                    color: theme.textSecondary,
                    marginBottom: Spacing.sm,
                  }}
                >
                  YOUR ESTIMATE
                </ThemedText>

                <View style={styles.estimateRow}>
                  <AnimatedEstimateNumber value={estimate.min} />
                  <ThemedText
                    type="h3"
                    style={{
                      color: theme.textTertiary,
                      marginHorizontal: Spacing.sm,
                    }}
                  >
                    &ndash;
                  </ThemedText>
                  <AnimatedEstimateNumber value={estimate.max} />
                </View>

                <View style={styles.estimateBadge}>
                  <LinearGradient
                    colors={
                      isDark
                        ? ["rgba(124,58,237,0.15)", "rgba(59,130,246,0.10)"]
                        : ["rgba(124,58,237,0.08)", "rgba(59,130,246,0.05)"]
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.estimateBadgeGradient}
                  >
                    <Feather
                      name="zap"
                      size={12}
                      color={BrandColors.purpleLight}
                      style={{ marginRight: 4 }}
                    />
                    <ThemedText
                      type="caption"
                      style={{ color: BrandColors.purpleLight }}
                    >
                      Updates as you choose options
                    </ThemedText>
                  </LinearGradient>
                </View>
              </View>
            </LinearGradient>
          </View>
        </StaggeredSection>

        {/* ---- Contact Info Section ---- */}
        <StaggeredSection index={2}>
          <GlassCard
            intensity="light"
            style={styles.sectionCard}
            enableHover={false}
          >
            <View style={styles.sectionContent}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionIconWrap}>
                  <Feather name="user" size={16} color={BrandColors.purple} />
                </View>
                <ThemedText type="h4">Contact Info</ThemedText>
              </View>

              <TextInput
                label="Your Name *"
                placeholder="John Smith"
                value={formData.name}
                onChangeText={(value) =>
                  setFormData((p) => ({ ...p, name: value }))
                }
                error={errors.name}
                autoCapitalize="words"
              />
              <TextInput
                label="Email *"
                placeholder="john@example.com"
                value={formData.email}
                onChangeText={(value) =>
                  setFormData((p) => ({ ...p, email: value }))
                }
                error={errors.email}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TextInput
                label="Phone (Optional)"
                placeholder="+353 877403090"
                value={formData.phone}
                onChangeText={(value) =>
                  setFormData((p) => ({ ...p, phone: value }))
                }
                keyboardType="phone-pad"
              />
            </View>
          </GlassCard>
        </StaggeredSection>

        {/* ---- Business Type Section ---- */}
        <StaggeredSection index={3}>
          <GlassCard
            intensity="light"
            style={styles.sectionCard}
            enableHover={false}
          >
            <View style={styles.sectionContent}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionIconWrap}>
                  <Feather name="briefcase" size={16} color={BrandColors.blue} />
                </View>
                <ThemedText type="h4">Business Type</ThemedText>
              </View>

              <ThemedText
                type="small"
                style={{ color: theme.textSecondary, marginBottom: Spacing.md }}
              >
                Select the sector closest to your business
              </ThemedText>

              <View style={styles.chipGrid}>
                {businessTypes.map((type) => (
                  <GradientChip
                    key={type}
                    label={type}
                    selected={formData.businessType === type}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setFormData((p) => ({ ...p, businessType: type }));
                    }}
                  />
                ))}
              </View>
            </View>
          </GlassCard>
        </StaggeredSection>

        {/* ---- Pages Needed Section ---- */}
        <StaggeredSection index={4}>
          <GlassCard
            intensity="light"
            style={styles.sectionCard}
            enableHover={false}
          >
            <View style={styles.sectionContent}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionIconWrap}>
                  <Feather name="layers" size={16} color={BrandColors.cyan} />
                </View>
                <ThemedText type="h4">Pages Needed</ThemedText>
              </View>

              <View style={styles.pillRow}>
                {pageOptions.map((option) => (
                  <PagePill
                    key={option.value}
                    label={option.label}
                    selected={formData.pagesNeeded === option.value}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setFormData((p) => ({
                        ...p,
                        pagesNeeded: option.value,
                      }));
                    }}
                  />
                ))}
              </View>
            </View>
          </GlassCard>
        </StaggeredSection>

        {/* ---- Booking System Toggle ---- */}
        <StaggeredSection index={5}>
          <GlassCard
            intensity="light"
            glowColor={formData.needsBooking ? BrandColors.purple : undefined}
            style={styles.sectionCard}
            enableHover={false}
          >
            <View style={styles.sectionContent}>
              <View style={styles.bookingRow}>
                <View style={styles.bookingLeft}>
                  <View style={styles.sectionHeader}>
                    <View
                      style={[
                        styles.sectionIconWrap,
                        formData.needsBooking && {
                          backgroundColor: `${BrandColors.purple}18`,
                        },
                      ]}
                    >
                      <Feather
                        name="calendar"
                        size={16}
                        color={
                          formData.needsBooking
                            ? BrandColors.purple
                            : theme.textSecondary
                        }
                      />
                    </View>
                    <ThemedText type="h4">Booking System</ThemedText>
                  </View>
                  <ThemedText
                    type="small"
                    style={{
                      color: theme.textSecondary,
                      marginTop: Spacing.xs,
                      marginLeft: Spacing["3xl"] + Spacing.xs,
                    }}
                  >
                    Real-time bookings, payments & confirmations
                  </ThemedText>
                  <View
                    style={[
                      styles.bookingPriceBadge,
                      {
                        backgroundColor: formData.needsBooking
                          ? `${BrandColors.purple}14`
                          : isDark
                            ? "rgba(255,255,255,0.04)"
                            : "rgba(0,0,0,0.03)",
                      },
                    ]}
                  >
                    <ThemedText
                      type="caption"
                      style={{
                        color: formData.needsBooking
                          ? BrandColors.purple
                          : theme.textSecondary,
                        fontWeight: "700",
                      }}
                    >
                      +&euro;1,200
                    </ThemedText>
                  </View>
                </View>
                <Switch
                  value={formData.needsBooking}
                  onValueChange={(value) => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setFormData((p) => ({ ...p, needsBooking: value }));
                  }}
                  trackColor={{
                    false: isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0",
                    true: BrandColors.purple,
                  }}
                  thumbColor="#FFFFFF"
                  ios_backgroundColor={
                    isDark ? "rgba(255,255,255,0.1)" : "#E2E8F0"
                  }
                />
              </View>
            </View>
          </GlassCard>
        </StaggeredSection>

        {/* ---- Add-ons Section ---- */}
        <StaggeredSection index={6}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconWrap}>
              <Feather name="plus-circle" size={16} color={BrandColors.magenta} />
            </View>
            <ThemedText type="h4">Add-ons</ThemedText>
          </View>
          <ThemedText
            type="small"
            style={{
              color: theme.textSecondary,
              marginBottom: Spacing.lg,
              marginLeft: Spacing["3xl"] + Spacing.xs,
            }}
          >
            Enhance your project with these extras
          </ThemedText>

          {addOns.map((addon) => (
            <AddOnCard
              key={addon.key}
              label={addon.label}
              price={addon.price}
              description={addon.description}
              icon={addon.icon}
              checked={formData.addOns[addon.key]}
              onToggle={() => {
                Haptics.selectionAsync();
                setFormData((p) => ({
                  ...p,
                  addOns: {
                    ...p.addOns,
                    [addon.key]: !p.addOns[addon.key],
                  },
                }));
              }}
            />
          ))}
        </StaggeredSection>

        {/* ---- Notes Section ---- */}
        <StaggeredSection index={7}>
          <GlassCard
            intensity="light"
            style={styles.sectionCard}
            enableHover={false}
          >
            <View style={styles.sectionContent}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionIconWrap}>
                  <Feather name="message-circle" size={16} color={BrandColors.gold} />
                </View>
                <ThemedText type="h4">Additional Notes</ThemedText>
              </View>
              <TextInput
                placeholder="Any specific requirements or features you'd like..."
                value={formData.notes}
                onChangeText={(value) =>
                  setFormData((p) => ({ ...p, notes: value }))
                }
                multiline
              />
            </View>
          </GlassCard>
        </StaggeredSection>

        {/* ---- Submit ---- */}
        <StaggeredSection index={8} style={styles.submitSection}>
          <GradientButton
            onPress={handleSubmit}
            disabled={!isFormValid || mutation.isPending}
            loading={mutation.isPending}
            size="large"
            icon="send"
            fullWidth
          >
            {mutation.isPending ? "Sending..." : "Get My Quote"}
          </GradientButton>

          <ThemedText
            type="caption"
            style={{
              color: theme.textTertiary,
              textAlign: "center",
              marginTop: Spacing.md,
            }}
          >
            You&apos;ll receive a detailed proposal within 24 hours
          </ThemedText>
        </StaggeredSection>
      </KeyboardAwareScrollViewCompat>
    </AnimatedBackground>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },

  // Header
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.xs,
  },

  // Estimate Card
  estimateSection: {
    marginBottom: Spacing["2xl"],
  },
  estimateOuter: {
    borderRadius: BorderRadius.xl + 2,
  },
  estimateGradientBorder: {
    borderRadius: BorderRadius.xl + 2,
    padding: 2, // This creates the gradient border effect
  },
  estimateInner: {
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing["2xl"],
    paddingHorizontal: Spacing.xl,
    alignItems: "center",
    overflow: "hidden",
  },
  estimateGlow: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BorderRadius.xl,
  },
  estimateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  estimateBadge: {
    marginTop: Spacing.xs,
  },
  estimateBadgeGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
  },

  // Section Cards
  sectionCard: {
    marginBottom: Spacing.lg,
  },
  sectionContent: {
    padding: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  sectionIconWrap: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.xs,
    backgroundColor: "rgba(124, 58, 237, 0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },

  // Chips (Business Type)
  chip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.full,
  },
  chipGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },

  // Page Pill
  pagePill: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  pillRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },

  // Booking Toggle
  bookingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bookingLeft: {
    flex: 1,
    marginRight: Spacing.md,
  },
  bookingPriceBadge: {
    alignSelf: "flex-start",
    marginLeft: Spacing["3xl"] + Spacing.xs,
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },

  // Add-on Cards
  addOnCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
  },
  addOnLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  addOnIconWrap: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  addOnTextWrap: {
    flex: 1,
  },
  addOnRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkContainer: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircle: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  checkAbsolute: {
    position: "absolute",
  },
  checkInner: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  // Submit
  submitSection: {
    marginTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
});

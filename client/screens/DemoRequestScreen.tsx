import React, { useState, useCallback, useEffect, useMemo } from "react";
import {
  View,
  StyleSheet,
  Alert,
  Pressable,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { useMutation } from "@tanstack/react-query";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
  SlideInRight,
  SlideInLeft,
  SlideOutLeft,
  SlideOutRight,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withTiming,
  withRepeat,
  withDelay,
  interpolate,
  Easing,
  runOnJS,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { GlassCard } from "@/components/GlassCard";
import { GradientButton } from "@/components/GradientButton";
import { TextInput } from "@/components/TextInput";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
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

const { width: SCREEN_WIDTH } = Dimensions.get("window");

interface DemoFormData {
  businessName: string;
  sector: string;
  businessBio: string;
  website: string;
  contactName: string;
  contactEmail: string;
  phone: string;
}

const SECTORS = [
  { id: "automotive", name: "Automotive / CVRT", icon: "truck" },
  { id: "beauty", name: "Beauty / Salon", icon: "scissors" },
  { id: "fitness", name: "Fitness / Gym", icon: "activity" },
  { id: "food", name: "Food / Restaurant", icon: "coffee" },
  { id: "pet", name: "Pet Services", icon: "heart" },
  { id: "trade", name: "Trades / Services", icon: "tool" },
  { id: "professional", name: "Professional", icon: "briefcase" },
  { id: "other", name: "Other", icon: "grid" },
];

const STEP_LABELS = ["Business", "Details", "Done"];

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// ---------------------------------------------------------------------------
// Confetti particle used in the success state
// ---------------------------------------------------------------------------
function ConfettiParticle({
  delay,
  startX,
  color,
  size,
}: {
  delay: number;
  startX: number;
  color: string;
  size: number;
}) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: 2400 + Math.random() * 1200, easing: Easing.out(Easing.quad) }),
        -1,
        false,
      ),
    );
  }, []);

  const style = useAnimatedStyle(() => {
    const translateY = interpolate(progress.value, [0, 1], [-20, 320]);
    const translateX = interpolate(
      progress.value,
      [0, 0.25, 0.5, 0.75, 1],
      [0, 15, -10, 20, 5],
    );
    const rotate = interpolate(progress.value, [0, 1], [0, 360]);
    const opacity = interpolate(progress.value, [0, 0.15, 0.8, 1], [0, 1, 1, 0]);
    const scale = interpolate(progress.value, [0, 0.2, 1], [0.4, 1, 0.6]);

    return {
      transform: [
        { translateX },
        { translateY },
        { rotate: `${rotate}deg` },
        { scale },
      ],
      opacity,
    };
  });

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          left: startX,
          top: -10,
          width: size,
          height: size,
          borderRadius: size < 6 ? size / 2 : 2,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
}

// ---------------------------------------------------------------------------
// Premium step indicator with gradient progress line + numbered circles
// ---------------------------------------------------------------------------
function StepIndicator({ currentStep }: { currentStep: number }) {
  const { theme, isDark } = useTheme();
  const lineProgress = useSharedValue(0);

  useEffect(() => {
    const target = currentStep === 1 ? 0 : currentStep === 2 ? 0.5 : 1;
    lineProgress.value = withSpring(target, AnimationConfig.springGentle);
  }, [currentStep]);

  const LINE_WIDTH = (SCREEN_WIDTH - Spacing.lg * 2 - Spacing["3xl"] * 2 - 96) / 2;

  return (
    <Animated.View entering={FadeInDown.delay(80).duration(400)} style={styles.indicatorWrapper}>
      <View style={styles.indicatorRow}>
        {[1, 2, 3].map((s, idx) => {
          const isCompleted = s < currentStep;
          const isActive = s === currentStep;
          const isUpcoming = s > currentStep;

          return (
            <React.Fragment key={s}>
              {/* Circle */}
              <View style={styles.indicatorCircleOuter}>
                {isCompleted || isActive ? (
                  <LinearGradient
                    colors={Gradients.primaryButton as [string, string, ...string[]]}
                    style={styles.indicatorCircleFilled}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    {isCompleted ? (
                      <Feather name="check" size={14} color="#FFFFFF" />
                    ) : (
                      <ThemedText
                        type="caption"
                        style={{ color: "#FFFFFF", fontWeight: "700", fontSize: 13 }}
                      >
                        {s}
                      </ThemedText>
                    )}
                  </LinearGradient>
                ) : (
                  <View
                    style={[
                      styles.indicatorCircleEmpty,
                      {
                        borderColor: isDark
                          ? "rgba(255,255,255,0.15)"
                          : "rgba(0,0,0,0.12)",
                        backgroundColor: isDark
                          ? "rgba(255,255,255,0.04)"
                          : "rgba(0,0,0,0.03)",
                      },
                    ]}
                  >
                    <ThemedText
                      type="caption"
                      style={{
                        color: isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.3)",
                        fontWeight: "600",
                        fontSize: 13,
                      }}
                    >
                      {s}
                    </ThemedText>
                  </View>
                )}
              </View>

              {/* Connecting line */}
              {idx < 2 && (
                <View style={[styles.indicatorLineTrack, { width: LINE_WIDTH }]}>
                  <View
                    style={[
                      styles.indicatorLineBg,
                      {
                        backgroundColor: isDark
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(0,0,0,0.06)",
                      },
                    ]}
                  />
                  {(idx === 0 ? currentStep >= 2 : currentStep >= 3) && (
                    <LinearGradient
                      colors={Gradients.purpleBlue as [string, string]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[styles.indicatorLineFilled]}
                    />
                  )}
                </View>
              )}
            </React.Fragment>
          );
        })}
      </View>

      {/* Labels */}
      <View style={styles.indicatorLabels}>
        {STEP_LABELS.map((label, idx) => (
          <ThemedText
            key={label}
            type="caption"
            style={{
              color:
                idx + 1 <= currentStep
                  ? BrandColors.purple
                  : theme.textTertiary,
              fontWeight: idx + 1 <= currentStep ? "700" : "500",
            }}
          >
            {label}
          </ThemedText>
        ))}
      </View>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Gradient chip selector for sectors
// ---------------------------------------------------------------------------
function SectorChip({
  sector,
  selected,
  onSelect,
  delay,
}: {
  sector: (typeof SECTORS)[0];
  selected: boolean;
  onSelect: () => void;
  delay: number;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0);

  useEffect(() => {
    glowOpacity.value = withTiming(selected ? 1 : 0, { duration: 250 });
  }, [selected]);

  const handlePressIn = () => {
    scale.value = withSpring(0.93, AnimationConfig.springResponsive);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(350).springify()}>
      <AnimatedPressable
        onPress={onSelect}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.sectorChip, animatedStyle]}
        accessibilityRole="radio"
        accessibilityState={{ selected }}
        accessibilityLabel={sector.name}
      >
        {/* Gradient background when selected */}
        {selected ? (
          <LinearGradient
            colors={Gradients.primaryButton as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        ) : (
          <View
            style={[
              StyleSheet.absoluteFill,
              {
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.05)"
                  : "rgba(0,0,0,0.03)",
                borderWidth: 1,
                borderColor: isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.07)",
                borderRadius: BorderRadius.full,
              },
            ]}
          />
        )}

        {/* Subtle glow overlay when selected */}
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              borderRadius: BorderRadius.full,
              backgroundColor: "rgba(255,255,255,0.08)",
            },
            glowStyle,
          ]}
        />

        <Feather
          name={sector.icon as any}
          size={15}
          color={selected ? "#FFFFFF" : theme.textSecondary}
          style={{ marginRight: 6 }}
        />
        <ThemedText
          type="small"
          style={{
            color: selected ? "#FFFFFF" : theme.text,
            fontWeight: selected ? "600" : "400",
          }}
        >
          {sector.name}
        </ThemedText>
      </AnimatedPressable>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Staggered field wrapper -- adds a fade-in-down with incrementing delay
// ---------------------------------------------------------------------------
function StaggeredField({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  return (
    <Animated.View
      entering={FadeInDown.delay(200 + index * AnimationConfig.staggerNormal)
        .duration(400)
        .springify()}
    >
      {children}
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// Review row for step 3 summary
// ---------------------------------------------------------------------------
function ReviewRow({
  icon,
  label,
  value,
  delay,
}: {
  icon: string;
  label: string;
  value: string;
  delay: number;
}) {
  const { theme } = useTheme();

  if (!value) return null;

  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(350).springify()}
      style={styles.reviewRow}
    >
      <View style={styles.reviewIconWrap}>
        <LinearGradient
          colors={[`${BrandColors.purple}22`, `${BrandColors.blue}11`]}
          style={styles.reviewIconBg}
        >
          <Feather name={icon as any} size={14} color={BrandColors.purpleLight} />
        </LinearGradient>
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText type="caption" style={{ color: theme.textTertiary, marginBottom: 2 }}>
          {label}
        </ThemedText>
        <ThemedText type="bodyMedium" numberOfLines={2}>
          {value}
        </ThemedText>
      </View>
    </Animated.View>
  );
}

// ===========================================================================
// MAIN COMPONENT
// ===========================================================================
export default function DemoRequestScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation();

  // ---- state ----
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [slideDirection, setSlideDirection] = useState<"forward" | "back">("forward");
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState<DemoFormData>({
    businessName: "",
    sector: "",
    businessBio: "",
    website: "",
    contactName: "",
    contactEmail: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Partial<DemoFormData>>({});

  // ---- animations ----
  const successScale = useSharedValue(0);
  const successRotate = useSharedValue(0);
  const successRing = useSharedValue(0);

  // ---- confetti particles ----
  const confettiParticles = useMemo(() => {
    const colors = [
      BrandColors.purple,
      BrandColors.purpleLight,
      BrandColors.blue,
      BrandColors.blueLight,
      BrandColors.cyan,
      BrandColors.magenta,
      BrandColors.gold,
      BrandColors.rose,
    ];
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      delay: i * 80 + Math.random() * 400,
      startX: Math.random() * (SCREEN_WIDTH - Spacing.lg * 2),
      color: colors[i % colors.length],
      size: 4 + Math.random() * 6,
    }));
  }, []);

  // ---- mutation ----
  const mutation = useMutation({
    mutationFn: async (data: DemoFormData) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const response = await apiRequest("POST", "/api/demo-requests", data);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Failed to submit request");
      }
      return response.json();
    },
    onSuccess: () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSlideDirection("forward");
      setStep(3);
      setShowSuccess(true);

      // Trigger success animation sequence
      successScale.value = withSequence(
        withTiming(0, { duration: 0 }),
        withSpring(1.15, AnimationConfig.springBouncy),
        withSpring(1, AnimationConfig.springGentle),
      );
      successRotate.value = withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(360, { duration: 600, easing: Easing.out(Easing.back(1.5)) }),
      );
      successRing.value = withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(1, { duration: 800, easing: Easing.out(Easing.quad) }),
      );
    },
    onError: (error: Error) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        "Couldn't Submit Request",
        error.message || "Please check your connection and try again.",
        [{ text: "OK" }],
      );
    },
  });

  // ---- validation ----
  const validateStep1 = useCallback((): boolean => {
    const newErrors: Partial<DemoFormData> = {};

    if (!formData.businessName.trim()) {
      newErrors.businessName = "Business name is required";
    } else if (formData.businessName.trim().length < 2) {
      newErrors.businessName = "Business name is too short";
    }

    if (!formData.sector) {
      newErrors.sector = "Please select a sector";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData.businessName, formData.sector]);

  const validateStep2 = useCallback((): boolean => {
    const newErrors: Partial<DemoFormData> = {};

    if (!formData.businessBio.trim()) {
      newErrors.businessBio = "Please tell us about your business";
    } else if (formData.businessBio.trim().length < 20) {
      newErrors.businessBio = "Please provide a bit more detail";
    }

    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = "Email is required";
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.contactEmail)
    ) {
      newErrors.contactEmail = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData.businessBio, formData.contactEmail]);

  // ---- handlers ----
  const handleNext = useCallback(() => {
    if (step === 1) {
      if (validateStep1()) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setSlideDirection("forward");
        setStep(2);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      }
    } else if (step === 2) {
      if (validateStep2()) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        mutation.mutate(formData);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      }
    }
  }, [step, validateStep1, validateStep2, mutation, formData]);

  const handleBack = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (step === 2) {
      setSlideDirection("back");
      setStep(1);
    }
  }, [step]);

  const handleSelectSector = useCallback(
    (sectorId: string) => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setFormData((prev) => ({ ...prev, sector: sectorId }));
      if (errors.sector) {
        setErrors((prev) => ({ ...prev, sector: undefined }));
      }
    },
    [errors.sector],
  );

  const updateField = useCallback(
    (field: keyof DemoFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors],
  );

  const handleDone = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.goBack();
  }, [navigation]);

  const canProceedStep1 = formData.businessName.trim() && formData.sector;
  const canProceedStep2 = formData.businessBio.trim() && formData.contactEmail.trim();

  // Determine entering / exiting animations based on direction
  const enteringAnim =
    slideDirection === "forward"
      ? SlideInRight.duration(380).springify()
      : SlideInLeft.duration(380).springify();
  const exitingAnim =
    slideDirection === "forward"
      ? SlideOutLeft.duration(280)
      : SlideOutRight.duration(280);

  // Success icon animated styles
  const successIconStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: successScale.value },
      { rotate: `${successRotate.value}deg` },
    ],
  }));

  const successRingStyle = useAnimatedStyle(() => {
    const ringScale = interpolate(successRing.value, [0, 1], [0.5, 1.6]);
    const ringOpacity = interpolate(successRing.value, [0, 0.4, 1], [0.6, 0.3, 0]);
    return {
      transform: [{ scale: ringScale }],
      opacity: ringOpacity,
    };
  });

  // Get the selected sector name for the review screen
  const selectedSectorName = SECTORS.find((s) => s.id === formData.sector)?.name ?? "";

  return (
    <AnimatedBackground variant="subtle">
      <KeyboardAwareScrollViewCompat
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.lg,
          paddingBottom: insets.bottom + Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
          minHeight: "100%",
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* ============================================ */}
        {/* Step Indicator                               */}
        {/* ============================================ */}
        <StepIndicator currentStep={step} />

        {/* ============================================ */}
        {/* STEP 1 : Business Info + Sector              */}
        {/* ============================================ */}
        {step === 1 && (
          <Animated.View
            key="step-1"
            entering={enteringAnim}
            exiting={exitingAnim}
            style={styles.stepContainer}
          >
            {/* Header */}
            <Animated.View
              entering={FadeInDown.delay(100).duration(400)}
              style={styles.stepHeader}
            >
              <ThemedText type="h2" style={styles.stepTitle}>
                Tell us about your business
              </ThemedText>
              <ThemedText
                type="body"
                style={[styles.stepSubtitle, { color: theme.textSecondary }]}
              >
                We'll use this to create your personalized demo
              </ThemedText>
            </Animated.View>

            {/* Business name inside GlassCard */}
            <GlassCard intensity="medium" style={styles.formCard}>
              <View style={styles.formCardInner}>
                <StaggeredField index={0}>
                  <TextInput
                    label="Business Name"
                    placeholder="e.g., Murphy's Auto Services"
                    value={formData.businessName}
                    onChangeText={(value) => updateField("businessName", value)}
                    error={errors.businessName}
                    autoCapitalize="words"
                    accessibilityLabel="Business name"
                    accessibilityHint="Enter your business name"
                  />
                </StaggeredField>
              </View>
            </GlassCard>

            {/* Sector selection inside GlassCard */}
            <GlassCard intensity="medium" style={styles.formCard}>
              <View style={styles.formCardInner}>
                <Animated.View entering={FadeInDown.delay(250).duration(350)}>
                  <ThemedText type="bodyMedium" style={styles.sectorLabel}>
                    What sector are you in?
                  </ThemedText>
                  {errors.sector && (
                    <Animated.View entering={FadeIn.duration(200)}>
                      <ThemedText type="small" style={styles.errorText}>
                        {errors.sector}
                      </ThemedText>
                    </Animated.View>
                  )}
                </Animated.View>
                <View style={styles.sectorGrid}>
                  {SECTORS.map((sector, idx) => (
                    <SectorChip
                      key={sector.id}
                      sector={sector}
                      selected={formData.sector === sector.id}
                      onSelect={() => handleSelectSector(sector.id)}
                      delay={300 + idx * 60}
                    />
                  ))}
                </View>
              </View>
            </GlassCard>

            {/* CTA */}
            <Animated.View
              entering={FadeInUp.delay(600).duration(400)}
              style={styles.actionContainer}
            >
              <GradientButton
                onPress={handleNext}
                icon="arrow-right"
                iconPosition="right"
                size="large"
                fullWidth
                disabled={!canProceedStep1}
              >
                Continue
              </GradientButton>
            </Animated.View>
          </Animated.View>
        )}

        {/* ============================================ */}
        {/* STEP 2 : Contact Details                     */}
        {/* ============================================ */}
        {step === 2 && (
          <Animated.View
            key="step-2"
            entering={enteringAnim}
            exiting={exitingAnim}
            style={styles.stepContainer}
          >
            {/* Back link */}
            <Animated.View entering={FadeIn.delay(100).duration(300)}>
              <Pressable onPress={handleBack} style={styles.backLink}>
                <Feather name="arrow-left" size={16} color={BrandColors.purple} />
                <ThemedText
                  type="bodyMedium"
                  style={{ color: BrandColors.purple, marginLeft: 6 }}
                >
                  Back
                </ThemedText>
              </Pressable>
            </Animated.View>

            {/* Header */}
            <Animated.View
              entering={FadeInDown.delay(120).duration(400)}
              style={[styles.stepHeader, { marginTop: Spacing.lg }]}
            >
              <ThemedText type="h2" style={styles.stepTitle}>
                Almost there!
              </ThemedText>
              <ThemedText
                type="body"
                style={[styles.stepSubtitle, { color: theme.textSecondary }]}
              >
                Tell us a bit more so we can create something special
              </ThemedText>
            </Animated.View>

            {/* Form fields inside GlassCard */}
            <GlassCard intensity="medium" style={styles.formCard}>
              <View style={styles.formCardInner}>
                <StaggeredField index={0}>
                  <TextInput
                    label="About Your Business"
                    placeholder="What services do you offer? What makes you unique?"
                    value={formData.businessBio}
                    onChangeText={(value) => updateField("businessBio", value)}
                    error={errors.businessBio}
                    multiline
                    numberOfLines={4}
                    accessibilityLabel="Business description"
                    accessibilityHint="Describe your business"
                  />
                </StaggeredField>

                <StaggeredField index={1}>
                  <TextInput
                    label="Current Website (Optional)"
                    placeholder="https://yourbusiness.ie"
                    value={formData.website}
                    onChangeText={(value) => updateField("website", value)}
                    keyboardType="url"
                    autoCapitalize="none"
                    accessibilityLabel="Website URL"
                  />
                </StaggeredField>

                <StaggeredField index={2}>
                  <TextInput
                    label="Your Name"
                    placeholder="John Murphy"
                    value={formData.contactName}
                    onChangeText={(value) => updateField("contactName", value)}
                    autoCapitalize="words"
                    accessibilityLabel="Contact name"
                  />
                </StaggeredField>

                <StaggeredField index={3}>
                  <TextInput
                    label="Email Address"
                    placeholder="john@example.ie"
                    value={formData.contactEmail}
                    onChangeText={(value) => updateField("contactEmail", value)}
                    error={errors.contactEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    accessibilityLabel="Email address"
                  />
                </StaggeredField>

                <StaggeredField index={4}>
                  <TextInput
                    label="Phone (Optional)"
                    placeholder="+353 87 123 4567"
                    value={formData.phone}
                    onChangeText={(value) => updateField("phone", value)}
                    keyboardType="phone-pad"
                    accessibilityLabel="Phone number"
                  />
                </StaggeredField>
              </View>
            </GlassCard>

            {/* CTA */}
            <Animated.View
              entering={FadeInUp.delay(700).duration(400)}
              style={styles.actionContainer}
            >
              <GradientButton
                onPress={handleNext}
                icon={mutation.isPending ? undefined : "send"}
                iconPosition="right"
                size="large"
                fullWidth
                disabled={!canProceedStep2 || mutation.isPending}
                loading={mutation.isPending}
              >
                {mutation.isPending ? "Submitting..." : "Submit Request"}
              </GradientButton>
            </Animated.View>
          </Animated.View>
        )}

        {/* ============================================ */}
        {/* STEP 3 : Success / Review                    */}
        {/* ============================================ */}
        {step === 3 && (
          <Animated.View
            key="step-3"
            entering={FadeIn.duration(500)}
            style={styles.successContainer}
          >
            {/* Confetti overlay */}
            <View style={styles.confettiContainer} pointerEvents="none">
              {confettiParticles.map((p) => (
                <ConfettiParticle key={p.id} {...p} />
              ))}
            </View>

            {/* Animated success icon */}
            <View style={styles.successIconWrapper}>
              {/* Expanding ring */}
              <Animated.View
                style={[
                  styles.successRing,
                  {
                    borderColor: BrandColors.cyan,
                  },
                  successRingStyle,
                ]}
              />
              <Animated.View style={[styles.successIcon, successIconStyle]}>
                <LinearGradient
                  colors={[BrandColors.cyan, BrandColors.blue]}
                  style={styles.successIconGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Feather name="check" size={48} color="#FFFFFF" />
                </LinearGradient>
              </Animated.View>
            </View>

            {/* Title */}
            <Animated.View entering={FadeInDown.delay(300).duration(400)}>
              <ThemedText type="h1" style={styles.successTitle}>
                You're all set!
              </ThemedText>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(420).duration(400)}>
              <ThemedText
                type="body"
                style={[styles.successSubtitle, { color: theme.textSecondary }]}
              >
                We've received your request and will be in touch within 24 hours
                with your personalized demo.
              </ThemedText>
            </Animated.View>

            {/* Review summary card */}
            <Animated.View
              entering={FadeInDown.delay(540).duration(400)}
              style={{ width: "100%" }}
            >
              <GlassCard intensity="medium" style={styles.reviewCard}>
                <View style={styles.reviewCardInner}>
                  <ThemedText
                    type="overline"
                    style={{
                      color: BrandColors.purpleLight,
                      marginBottom: Spacing.md,
                    }}
                  >
                    YOUR REQUEST
                  </ThemedText>

                  <ReviewRow
                    icon="briefcase"
                    label="Business"
                    value={formData.businessName}
                    delay={600}
                  />
                  <ReviewRow
                    icon="grid"
                    label="Sector"
                    value={selectedSectorName}
                    delay={660}
                  />
                  <ReviewRow
                    icon="mail"
                    label="Email"
                    value={formData.contactEmail}
                    delay={720}
                  />
                  {formData.contactName ? (
                    <ReviewRow
                      icon="user"
                      label="Contact"
                      value={formData.contactName}
                      delay={780}
                    />
                  ) : null}
                </View>
              </GlassCard>
            </Animated.View>

            {/* Email notice card */}
            <Animated.View
              entering={FadeInDown.delay(700).duration(400)}
              style={{ width: "100%" }}
            >
              <GlassCard intensity="light" style={styles.emailNoticeCard}>
                <View style={styles.emailNoticeInner}>
                  <View style={styles.emailNoticeIcon}>
                    <LinearGradient
                      colors={Gradients.purpleBlue as [string, string]}
                      style={styles.emailNoticeIconGradient}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                    >
                      <Feather name="mail" size={16} color="#FFFFFF" />
                    </LinearGradient>
                  </View>
                  <View style={{ flex: 1, marginLeft: Spacing.md }}>
                    <ThemedText type="bodyMedium">Check your email</ThemedText>
                    <ThemedText
                      type="small"
                      style={{ color: theme.textSecondary, marginTop: 2 }}
                    >
                      We'll send a confirmation to {formData.contactEmail}
                    </ThemedText>
                  </View>
                </View>
              </GlassCard>
            </Animated.View>

            {/* Done button */}
            <Animated.View
              entering={FadeInUp.delay(850).duration(400)}
              style={styles.actionContainer}
            >
              <GradientButton onPress={handleDone} size="large" fullWidth>
                Done
              </GradientButton>
            </Animated.View>
          </Animated.View>
        )}
      </KeyboardAwareScrollViewCompat>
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

  // -- Step indicator --
  indicatorWrapper: {
    marginBottom: Spacing["2xl"],
  },
  indicatorRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing["3xl"],
  },
  indicatorCircleOuter: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  indicatorCircleFilled: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.glow,
  },
  indicatorCircleEmpty: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  indicatorLineTrack: {
    height: 3,
    marginHorizontal: Spacing.sm,
    borderRadius: 2,
    overflow: "hidden",
    position: "relative",
  },
  indicatorLineBg: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 2,
  },
  indicatorLineFilled: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 2,
  },
  indicatorLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    marginTop: Spacing.sm,
  },

  // -- Step containers --
  stepContainer: {
    flex: 1,
  },
  stepHeader: {
    marginBottom: Spacing.xl,
  },
  stepTitle: {
    marginBottom: Spacing.sm,
  },
  stepSubtitle: {
    lineHeight: 22,
  },

  // -- Form cards --
  formCard: {
    marginBottom: Spacing.lg,
  },
  formCardInner: {
    padding: Spacing.xl,
  },

  // -- Sector chips --
  sectorLabel: {
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  sectorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  sectorChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },

  // -- Errors --
  errorText: {
    color: "#FF6B6B",
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },

  // -- Back link --
  backLink: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.xs,
  },

  // -- Action container --
  actionContainer: {
    marginTop: Spacing.xl,
    width: "100%",
  },

  // -- Success state --
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["2xl"],
  },
  confettiContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  successIconWrapper: {
    marginBottom: Spacing.xl,
    alignItems: "center",
    justifyContent: "center",
    width: 120,
    height: 120,
  },
  successRing: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
  },
  successIcon: {
    width: 100,
    height: 100,
  },
  successIconGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.blueGlow,
  },
  successTitle: {
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  successSubtitle: {
    textAlign: "center",
    maxWidth: 300,
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },

  // -- Review card --
  reviewCard: {
    width: "100%",
    marginBottom: Spacing.md,
  },
  reviewCardInner: {
    padding: Spacing.xl,
  },
  reviewRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  reviewIconWrap: {
    marginRight: Spacing.md,
  },
  reviewIconBg: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },

  // -- Email notice --
  emailNoticeCard: {
    width: "100%",
    marginBottom: Spacing.lg,
  },
  emailNoticeInner: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
  },
  emailNoticeIcon: {
    width: 36,
    height: 36,
  },
  emailNoticeIconGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
});

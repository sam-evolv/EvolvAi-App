import React, { useState, useCallback, useRef } from "react";
import {
  View,
  StyleSheet,
  Alert,
  Pressable,
  ScrollView,
  Dimensions,
  ActivityIndicator,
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
  SlideOutLeft,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withTiming,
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

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function DemoRequestScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation();

  const [step, setStep] = useState<1 | 2 | 3>(1);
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

  const mutation = useMutation({
    mutationFn: async (data: DemoFormData) => {
      // Simulate network delay for demo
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
      setStep(3);
    },
    onError: (error: Error) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        "Couldn't Submit Request",
        error.message || "Please check your connection and try again.",
        [{ text: "OK" }]
      );
    },
  });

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
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.contactEmail)) {
      newErrors.contactEmail = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData.businessBio, formData.contactEmail]);

  const handleNext = useCallback(() => {
    if (step === 1) {
      if (validateStep1()) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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
      setStep(1);
    }
  }, [step]);

  const handleSelectSector = useCallback((sectorId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFormData((prev) => ({ ...prev, sector: sectorId }));
    if (errors.sector) {
      setErrors((prev) => ({ ...prev, sector: undefined }));
    }
  }, [errors.sector]);

  const updateField = useCallback((field: keyof DemoFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }, [errors]);

  const handleDone = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.goBack();
  }, [navigation]);

  const canProceedStep1 = formData.businessName.trim() && formData.sector;
  const canProceedStep2 = formData.businessBio.trim() && formData.contactEmail.trim();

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
        {/* Progress indicator */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.progressContainer}>
          <View style={styles.progressSteps}>
            {[1, 2, 3].map((s) => (
              <View key={s} style={styles.progressStep}>
                <View
                  style={[
                    styles.progressDot,
                    {
                      backgroundColor:
                        s <= step ? BrandColors.purple : isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)",
                    },
                  ]}
                >
                  {s < step && <Feather name="check" size={12} color="#FFFFFF" />}
                  {s === step && s < 3 && (
                    <View style={styles.progressDotInner} />
                  )}
                  {s === 3 && step === 3 && <Feather name="check" size={12} color="#FFFFFF" />}
                </View>
                {s < 3 && (
                  <View
                    style={[
                      styles.progressLine,
                      {
                        backgroundColor:
                          s < step ? BrandColors.purple : isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)",
                      },
                    ]}
                  />
                )}
              </View>
            ))}
          </View>
          <View style={styles.progressLabels}>
            <ThemedText type="caption" style={{ color: step >= 1 ? BrandColors.purple : theme.textTertiary }}>
              Business
            </ThemedText>
            <ThemedText type="caption" style={{ color: step >= 2 ? BrandColors.purple : theme.textTertiary }}>
              Details
            </ThemedText>
            <ThemedText type="caption" style={{ color: step >= 3 ? BrandColors.purple : theme.textTertiary }}>
              Done
            </ThemedText>
          </View>
        </Animated.View>

        {/* Step 1: Business Info */}
        {step === 1 && (
          <Animated.View
            entering={SlideInRight.duration(400)}
            exiting={SlideOutLeft.duration(300)}
            style={styles.stepContainer}
          >
            <View style={styles.stepHeader}>
              <ThemedText type="h2" style={styles.stepTitle}>
                Tell us about your business
              </ThemedText>
              <ThemedText type="body" style={[styles.stepSubtitle, { color: theme.textSecondary }]}>
                We'll use this to create your personalized demo
              </ThemedText>
            </View>

            <View style={styles.inputSection}>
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
            </View>

            <View style={styles.sectorSection}>
              <ThemedText type="bodyMedium" style={styles.sectorLabel}>
                What sector are you in?
              </ThemedText>
              {errors.sector && (
                <ThemedText type="small" style={styles.errorText}>
                  {errors.sector}
                </ThemedText>
              )}
              <View style={styles.sectorGrid}>
                {SECTORS.map((sector) => (
                  <SectorChip
                    key={sector.id}
                    sector={sector}
                    selected={formData.sector === sector.id}
                    onSelect={() => handleSelectSector(sector.id)}
                  />
                ))}
              </View>
            </View>

            <View style={styles.actionContainer}>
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
            </View>
          </Animated.View>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <Animated.View
            entering={SlideInRight.duration(400)}
            exiting={SlideOutLeft.duration(300)}
            style={styles.stepContainer}
          >
            <Pressable onPress={handleBack} style={styles.backLink}>
              <Feather name="arrow-left" size={16} color={BrandColors.purple} />
              <ThemedText type="bodyMedium" style={{ color: BrandColors.purple, marginLeft: 4 }}>
                Back
              </ThemedText>
            </Pressable>

            <View style={[styles.stepHeader, { marginTop: Spacing.lg }]}>
              <ThemedText type="h2" style={styles.stepTitle}>
                Almost there!
              </ThemedText>
              <ThemedText type="body" style={[styles.stepSubtitle, { color: theme.textSecondary }]}>
                Tell us a bit more so we can create something special
              </ThemedText>
            </View>

            <View style={styles.inputSection}>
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

              <TextInput
                label="Current Website (Optional)"
                placeholder="https://yourbusiness.ie"
                value={formData.website}
                onChangeText={(value) => updateField("website", value)}
                keyboardType="url"
                autoCapitalize="none"
                accessibilityLabel="Website URL"
              />

              <TextInput
                label="Your Name"
                placeholder="John Murphy"
                value={formData.contactName}
                onChangeText={(value) => updateField("contactName", value)}
                autoCapitalize="words"
                accessibilityLabel="Contact name"
              />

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

              <TextInput
                label="Phone (Optional)"
                placeholder="+353 87 123 4567"
                value={formData.phone}
                onChangeText={(value) => updateField("phone", value)}
                keyboardType="phone-pad"
                accessibilityLabel="Phone number"
              />
            </View>

            <View style={styles.actionContainer}>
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
            </View>
          </Animated.View>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <Animated.View
            entering={FadeIn.duration(500)}
            style={styles.successContainer}
          >
            <View style={styles.successIcon}>
              <LinearGradient
                colors={[BrandColors.cyan, BrandColors.blue]}
                style={styles.successIconGradient}
              >
                <Feather name="check" size={48} color="#FFFFFF" />
              </LinearGradient>
            </View>

            <ThemedText type="h1" style={styles.successTitle}>
              You're all set!
            </ThemedText>
            <ThemedText type="body" style={[styles.successSubtitle, { color: theme.textSecondary }]}>
              We've received your request and will be in touch within 24 hours with your personalized demo.
            </ThemedText>

            <GlassCard intensity="medium" style={styles.successCard}>
              <View style={styles.successCardContent}>
                <Feather name="mail" size={20} color={BrandColors.purple} />
                <View style={{ flex: 1, marginLeft: Spacing.md }}>
                  <ThemedText type="bodyMedium">Check your email</ThemedText>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    We'll send a confirmation to {formData.contactEmail}
                  </ThemedText>
                </View>
              </View>
            </GlassCard>

            <View style={styles.actionContainer}>
              <GradientButton
                onPress={handleDone}
                size="large"
                fullWidth
              >
                Done
              </GradientButton>
            </View>
          </Animated.View>
        )}
      </KeyboardAwareScrollViewCompat>
    </AnimatedBackground>
  );
}

// Sector Chip Component
function SectorChip({
  sector,
  selected,
  onSelect,
}: {
  sector: typeof SECTORS[0];
  selected: boolean;
  onSelect: () => void;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, AnimationConfig.springResponsive);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onSelect}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.sectorChip,
        {
          backgroundColor: selected
            ? `${BrandColors.purple}15`
            : isDark
            ? "rgba(255,255,255,0.05)"
            : "rgba(0,0,0,0.03)",
          borderColor: selected
            ? BrandColors.purple
            : isDark
            ? "rgba(255,255,255,0.1)"
            : "rgba(0,0,0,0.1)",
        },
        animatedStyle,
      ]}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={sector.name}
    >
      <Feather
        name={sector.icon as any}
        size={16}
        color={selected ? BrandColors.purple : theme.textSecondary}
        style={{ marginRight: 6 }}
      />
      <ThemedText
        type="small"
        style={{ color: selected ? BrandColors.purple : theme.text }}
      >
        {sector.name}
      </ThemedText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressContainer: {
    marginBottom: Spacing["2xl"],
  },
  progressSteps: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
  },
  progressStep: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  progressDotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },
  progressLine: {
    width: (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.xl * 2 - 72) / 2,
    height: 2,
    marginHorizontal: Spacing.xs,
  },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.md,
    marginTop: Spacing.sm,
  },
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
  inputSection: {
    gap: Spacing.xs,
  },
  sectorSection: {
    marginTop: Spacing.lg,
  },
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
    borderWidth: 1,
  },
  errorText: {
    color: "#FF6B6B",
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  backLink: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionContainer: {
    marginTop: Spacing.xl,
  },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["3xl"],
  },
  successIcon: {
    marginBottom: Spacing.xl,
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
  successCard: {
    width: "100%",
    marginBottom: Spacing.xl,
  },
  successCardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
  },
});

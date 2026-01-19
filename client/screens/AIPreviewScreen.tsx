import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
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
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  interpolate,
  Extrapolation,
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
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// AI-generated preview templates based on industry
const INDUSTRY_PREVIEWS = {
  restaurant: {
    colors: ["#FF6B35", "#F7C566"],
    sections: ["Hero with Menu", "Reservation System", "Gallery", "Reviews", "Location"],
    features: ["Online Ordering", "Table Booking", "Menu Management"],
  },
  salon: {
    colors: ["#E040FB", "#7A3CF0"],
    sections: ["Services Showcase", "Booking Calendar", "Team Profiles", "Gallery", "Reviews"],
    features: ["Appointment Booking", "Staff Schedules", "Service Packages"],
  },
  fitness: {
    colors: ["#00D4FF", "#3AA0FF"],
    sections: ["Class Schedule", "Membership Plans", "Trainer Profiles", "Success Stories", "Contact"],
    features: ["Class Booking", "Member Portal", "Progress Tracking"],
  },
  retail: {
    colors: ["#7A3CF0", "#3AA0FF"],
    sections: ["Product Showcase", "Categories", "Featured Items", "About Us", "Contact"],
    features: ["Product Catalog", "Inventory Display", "Store Locator"],
  },
  professional: {
    colors: ["#1A1B1F", "#3AA0FF"],
    sections: ["Services Overview", "Case Studies", "Team", "Testimonials", "Contact"],
    features: ["Consultation Booking", "Client Portal", "Document Sharing"],
  },
  default: {
    colors: ["#7A3CF0", "#3AA0FF"],
    sections: ["Hero Section", "Services", "About", "Testimonials", "Contact"],
    features: ["Online Booking", "Customer Management", "Payment Integration"],
  },
};

const INDUSTRIES = [
  { id: "restaurant", name: "Restaurant / Café", icon: "coffee" },
  { id: "salon", name: "Salon / Spa", icon: "scissors" },
  { id: "fitness", name: "Fitness / Gym", icon: "activity" },
  { id: "retail", name: "Retail / Shop", icon: "shopping-bag" },
  { id: "professional", name: "Professional Services", icon: "briefcase" },
  { id: "other", name: "Other", icon: "grid" },
];

export default function AIPreviewScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();

  const [step, setStep] = useState<"industry" | "details" | "generating" | "preview">("industry");
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [generationProgress, setGenerationProgress] = useState(0);

  const handleIndustrySelect = (industryId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedIndustry(industryId);
    setStep("details");
  };

  const handleGeneratePreview = () => {
    if (!businessName.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setStep("generating");

    // Simulate AI generation with progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setStep("preview");
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }, 500);
      }
      setGenerationProgress(progress);
    }, 400);
  };

  const handleStartOver = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStep("industry");
    setSelectedIndustry(null);
    setBusinessName("");
    setBusinessDescription("");
    setGenerationProgress(0);
  };

  const handleGetStarted = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.navigate("DemoRequest");
  };

  return (
    <AnimatedBackground variant="hero">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.content,
            { paddingTop: insets.top + Spacing.xl, paddingBottom: insets.bottom + Spacing.xl },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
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
                colors={Gradients.purpleBlue as [string, string]}
                style={styles.headerIcon}
              >
                <Feather name="cpu" size={24} color="#FFFFFF" />
              </LinearGradient>
              <ThemedText type="h2" style={styles.headerTitle}>
                AI Website Preview
              </ThemedText>
              <ThemedText type="body" style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
                See your website come to life in seconds
              </ThemedText>
            </View>
          </Animated.View>

          {/* Step Content */}
          {step === "industry" && (
            <IndustrySelector onSelect={handleIndustrySelect} />
          )}

          {step === "details" && (
            <DetailsForm
              industry={selectedIndustry}
              businessName={businessName}
              setBusinessName={setBusinessName}
              businessDescription={businessDescription}
              setBusinessDescription={setBusinessDescription}
              onGenerate={handleGeneratePreview}
              onBack={() => setStep("industry")}
            />
          )}

          {step === "generating" && (
            <GeneratingView progress={generationProgress} businessName={businessName} />
          )}

          {step === "preview" && (
            <PreviewView
              industry={selectedIndustry}
              businessName={businessName}
              onStartOver={handleStartOver}
              onGetStarted={handleGetStarted}
            />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </AnimatedBackground>
  );
}

// Industry Selector Component
function IndustrySelector({ onSelect }: { onSelect: (id: string) => void }) {
  const { theme, isDark } = useTheme();

  return (
    <Animated.View entering={FadeInUp.delay(200).duration(500)} style={styles.section}>
      <ThemedText type="h4" style={styles.sectionTitle}>
        What type of business is this for?
      </ThemedText>

      <View style={styles.industryGrid}>
        {INDUSTRIES.map((industry, index) => (
          <IndustryCard
            key={industry.id}
            industry={industry}
            onPress={() => onSelect(industry.id)}
            delay={index * 50}
          />
        ))}
      </View>
    </Animated.View>
  );
}

function IndustryCard({
  industry,
  onPress,
  delay,
}: {
  industry: typeof INDUSTRIES[0];
  onPress: () => void;
  delay: number;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, AnimationConfig.springResponsive);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springBouncy);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View entering={FadeInUp.delay(delay).duration(400)}>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.industryCard, animatedStyle]}
        accessibilityLabel={`Select ${industry.name}`}
        accessibilityRole="button"
      >
        <GlassCard
          intensity="medium"
          style={styles.industryCardInner}
          accessibilityLabel={industry.name}
        >
          <View style={[styles.industryIcon, { backgroundColor: `${BrandColors.purple}15` }]}>
            <Feather name={industry.icon as any} size={24} color={BrandColors.purple} />
          </View>
          <ThemedText type="bodyMedium" style={styles.industryName}>
            {industry.name}
          </ThemedText>
        </GlassCard>
      </AnimatedPressable>
    </Animated.View>
  );
}

// Details Form Component
function DetailsForm({
  industry,
  businessName,
  setBusinessName,
  businessDescription,
  setBusinessDescription,
  onGenerate,
  onBack,
}: {
  industry: string | null;
  businessName: string;
  setBusinessName: (name: string) => void;
  businessDescription: string;
  setBusinessDescription: (desc: string) => void;
  onGenerate: () => void;
  onBack: () => void;
}) {
  const { theme, isDark } = useTheme();
  const isValid = businessName.trim().length >= 2;

  return (
    <Animated.View entering={FadeInUp.delay(100).duration(500)} style={styles.section}>
      <Pressable onPress={onBack} style={styles.backLink}>
        <Feather name="arrow-left" size={16} color={BrandColors.purple} />
        <ThemedText type="bodyMedium" style={{ color: BrandColors.purple, marginLeft: 4 }}>
          Change industry
        </ThemedText>
      </Pressable>

      <ThemedText type="h4" style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>
        Tell us about your business
      </ThemedText>

      <View style={styles.form}>
        <View style={styles.inputContainer}>
          <ThemedText type="bodyMedium" style={styles.inputLabel}>
            Business Name *
          </ThemedText>
          <TextInput
            value={businessName}
            onChangeText={setBusinessName}
            placeholder="e.g., Murphy's Café"
            placeholderTextColor={theme.textTertiary}
            style={[
              styles.input,
              {
                backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)",
                borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
                color: theme.text,
              },
            ]}
            accessibilityLabel="Business name input"
            accessibilityHint="Enter your business name"
          />
        </View>

        <View style={styles.inputContainer}>
          <ThemedText type="bodyMedium" style={styles.inputLabel}>
            Brief Description (optional)
          </ThemedText>
          <TextInput
            value={businessDescription}
            onChangeText={setBusinessDescription}
            placeholder="e.g., Cozy café in Dublin serving artisan coffee"
            placeholderTextColor={theme.textTertiary}
            multiline
            numberOfLines={3}
            style={[
              styles.input,
              styles.textArea,
              {
                backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)",
                borderColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
                color: theme.text,
              },
            ]}
            accessibilityLabel="Business description input"
            accessibilityHint="Enter a brief description of your business"
          />
        </View>

        <GradientButton
          onPress={onGenerate}
          icon="zap"
          size="large"
          fullWidth
          disabled={!isValid}
        >
          Generate Preview
        </GradientButton>
      </View>
    </Animated.View>
  );
}

// Generating View Component
function GeneratingView({ progress, businessName }: { progress: number; businessName: string }) {
  const { theme, isDark } = useTheme();
  const pulseAnimation = useSharedValue(0);

  useEffect(() => {
    pulseAnimation.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulseAnimation.value, [0, 1], [0.5, 1]),
    transform: [{ scale: interpolate(pulseAnimation.value, [0, 1], [0.98, 1.02]) }],
  }));

  const stages = [
    { label: "Analyzing your business", threshold: 20 },
    { label: "Designing layout", threshold: 45 },
    { label: "Applying brand colors", threshold: 70 },
    { label: "Adding final touches", threshold: 90 },
  ];

  const currentStage = stages.find((s) => progress < s.threshold) || stages[stages.length - 1];

  return (
    <Animated.View
      entering={FadeIn.duration(400)}
      style={[styles.section, styles.generatingSection]}
    >
      <Animated.View style={[styles.generatingIcon, pulseStyle]}>
        <LinearGradient
          colors={Gradients.purpleBlue as [string, string]}
          style={styles.generatingIconGradient}
        >
          <Feather name="cpu" size={40} color="#FFFFFF" />
        </LinearGradient>
      </Animated.View>

      <ThemedText type="h3" style={styles.generatingTitle}>
        Creating {businessName}
      </ThemedText>

      <ThemedText type="body" style={[styles.generatingSubtitle, { color: theme.textSecondary }]}>
        {currentStage.label}...
      </ThemedText>

      {/* Progress bar */}
      <View style={[styles.progressContainer, { backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }]}>
        <LinearGradient
          colors={Gradients.purpleBlue as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.progressBar, { width: `${Math.min(progress, 100)}%` }]}
        />
      </View>

      <ThemedText type="caption" style={{ color: theme.textTertiary }}>
        {Math.round(progress)}% complete
      </ThemedText>
    </Animated.View>
  );
}

// Preview View Component
function PreviewView({
  industry,
  businessName,
  onStartOver,
  onGetStarted,
}: {
  industry: string | null;
  businessName: string;
  onStartOver: () => void;
  onGetStarted: () => void;
}) {
  const { theme, isDark } = useTheme();
  const preview = INDUSTRY_PREVIEWS[industry as keyof typeof INDUSTRY_PREVIEWS] || INDUSTRY_PREVIEWS.default;

  return (
    <Animated.View entering={FadeInUp.duration(600)} style={styles.section}>
      <View style={styles.previewHeader}>
        <ThemedText type="h3" style={styles.previewTitle}>
          Your {businessName} Preview
        </ThemedText>
        <ThemedText type="body" style={[styles.previewSubtitle, { color: theme.textSecondary }]}>
          Here's what your website could look like
        </ThemedText>
      </View>

      {/* Website Preview Mock */}
      <GlassCard intensity="strong" style={styles.previewCard}>
        <View style={styles.previewBrowser}>
          <View style={styles.browserDots}>
            <View style={[styles.browserDot, { backgroundColor: "#FF5F57" }]} />
            <View style={[styles.browserDot, { backgroundColor: "#FFBD2E" }]} />
            <View style={[styles.browserDot, { backgroundColor: "#28CA41" }]} />
          </View>
          <View style={[styles.browserUrl, { backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)" }]}>
            <ThemedText type="caption" style={{ color: theme.textTertiary }}>
              {businessName.toLowerCase().replace(/\s+/g, "")}.ie
            </ThemedText>
          </View>
        </View>

        {/* Mock website content */}
        <LinearGradient
          colors={preview.colors as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.previewHero}
        >
          <ThemedText type="h2" style={styles.previewHeroText}>
            {businessName}
          </ThemedText>
          <View style={styles.previewHeroButton}>
            <ThemedText type="small" style={{ color: preview.colors[0] }}>
              Book Now
            </ThemedText>
          </View>
        </LinearGradient>

        {/* Sections preview */}
        <View style={styles.previewSections}>
          {preview.sections.map((section, index) => (
            <View
              key={section}
              style={[
                styles.previewSection,
                { backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)" },
              ]}
            >
              <View style={[styles.previewSectionDot, { backgroundColor: preview.colors[index % 2] }]} />
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {section}
              </ThemedText>
            </View>
          ))}
        </View>
      </GlassCard>

      {/* Features included */}
      <View style={styles.featuresSection}>
        <ThemedText type="h4" style={styles.featuresTitle}>
          Features Included
        </ThemedText>
        <View style={styles.featuresList}>
          {preview.features.map((feature) => (
            <View key={feature} style={styles.featureItem}>
              <View style={[styles.featureIcon, { backgroundColor: `${BrandColors.cyan}20` }]}>
                <Feather name="check" size={14} color={BrandColors.cyan} />
              </View>
              <ThemedText type="body">{feature}</ThemedText>
            </View>
          ))}
        </View>
      </View>

      {/* Action buttons */}
      <View style={styles.previewActions}>
        <GradientButton
          onPress={onGetStarted}
          icon="arrow-right"
          iconPosition="right"
          size="large"
          fullWidth
        >
          Make This Real
        </GradientButton>

        <Pressable onPress={onStartOver} style={styles.startOverButton}>
          <ThemedText type="bodyMedium" style={{ color: theme.textSecondary }}>
            Try a different business
          </ThemedText>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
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
    ...Shadows.glow,
  },
  headerTitle: {
    textAlign: "center",
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    textAlign: "center",
  },
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  industryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  industryCard: {
    width: (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md) / 2,
  },
  industryCardInner: {
    padding: Spacing.lg,
    alignItems: "center",
  },
  industryIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  industryName: {
    textAlign: "center",
  },
  backLink: {
    flexDirection: "row",
    alignItems: "center",
  },
  form: {
    gap: Spacing.lg,
  },
  inputContainer: {
    gap: Spacing.xs,
  },
  inputLabel: {
    marginLeft: Spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
    paddingTop: Spacing.md,
  },
  generatingSection: {
    alignItems: "center",
    paddingVertical: Spacing["3xl"],
  },
  generatingIcon: {
    marginBottom: Spacing.xl,
  },
  generatingIconGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.glow,
  },
  generatingTitle: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  generatingSubtitle: {
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  progressContainer: {
    width: "100%",
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: Spacing.md,
  },
  progressBar: {
    height: "100%",
    borderRadius: 3,
  },
  previewHeader: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  previewTitle: {
    textAlign: "center",
    marginBottom: Spacing.xs,
  },
  previewSubtitle: {
    textAlign: "center",
  },
  previewCard: {
    marginBottom: Spacing.xl,
    overflow: "hidden",
  },
  previewBrowser: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.sm,
    gap: Spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(255,255,255,0.1)",
  },
  browserDots: {
    flexDirection: "row",
    gap: 6,
  },
  browserDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  browserUrl: {
    flex: 1,
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  previewHero: {
    padding: Spacing.xl,
    alignItems: "center",
  },
  previewHeroText: {
    color: "#FFFFFF",
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  previewHeroButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  previewSections: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  previewSection: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  previewSectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  featuresSection: {
    marginBottom: Spacing.xl,
  },
  featuresTitle: {
    marginBottom: Spacing.md,
  },
  featuresList: {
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
  previewActions: {
    gap: Spacing.md,
  },
  startOverButton: {
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
});

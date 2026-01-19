import React from "react";
import { View, StyleSheet, Image, Pressable, Dimensions } from "react-native";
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
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { GlassCard } from "@/components/GlassCard";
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

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Premium Action Card with glow effect
function PremiumActionCard({
  icon,
  title,
  description,
  features,
  onPress,
  variant,
  delay = 0,
}: {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  description: string;
  features: string[];
  onPress: () => void;
  variant: "primary" | "secondary";
  delay?: number;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.3);

  const isPrimary = variant === "primary";
  const gradientColors = isPrimary
    ? (Gradients.primaryButton as [string, string, ...string[]])
    : (Gradients.secondaryButton as [string, string, ...string[]]);
  const shadowStyle = isPrimary ? Shadows.glow : Shadows.blueGlow;

  React.useEffect(() => {
    // Subtle pulsing glow animation
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.5, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.3, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const handlePressIn = () => {
    scale.value = withSpring(0.97, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springBouncy);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowAnimatedStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <Animated.View
      entering={FadeInUp.delay(delay).duration(600).springify()}
    >
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.actionCard, shadowStyle, animatedStyle]}
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.actionCardGradient}
        >
          {/* Animated glow overlay */}
          <Animated.View style={[styles.glowOverlay, glowAnimatedStyle]}>
            <LinearGradient
              colors={["rgba(255,255,255,0.2)", "transparent"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>

          <View style={styles.actionCardHeader}>
            <View style={styles.actionIconContainer}>
              <Feather name={icon} size={28} color="#FFFFFF" />
            </View>
            <View style={styles.actionArrow}>
              <Feather name="arrow-right" size={20} color="rgba(255,255,255,0.7)" />
            </View>
          </View>

          <ThemedText type="h3" style={styles.actionTitle}>
            {title}
          </ThemedText>
          <ThemedText type="body" style={styles.actionDescription}>
            {description}
          </ThemedText>

          {/* Features */}
          <View style={styles.actionFeatures}>
            {features.map((feature, index) => (
              <View key={feature} style={styles.featureItem}>
                <Feather
                  name="check"
                  size={14}
                  color="rgba(255,255,255,0.8)"
                  style={{ marginRight: 6 }}
                />
                <ThemedText type="small" style={styles.featureText}>
                  {feature}
                </ThemedText>
              </View>
            ))}
          </View>
        </LinearGradient>
      </AnimatedPressable>
    </Animated.View>
  );
}

export default function GetStartedScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  return (
    <AnimatedBackground variant="hero">
      <View
        style={[
          styles.container,
          {
            paddingTop: headerHeight + Spacing["2xl"],
            paddingBottom: tabBarHeight + Spacing.xl,
          },
        ]}
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(600).springify()}
          style={styles.header}
        >
          <View style={styles.iconWrapper}>
            <LinearGradient
              colors={Gradients.purpleBlue as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.iconGradient}
            >
              <Feather name="zap" size={28} color="#FFFFFF" />
            </LinearGradient>
          </View>

          <ThemedText type="h1" style={styles.title}>
            Ready to Evolv?
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.subtitle, { color: theme.textSecondary }]}
          >
            Choose how you'd like to get started
          </ThemedText>
        </Animated.View>

        {/* Action Cards */}
        <View style={styles.cardsContainer}>
          <PremiumActionCard
            icon="zap"
            title="Generate My Demo"
            description="See your website come to life with AI-powered preview"
            features={["Instant AI preview", "No commitment", "Takes 2 minutes"]}
            onPress={() => navigation.navigate("DemoRequest")}
            variant="primary"
            delay={200}
          />

          <PremiumActionCard
            icon="dollar-sign"
            title="Get Pricing Estimate"
            description="Transparent pricing customized for your needs"
            features={["Real-time pricing", "All features included", "No hidden fees"]}
            onPress={() => navigation.navigate("Pricing")}
            variant="secondary"
            delay={300}
          />
        </View>

        {/* Trust indicators */}
        <Animated.View
          entering={FadeInUp.delay(500).duration(600)}
          style={styles.trustSection}
        >
          <View style={styles.trustRow}>
            <View style={styles.trustItem}>
              <Feather name="shield" size={16} color={BrandColors.purple} />
              <ThemedText
                type="small"
                style={[styles.trustText, { color: theme.textSecondary }]}
              >
                No commitment
              </ThemedText>
            </View>
            <View style={[styles.trustDivider, { backgroundColor: theme.border }]} />
            <View style={styles.trustItem}>
              <Feather name="clock" size={16} color={BrandColors.blue} />
              <ThemedText
                type="small"
                style={[styles.trustText, { color: theme.textSecondary }]}
              >
                2 min setup
              </ThemedText>
            </View>
            <View style={[styles.trustDivider, { backgroundColor: theme.border }]} />
            <View style={styles.trustItem}>
              <Feather name="heart" size={16} color={BrandColors.magenta} />
              <ThemedText
                type="small"
                style={[styles.trustText, { color: theme.textSecondary }]}
              >
                100% free
              </ThemedText>
            </View>
          </View>
        </Animated.View>

        {/* Footer */}
        <Animated.View
          entering={FadeInUp.delay(600).duration(500)}
          style={styles.footer}
        >
          <GlassCard intensity="light" style={styles.footerCard}>
            <View style={styles.footerContent}>
              <Feather
                name="message-circle"
                size={20}
                color={BrandColors.purple}
                style={{ marginRight: Spacing.md }}
              />
              <View style={{ flex: 1 }}>
                <ThemedText type="bodyMedium">
                  Have questions?
                </ThemedText>
                <ThemedText
                  type="small"
                  style={{ color: theme.textSecondary }}
                >
                  We're here to help. Tap to chat with us.
                </ThemedText>
              </View>
              <Feather
                name="chevron-right"
                size={20}
                color={theme.textTertiary}
              />
            </View>
          </GlassCard>
        </Animated.View>
      </View>
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  iconWrapper: {
    marginBottom: Spacing.xl,
  },
  iconGradient: {
    width: 72,
    height: 72,
    borderRadius: BorderRadius.xl,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.glow,
  },
  title: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  subtitle: {
    textAlign: "center",
    maxWidth: 280,
  },
  cardsContainer: {
    flex: 1,
    gap: Spacing.lg,
  },
  actionCard: {
    borderRadius: BorderRadius.xl,
    overflow: "hidden",
  },
  actionCardGradient: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
  },
  glowOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BorderRadius.xl,
  },
  actionCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.lg,
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  actionArrow: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  actionTitle: {
    color: "#FFFFFF",
    marginBottom: Spacing.xs,
  },
  actionDescription: {
    color: "rgba(255, 255, 255, 0.85)",
    marginBottom: Spacing.lg,
  },
  actionFeatures: {
    gap: Spacing.xs,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureText: {
    color: "rgba(255, 255, 255, 0.8)",
  },
  trustSection: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  trustRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  trustItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
  },
  trustText: {
    marginLeft: Spacing.xs,
  },
  trustDivider: {
    width: 1,
    height: 16,
  },
  footer: {
    paddingBottom: Spacing.lg,
  },
  footerCard: {
    padding: 0,
  },
  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
  },
});

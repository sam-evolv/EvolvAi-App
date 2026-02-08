import React from "react";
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

const ACTIONS = [
  {
    id: "demo",
    icon: "send" as const,
    title: "Request a Demo",
    description: "Tell us about your business and we'll show you what's possible",
    gradient: Gradients.primaryButton,
    color: BrandColors.purple,
    route: "DemoRequest" as const,
  },
  {
    id: "pricing",
    icon: "credit-card" as const,
    title: "Get an Estimate",
    description: "Interactive pricing tailored to your exact needs",
    gradient: Gradients.secondaryButton,
    color: BrandColors.blue,
    route: "Pricing" as const,
  },
  {
    id: "preview",
    icon: "eye" as const,
    title: "AI Website Preview",
    description: "See what your website could look like in seconds",
    gradient: ["#D946EF", "#7C3AED", "#6D28D9"] as string[],
    color: BrandColors.magenta,
    route: "AIPreview" as const,
  },
  {
    id: "roi",
    icon: "trending-up" as const,
    title: "ROI Calculator",
    description: "Calculate how much you could save with EvolvAi",
    gradient: ["#06B6D4", "#3B82F6", "#2563EB"] as string[],
    color: BrandColors.cyan,
    route: "ROICalculator" as const,
  },
];

// Premium action card
function ActionCard({
  action,
  index,
}: {
  action: (typeof ACTIONS)[0];
  index: number;
}) {
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.96, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springBouncy);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const isLarge = index < 2;

  return (
    <Animated.View
      entering={FadeInDown.delay(200 + index * 80).duration(500).springify()}
      style={isLarge ? styles.actionFull : styles.actionHalf}
    >
      <AnimatedPressable
        onPress={() => navigation.navigate(action.route)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.actionPressable, animatedStyle]}
        accessibilityRole="button"
        accessibilityLabel={action.title}
        accessibilityHint={action.description}
      >
        <View
          style={[
            styles.actionCard,
            {
              backgroundColor: isDark
                ? "rgba(20, 20, 24, 0.8)"
                : "rgba(255, 255, 255, 0.9)",
              borderColor: `${action.color}18`,
            },
            Shadows.medium,
          ]}
        >
          {/* Accent gradient bar at top */}
          <LinearGradient
            colors={action.gradient as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.accentBar}
          />

          <View style={styles.actionContent}>
            <View style={[styles.actionIconWrap, { backgroundColor: `${action.color}12` }]}>
              <Feather name={action.icon} size={isLarge ? 22 : 20} color={action.color} />
            </View>

            <ThemedText type={isLarge ? "h4" : "bodyMedium"} style={styles.actionTitle}>
              {action.title}
            </ThemedText>
            <ThemedText
              type="small"
              style={[styles.actionDescription, { color: theme.textSecondary }]}
              numberOfLines={2}
            >
              {action.description}
            </ThemedText>

            <View style={styles.actionFooter}>
              <ThemedText type="small" style={{ color: action.color, fontWeight: "600" }}>
                Get Started
              </ThemedText>
              <Feather name="arrow-right" size={14} color={action.color} />
            </View>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

export default function GetStartedScreen() {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  return (
    <AnimatedBackground variant="hero">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          style={styles.header}
        >
          <View style={styles.headerBadge}>
            <LinearGradient
              colors={Gradients.primaryButton as [string, string, ...string[]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.headerBadgeGradient}
            >
              <Feather name="zap" size={14} color="#FFFFFF" style={{ marginRight: 4 }} />
              <ThemedText type="caption" style={{ color: "#FFFFFF", fontWeight: "700" }}>
                GET STARTED
              </ThemedText>
            </LinearGradient>
          </View>

          <ThemedText type="h1" style={styles.title}>
            Ready to{"\n"}
            <ThemedText type="h1" style={{ color: BrandColors.purple }}>
              Evolv
            </ThemedText>
            ?
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.subtitle, { color: theme.textSecondary }]}
          >
            Choose how you'd like to begin your journey to a better online presence
          </ThemedText>
        </Animated.View>

        {/* Action Cards */}
        <View style={styles.actionsGrid}>
          {ACTIONS.map((action, index) => (
            <ActionCard key={action.id} action={action} index={index} />
          ))}
        </View>

        {/* Bottom trust section */}
        <Animated.View entering={FadeInUp.delay(600).duration(500)}>
          <GlassCard intensity="light" style={styles.trustCard}>
            <View style={styles.trustContent}>
              <View style={styles.trustRow}>
                <View style={[styles.trustIcon, { backgroundColor: `${BrandColors.cyan}12` }]}>
                  <Feather name="shield" size={16} color={BrandColors.cyan} />
                </View>
                <View style={styles.trustTextWrap}>
                  <ThemedText type="bodyMedium">No commitment needed</ThemedText>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    Free consultation, transparent pricing, cancel anytime
                  </ThemedText>
                </View>
              </View>
            </View>
          </GlassCard>
        </Animated.View>
      </ScrollView>
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  header: {
    marginBottom: Spacing["2xl"],
  },
  headerBadge: {
    alignSelf: "flex-start",
    marginBottom: Spacing.md,
  },
  headerBadgeGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
  },
  title: {
    marginBottom: Spacing.md,
  },
  subtitle: {
    lineHeight: 24,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  actionFull: {
    width: "100%",
  },
  actionHalf: {
    width: (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md) / 2,
  },
  actionPressable: {},
  actionCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: "hidden",
  },
  accentBar: {
    height: 3,
  },
  actionContent: {
    padding: Spacing.lg,
  },
  actionIconWrap: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  actionTitle: {
    marginBottom: Spacing.xs,
  },
  actionDescription: {
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  actionFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  trustCard: {
    padding: Spacing.lg,
  },
  trustContent: {},
  trustRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  trustIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  trustTextWrap: {
    flex: 1,
    gap: 2,
  },
});

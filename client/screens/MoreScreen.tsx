import React, { useCallback, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Linking,
  Pressable,
  Alert,
  Dimensions,
  Image,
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
  withRepeat,
  withTiming,
  withSequence,
  interpolate,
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

const { width: SCREEN_WIDTH } = Dimensions.get("window");
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Contact card with icon, gradient accent, and press animation
function ContactCard({
  icon,
  gradient,
  label,
  value,
  onPress,
  delay,
}: {
  icon: keyof typeof Feather.glyphMap;
  gradient: string[];
  label: string;
  value: string;
  onPress: () => void;
  delay: number;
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
    <Animated.View entering={FadeInUp.delay(delay).duration(500).springify()}>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedStyle}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value}`}
      >
        <View
          style={[
            styles.contactCard,
            {
              backgroundColor: isDark
                ? "rgba(20, 20, 26, 0.8)"
                : "rgba(255, 255, 255, 0.9)",
              borderColor: isDark
                ? "rgba(255, 255, 255, 0.06)"
                : "rgba(0, 0, 0, 0.04)",
            },
            Shadows.medium,
          ]}
        >
          {/* Gradient accent line */}
          <LinearGradient
            colors={gradient as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.contactAccent}
          />
          <View style={styles.contactBody}>
            <LinearGradient
              colors={gradient as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.contactIconCircle}
            >
              <Feather name={icon} size={18} color="#FFFFFF" />
            </LinearGradient>
            <View style={styles.contactTextWrap}>
              <ThemedText type="caption" style={{ color: theme.textTertiary }}>
                {label}
              </ThemedText>
              <ThemedText type="bodyMedium">{value}</ThemedText>
            </View>
            <View style={styles.contactArrow}>
              <Feather name="arrow-up-right" size={16} color={theme.textTertiary} />
            </View>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

// Value proposition card
function ValueCard({
  icon,
  title,
  description,
  color,
  index,
}: {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  description: string;
  color: string;
  index: number;
}) {
  const { isDark } = useTheme();

  return (
    <Animated.View
      entering={FadeInDown.delay(500 + index * 80).duration(400).springify()}
      style={styles.valueCard}
    >
      <View
        style={[
          styles.valueCardInner,
          {
            backgroundColor: isDark
              ? "rgba(20, 20, 26, 0.7)"
              : "rgba(255, 255, 255, 0.85)",
            borderColor: `${color}15`,
          },
        ]}
      >
        <LinearGradient
          colors={[color, `${color}CC`]}
          style={styles.valueIconCircle}
        >
          <Feather name={icon} size={20} color="#FFFFFF" />
        </LinearGradient>
        <ThemedText type="bodyMedium" style={{ marginTop: Spacing.sm }}>
          {title}
        </ThemedText>
        <ThemedText
          type="caption"
          style={{ color: isDark ? "#71717A" : "#94A3B8", marginTop: 2 }}
        >
          {description}
        </ThemedText>
      </View>
    </Animated.View>
  );
}

export default function MoreScreen() {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();

  // Animated logo pulse
  const logoPulse = useSharedValue(1);

  useEffect(() => {
    logoPulse.value = withRepeat(
      withSequence(
        withTiming(1.06, { duration: 2500, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoPulse.value }],
  }));

  const handleContact = useCallback(async (type: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      switch (type) {
        case "phone":
          await Linking.openURL("tel:+353857722564");
          break;
        case "email":
          await Linking.openURL("mailto:hello@evolvai.ie");
          break;
        case "website":
          await Linking.openURL("https://evolvai.ie");
          break;
        case "whatsapp":
          await Linking.openURL("https://wa.me/353857722564");
          break;
      }
    } catch {
      Alert.alert("Error", "Could not open the link. Please try again.");
    }
  }, []);

  return (
    <AnimatedBackground variant="subtle">
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.lg,
          paddingBottom: tabBarHeight + Spacing["4xl"],
          paddingHorizontal: Spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(600).springify()}
          style={styles.header}
        >
          {/* Animated logo mark */}
          <Animated.View style={[styles.logoContainer, logoStyle]}>
            <LinearGradient
              colors={Gradients.primaryButton as [string, string, ...string[]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.logoMark, Shadows.glow]}
            >
              <ThemedText
                type="h2"
                style={{ color: "#FFFFFF", fontWeight: "800", letterSpacing: -1 }}
              >
                E
              </ThemedText>
            </LinearGradient>
          </Animated.View>

          <ThemedText type="h2" style={styles.brandTitle}>
            EvolvAi
          </ThemedText>
          <ThemedText
            type="body"
            style={[styles.tagline, { color: theme.textSecondary }]}
          >
            Beautiful websites & booking systems{"\n"}for Irish businesses
          </ThemedText>
        </Animated.View>

        {/* Contact Section */}
        <View style={styles.section}>
          <Animated.View entering={FadeInDown.delay(200).duration(400)}>
            <ThemedText
              type="overline"
              style={[styles.sectionLabel, { color: BrandColors.purple }]}
            >
              GET IN TOUCH
            </ThemedText>
          </Animated.View>

          <View style={styles.contactGrid}>
            <ContactCard
              icon="phone"
              gradient={["#A855F7", "#7C3AED"]}
              label="Call Us"
              value="+353 85 772 2564"
              onPress={() => handleContact("phone")}
              delay={250}
            />
            <ContactCard
              icon="mail"
              gradient={["#60A5FA", "#3B82F6"]}
              label="Email"
              value="hello@evolvai.ie"
              onPress={() => handleContact("email")}
              delay={300}
            />
            <ContactCard
              icon="globe"
              gradient={["#22D3EE", "#06B6D4"]}
              label="Website"
              value="evolvai.ie"
              onPress={() => handleContact("website")}
              delay={350}
            />
            <ContactCard
              icon="message-circle"
              gradient={["#34D399", "#10B981"]}
              label="WhatsApp"
              value="Send us a message"
              onPress={() => handleContact("whatsapp")}
              delay={400}
            />
          </View>
        </View>

        {/* Why EvolvAi Values */}
        <View style={styles.section}>
          <Animated.View entering={FadeInDown.delay(450).duration(400)}>
            <ThemedText
              type="overline"
              style={[styles.sectionLabel, { color: BrandColors.blue }]}
            >
              WHY CHOOSE US
            </ThemedText>
          </Animated.View>

          <View style={styles.valueGrid}>
            <ValueCard
              icon="zap"
              title="7-Day Delivery"
              description="Lightning fast"
              color={BrandColors.purple}
              index={0}
            />
            <ValueCard
              icon="shield"
              title="GDPR Ready"
              description="Fully compliant"
              color={BrandColors.blue}
              index={1}
            />
            <ValueCard
              icon="headphones"
              title="24/7 Support"
              description="Always here"
              color={BrandColors.cyan}
              index={2}
            />
            <ValueCard
              icon="map-pin"
              title="Cork, Ireland"
              description="Local team"
              color={BrandColors.magenta}
              index={3}
            />
          </View>
        </View>

        {/* Location CTA */}
        <Animated.View entering={FadeInUp.delay(700).duration(500)}>
          <GlassCard intensity="strong" neonBorder glowColor={BrandColors.purple} style={styles.ctaCard}>
            <View style={styles.ctaContent}>
              <View style={styles.ctaIconRow}>
                <Feather name="heart" size={20} color={BrandColors.purple} />
              </View>
              <ThemedText type="h4" style={{ textAlign: "center", marginBottom: Spacing.xs }}>
                Made with care in Cork
              </ThemedText>
              <ThemedText
                type="small"
                style={{ color: theme.textSecondary, textAlign: "center", marginBottom: Spacing.lg }}
              >
                Proudly serving businesses across Ireland
              </ThemedText>
              <GradientButton
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  navigation.navigate("DemoRequest");
                }}
                icon="arrow-right"
                size="medium"
                fullWidth
              >
                Start a Conversation
              </GradientButton>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Settings Link */}
        <Animated.View entering={FadeInUp.delay(800).duration(400)}>
          <GlassCard
            intensity="light"
            style={styles.settingsCard}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              navigation.navigate("Settings");
            }}
          >
            <View style={styles.settingsRow}>
              <LinearGradient
                colors={["rgba(124, 58, 237, 0.15)", "rgba(124, 58, 237, 0.05)"]}
                style={styles.settingsIcon}
              >
                <Feather name="settings" size={18} color={BrandColors.purple} />
              </LinearGradient>
              <ThemedText type="bodyMedium" style={{ flex: 1 }}>
                Settings
              </ThemedText>
              <Feather name="chevron-right" size={18} color={theme.textTertiary} />
            </View>
          </GlassCard>
        </Animated.View>

        {/* Footer */}
        <Animated.View entering={FadeInUp.delay(900).duration(400)} style={styles.footer}>
          <ThemedText type="caption" style={{ color: theme.textTertiary }}>
            EvolvAi v1.0.0
          </ThemedText>
        </Animated.View>
      </ScrollView>
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  // Header
  header: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  logoContainer: {
    marginBottom: Spacing.lg,
  },
  logoMark: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  brandTitle: {
    marginBottom: Spacing.xs,
    textAlign: "center",
  },
  tagline: {
    textAlign: "center",
    lineHeight: 24,
  },
  // Sections
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionLabel: {
    marginLeft: Spacing.xs,
    marginBottom: Spacing.md,
  },
  // Contact
  contactGrid: {
    gap: Spacing.sm,
  },
  contactCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: "hidden",
    flexDirection: "row",
  },
  contactAccent: {
    width: 3,
  },
  contactBody: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    gap: Spacing.md,
  },
  contactIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  contactTextWrap: {
    flex: 1,
    gap: 1,
  },
  contactArrow: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(124, 58, 237, 0.06)",
  },
  // Value grid
  valueGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  valueCard: {
    width: (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.sm) / 2,
  },
  valueCardInner: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    alignItems: "flex-start",
  },
  valueIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  // CTA
  ctaCard: {
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  ctaContent: {
    alignItems: "center",
  },
  ctaIconRow: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(124, 58, 237, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  // Settings
  settingsCard: {
    padding: 0,
    overflow: "hidden",
    marginBottom: Spacing.md,
  },
  settingsRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    gap: Spacing.md,
  },
  settingsIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  // Footer
  footer: {
    alignItems: "center",
    marginTop: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
});

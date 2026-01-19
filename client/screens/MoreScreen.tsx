import React from "react";
import { View, StyleSheet, ScrollView, Image, Linking, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, {
  FadeInDown,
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
  BorderRadius,
  BrandColors,
  Shadows,
  AnimationConfig,
  Gradients,
} from "@/constants/theme";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Premium Contact Row
function ContactRow({
  icon,
  title,
  value,
  type,
  delay = 0,
}: {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  value: string;
  type: "phone" | "email" | "web";
  delay?: number;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const handlePress = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    let url = "";
    switch (type) {
      case "phone":
        url = `tel:${value.replace(/\s/g, "")}`;
        break;
      case "email":
        url = `mailto:${value}`;
        break;
      case "web":
        url = value.startsWith("http") ? value : `https://${value}`;
        break;
    }
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error("Failed to open URL:", error);
    }
  };

  const handlePressIn = () => {
    scale.value = withSpring(0.98, AnimationConfig.springResponsive);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const colors = {
    phone: BrandColors.purple,
    email: BrandColors.blue,
    web: BrandColors.cyan,
  };
  const color = colors[type];

  return (
    <Animated.View entering={FadeInDown.delay(delay).duration(500)}>
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedStyle}
      >
        <View
          style={[
            styles.contactRow,
            {
              backgroundColor: isDark
                ? "rgba(26, 27, 31, 0.6)"
                : "rgba(255, 255, 255, 0.8)",
              borderColor: `${color}20`,
            },
          ]}
        >
          <View style={[styles.contactIcon, { backgroundColor: `${color}15` }]}>
            <Feather name={icon} size={20} color={color} />
          </View>
          <View style={styles.contactText}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {title}
            </ThemedText>
            <ThemedText type="bodyMedium">{value}</ThemedText>
          </View>
          <Feather name="external-link" size={16} color={theme.textTertiary} />
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

export default function MoreScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();

  return (
    <AnimatedBackground variant="subtle">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          style={styles.header}
        >
          <Image
            source={require("../../assets/images/evolvai-full-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <ThemedText
            type="body"
            style={[styles.tagline, { color: theme.textSecondary }]}
          >
            Websites and booking systems,{"\n"}live in days not months.
          </ThemedText>
        </Animated.View>

        {/* Contact Section */}
        <View style={styles.section}>
          <ThemedText type="overline" style={{ color: BrandColors.purple, marginBottom: Spacing.md }}>
            GET IN TOUCH
          </ThemedText>
          <ContactRow
            icon="phone"
            title="Call Us"
            value="+353 877 403 090"
            type="phone"
            delay={200}
          />
          <ContactRow
            icon="mail"
            title="Email"
            value="sam@evolvai.ie"
            type="email"
            delay={250}
          />
          <ContactRow
            icon="globe"
            title="Website"
            value="www.evolvai.ie"
            type="web"
            delay={300}
          />
        </View>

        {/* About Section */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(500)}
          style={styles.section}
        >
          <ThemedText type="overline" style={{ color: BrandColors.blue, marginBottom: Spacing.md }}>
            ABOUT EVOLVAI
          </ThemedText>
          <GlassCard intensity="medium" style={styles.aboutCard}>
            <View style={styles.aboutContent}>
              <ThemedText
                type="body"
                style={[styles.aboutText, { color: theme.textSecondary }]}
              >
                EvolvAi helps Irish businesses get professional websites and booking systems live fast. We focus on real results for real businesses — from dog daycares to CVRT centres, dance schools to groundworks companies.
              </ThemedText>

              <View style={styles.statsContainer}>
                <View style={styles.statBlock}>
                  <LinearGradient
                    colors={[`${BrandColors.purple}20`, `${BrandColors.purple}05`]}
                    style={styles.statGradient}
                  >
                    <ThemedText type="h2" style={{ color: BrandColors.purple }}>
                      7
                    </ThemedText>
                    <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                      Days Average
                    </ThemedText>
                  </LinearGradient>
                </View>
                <View style={styles.statBlock}>
                  <LinearGradient
                    colors={[`${BrandColors.blue}20`, `${BrandColors.blue}05`]}
                    style={styles.statGradient}
                  >
                    <ThemedText type="h2" style={{ color: BrandColors.blue }}>
                      100%
                    </ThemedText>
                    <ThemedText type="caption" style={{ color: theme.textSecondary }}>
                      Satisfaction
                    </ThemedText>
                  </LinearGradient>
                </View>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Location Section */}
        <Animated.View
          entering={FadeInDown.delay(500).duration(500)}
          style={styles.section}
        >
          <ThemedText type="overline" style={{ color: BrandColors.cyan, marginBottom: Spacing.md }}>
            LOCATION
          </ThemedText>
          <GlassCard intensity="light" style={styles.locationCard}>
            <View style={styles.locationContent}>
              <View style={[styles.locationIconContainer, { backgroundColor: `${BrandColors.cyan}15` }]}>
                <Feather name="map-pin" size={24} color={BrandColors.cyan} />
              </View>
              <View>
                <ThemedText type="h4">Cork, Ireland</ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Serving businesses across Ireland
                </ThemedText>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Footer */}
        <Animated.View
          entering={FadeInDown.delay(600).duration(500)}
          style={styles.footer}
        >
          <View style={[styles.footerDivider, { backgroundColor: theme.border }]} />
          <ThemedText
            type="caption"
            style={[styles.version, { color: theme.textTertiary }]}
          >
            EvolvAi App v1.0.0
          </ThemedText>
          <ThemedText
            type="caption"
            style={[styles.copyright, { color: theme.textTertiary }]}
          >
            Made with ❤️ in Cork
          </ThemedText>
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
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  logo: {
    width: 140,
    height: 44,
    marginBottom: Spacing.md,
  },
  tagline: {
    textAlign: "center",
    lineHeight: 22,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  contactIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  contactText: {
    flex: 1,
  },
  aboutCard: {
    padding: 0,
  },
  aboutContent: {
    padding: Spacing.xl,
  },
  aboutText: {
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  statsContainer: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  statBlock: {
    flex: 1,
  },
  statGradient: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
  },
  locationCard: {
    padding: 0,
  },
  locationContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
  },
  locationIconContainer: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.lg,
  },
  footer: {
    alignItems: "center",
    marginTop: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  footerDivider: {
    width: 40,
    height: 2,
    borderRadius: 1,
    marginBottom: Spacing.lg,
  },
  version: {
    marginBottom: Spacing.xs,
  },
  copyright: {},
});

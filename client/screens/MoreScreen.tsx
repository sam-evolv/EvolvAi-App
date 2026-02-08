import React, { useCallback } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  Pressable,
  Alert,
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

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Contact action row
function ContactRow({
  icon,
  iconColor,
  label,
  value,
  onPress,
}: {
  icon: keyof typeof Feather.glyphMap;
  iconColor: string;
  label: string;
  value: string;
  onPress: () => void;
}) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.97, AnimationConfig.springResponsive);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.contactRow, animatedStyle]}
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${value}`}
    >
      <View style={[styles.contactIcon, { backgroundColor: `${iconColor}12` }]}>
        <Feather name={icon} size={18} color={iconColor} />
      </View>
      <View style={styles.contactTextWrap}>
        <ThemedText type="small" style={{ color: theme.textTertiary }}>
          {label}
        </ThemedText>
        <ThemedText type="bodyMedium">{value}</ThemedText>
      </View>
      <Feather name="chevron-right" size={18} color={theme.textTertiary} />
    </AnimatedPressable>
  );
}

export default function MoreScreen() {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark } = useTheme();

  const handleContact = useCallback(
    async (type: string) => {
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
    },
    []
  );

  return (
    <AnimatedBackground variant="subtle">
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with branding */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          style={styles.header}
        >
          <View style={styles.brandRow}>
            <Image
              source={require("../../assets/images/evolvai-full-logo.png")}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <ThemedText type="body" style={[styles.tagline, { color: theme.textSecondary }]}>
            Beautiful websites & booking systems for Irish businesses, live in 7 days.
          </ThemedText>
        </Animated.View>

        {/* Contact Section */}
        <Animated.View entering={FadeInUp.delay(200).duration(500)}>
          <ThemedText type="overline" style={[styles.sectionLabel, { color: BrandColors.purple }]}>
            GET IN TOUCH
          </ThemedText>

          <GlassCard intensity="light" style={styles.contactCard}>
            <ContactRow
              icon="phone"
              iconColor={BrandColors.purple}
              label="Call Us"
              value="+353 85 772 2564"
              onPress={() => handleContact("phone")}
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <ContactRow
              icon="mail"
              iconColor={BrandColors.blue}
              label="Email"
              value="hello@evolvai.ie"
              onPress={() => handleContact("email")}
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <ContactRow
              icon="globe"
              iconColor={BrandColors.cyan}
              label="Website"
              value="evolvai.ie"
              onPress={() => handleContact("website")}
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <ContactRow
              icon="message-circle"
              iconColor="#25D366"
              label="WhatsApp"
              value="Send us a message"
              onPress={() => handleContact("whatsapp")}
            />
          </GlassCard>
        </Animated.View>

        {/* About Section */}
        <Animated.View entering={FadeInUp.delay(300).duration(500)}>
          <ThemedText type="overline" style={[styles.sectionLabel, { color: BrandColors.blue }]}>
            ABOUT US
          </ThemedText>

          <GlassCard intensity="light" style={styles.aboutCard}>
            <ThemedText type="h4" style={styles.aboutTitle}>
              Why EvolvAi?
            </ThemedText>
            <ThemedText type="body" style={[styles.aboutText, { color: theme.textSecondary }]}>
              We're a Cork-based team that believes every Irish business deserves a stunning
              online presence. We combine cutting-edge design with smart booking technology
              to get you live in just 7 days.
            </ThemedText>

            <View style={styles.valueGrid}>
              {[
                { icon: "zap" as const, label: "Fast Delivery", color: BrandColors.purple },
                { icon: "shield" as const, label: "GDPR Compliant", color: BrandColors.blue },
                { icon: "headphones" as const, label: "24/7 Support", color: BrandColors.cyan },
                { icon: "map-pin" as const, label: "Cork, Ireland", color: BrandColors.magenta },
              ].map((item, index) => (
                <View key={item.label} style={styles.valueItem}>
                  <View style={[styles.valueIcon, { backgroundColor: `${item.color}12` }]}>
                    <Feather name={item.icon} size={18} color={item.color} />
                  </View>
                  <ThemedText type="small" style={{ fontWeight: "600" }}>
                    {item.label}
                  </ThemedText>
                </View>
              ))}
            </View>
          </GlassCard>
        </Animated.View>

        {/* Location Section */}
        <Animated.View entering={FadeInUp.delay(400).duration(500)}>
          <ThemedText type="overline" style={[styles.sectionLabel, { color: BrandColors.cyan }]}>
            LOCATION
          </ThemedText>

          <GlassCard intensity="light" style={styles.locationCard}>
            <View style={styles.locationRow}>
              <View style={[styles.locationIcon, { backgroundColor: `${BrandColors.cyan}12` }]}>
                <Feather name="map-pin" size={20} color={BrandColors.cyan} />
              </View>
              <View style={styles.locationTextWrap}>
                <ThemedText type="bodyMedium">Cork, Ireland</ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Serving businesses across Ireland
                </ThemedText>
              </View>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Settings link */}
        <Animated.View entering={FadeInUp.delay(500).duration(500)}>
          <GlassCard
            intensity="light"
            style={styles.settingsCard}
            onPress={() => navigation.navigate("Settings")}
          >
            <View style={styles.settingsRow}>
              <View style={[styles.settingsIcon, { backgroundColor: `${BrandColors.purple}12` }]}>
                <Feather name="settings" size={18} color={BrandColors.purple} />
              </View>
              <ThemedText type="bodyMedium" style={{ flex: 1 }}>
                Settings
              </ThemedText>
              <Feather name="chevron-right" size={18} color={theme.textTertiary} />
            </View>
          </GlassCard>
        </Animated.View>

        {/* Footer */}
        <Animated.View
          entering={FadeInUp.delay(600).duration(500)}
          style={styles.footer}
        >
          <ThemedText type="caption" style={{ color: theme.textTertiary, textAlign: "center" }}>
            Made with care in Ireland
          </ThemedText>
          <ThemedText type="caption" style={{ color: theme.textTertiary, textAlign: "center" }}>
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
  header: {
    marginBottom: Spacing["2xl"],
    alignItems: "center",
  },
  brandRow: {
    marginBottom: Spacing.md,
  },
  logo: {
    width: 160,
    height: 48,
  },
  tagline: {
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 300,
  },
  sectionLabel: {
    marginLeft: Spacing.xs,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  // Contact
  contactCard: {
    padding: 0,
    overflow: "hidden",
    marginBottom: Spacing.md,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    gap: Spacing.md,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  contactTextWrap: {
    flex: 1,
    gap: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: Spacing.md + 40 + Spacing.md,
  },
  // About
  aboutCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  aboutTitle: {
    marginBottom: Spacing.sm,
  },
  aboutText: {
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  valueGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  valueItem: {
    width: "46%",
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  valueIcon: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  // Location
  locationCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  locationIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  locationTextWrap: {
    flex: 1,
    gap: 2,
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
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  // Footer
  footer: {
    alignItems: "center",
    marginTop: Spacing.xl,
    gap: Spacing.xs,
  },
});

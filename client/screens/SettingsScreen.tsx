import React, { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
  Alert,
  Linking,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as WebBrowser from "expo-web-browser";
import Constants from "expo-constants";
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
  AnimationConfig,
} from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { resetOnboarding } from "@/screens/OnboardingScreen";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const APP_VERSION = Constants.expoConfig?.version || "1.0.0";
const BUILD_NUMBER = Constants.expoConfig?.ios?.buildNumber || "1";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { theme, isDark, toggleTheme } = useTheme();

  // Settings state
  const [notifications, setNotifications] = useState(true);
  const [haptics, setHaptics] = useState(true);

  const handleToggleNotifications = useCallback((value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setNotifications(value);
  }, []);

  const handleToggleHaptics = useCallback((value: boolean) => {
    if (value) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    setHaptics(value);
  }, []);

  const handleToggleTheme = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleTheme();
  }, [toggleTheme]);

  const handleOpenURL = useCallback(async (url: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      await WebBrowser.openBrowserAsync(url);
    } catch (error) {
      Alert.alert("Error", "Could not open the link. Please try again.");
    }
  }, []);

  const handleContact = useCallback(async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      await Linking.openURL("mailto:hello@evolvai.ie");
    } catch (error) {
      Alert.alert("Error", "Could not open email client.");
    }
  }, []);

  const handleResetOnboarding = useCallback(async () => {
    Alert.alert(
      "Reset Onboarding",
      "This will show the onboarding screens again next time you open the app. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            await resetOnboarding();
            Alert.alert("Done", "Onboarding will appear next time you open the app.");
          },
        },
      ]
    );
  }, []);

  return (
    <AnimatedBackground variant="subtle">
      <ScrollView
        style={styles.container}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + Spacing.lg, paddingBottom: insets.bottom + Spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(500)}
          style={styles.header}
        >
          <View style={styles.headerRow}>
            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.closeButton}
              accessibilityLabel="Close settings"
              accessibilityRole="button"
            >
              <Feather name="x" size={24} color={theme.text} />
            </Pressable>
            <ThemedText type="h3">Settings</ThemedText>
            <View style={{ width: 44 }} />
          </View>
        </Animated.View>

        {/* Appearance Section */}
        <Animated.View entering={FadeInUp.delay(200).duration(500)}>
          <ThemedText type="overline" style={[styles.sectionLabel, { color: theme.textTertiary }]}>
            APPEARANCE
          </ThemedText>
          <GlassCard intensity="light" style={styles.settingsCard}>
            <SettingsRow
              icon="moon"
              iconColor={BrandColors.purple}
              title="Dark Mode"
              subtitle={isDark ? "On" : "Off"}
              rightElement={
                <Switch
                  value={isDark}
                  onValueChange={handleToggleTheme}
                  trackColor={{ false: theme.border, true: BrandColors.purple }}
                  thumbColor="#FFFFFF"
                  accessibilityLabel="Toggle dark mode"
                />
              }
            />
          </GlassCard>
        </Animated.View>

        {/* Preferences Section */}
        <Animated.View entering={FadeInUp.delay(300).duration(500)}>
          <ThemedText type="overline" style={[styles.sectionLabel, { color: theme.textTertiary }]}>
            PREFERENCES
          </ThemedText>
          <GlassCard intensity="light" style={styles.settingsCard}>
            <SettingsRow
              icon="bell"
              iconColor={BrandColors.blue}
              title="Notifications"
              subtitle={notifications ? "Enabled" : "Disabled"}
              rightElement={
                <Switch
                  value={notifications}
                  onValueChange={handleToggleNotifications}
                  trackColor={{ false: theme.border, true: BrandColors.blue }}
                  thumbColor="#FFFFFF"
                  accessibilityLabel="Toggle notifications"
                />
              }
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <SettingsRow
              icon="smartphone"
              iconColor={BrandColors.cyan}
              title="Haptic Feedback"
              subtitle={haptics ? "Enabled" : "Disabled"}
              rightElement={
                <Switch
                  value={haptics}
                  onValueChange={handleToggleHaptics}
                  trackColor={{ false: theme.border, true: BrandColors.cyan }}
                  thumbColor="#FFFFFF"
                  accessibilityLabel="Toggle haptic feedback"
                />
              }
            />
          </GlassCard>
        </Animated.View>

        {/* Support Section */}
        <Animated.View entering={FadeInUp.delay(400).duration(500)}>
          <ThemedText type="overline" style={[styles.sectionLabel, { color: theme.textTertiary }]}>
            SUPPORT
          </ThemedText>
          <GlassCard intensity="light" style={styles.settingsCard}>
            <SettingsRow
              icon="help-circle"
              iconColor={BrandColors.purple}
              title="Help Center"
              onPress={() => handleOpenURL("https://evolvai.ie/help")}
              showChevron
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <SettingsRow
              icon="mail"
              iconColor={BrandColors.blue}
              title="Contact Support"
              subtitle="hello@evolvai.ie"
              onPress={handleContact}
              showChevron
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <SettingsRow
              icon="message-square"
              iconColor={BrandColors.cyan}
              title="Send Feedback"
              onPress={() => handleOpenURL("https://evolvai.ie/feedback")}
              showChevron
            />
          </GlassCard>
        </Animated.View>

        {/* Legal Section */}
        <Animated.View entering={FadeInUp.delay(500).duration(500)}>
          <ThemedText type="overline" style={[styles.sectionLabel, { color: theme.textTertiary }]}>
            LEGAL
          </ThemedText>
          <GlassCard intensity="light" style={styles.settingsCard}>
            <SettingsRow
              icon="file-text"
              iconColor={BrandColors.purple}
              title="Terms of Service"
              onPress={() => handleOpenURL("https://evolvai.ie/terms")}
              showChevron
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <SettingsRow
              icon="shield"
              iconColor={BrandColors.blue}
              title="Privacy Policy"
              onPress={() => handleOpenURL("https://evolvai.ie/privacy")}
              showChevron
            />
          </GlassCard>
        </Animated.View>

        {/* Developer Section */}
        <Animated.View entering={FadeInUp.delay(600).duration(500)}>
          <ThemedText type="overline" style={[styles.sectionLabel, { color: theme.textTertiary }]}>
            DEVELOPER
          </ThemedText>
          <GlassCard intensity="light" style={styles.settingsCard}>
            <SettingsRow
              icon="refresh-cw"
              iconColor={BrandColors.magenta}
              title="Reset Onboarding"
              subtitle="Show intro screens again"
              onPress={handleResetOnboarding}
              showChevron
            />
          </GlassCard>
        </Animated.View>

        {/* App Info */}
        <Animated.View
          entering={FadeInUp.delay(700).duration(500)}
          style={styles.appInfo}
        >
          <ThemedText type="caption" style={{ color: theme.textTertiary }}>
            EvolvAi v{APP_VERSION} ({BUILD_NUMBER})
          </ThemedText>
          <ThemedText type="caption" style={{ color: theme.textTertiary }}>
            Made with ❤️ in Ireland
          </ThemedText>
        </Animated.View>
      </ScrollView>
    </AnimatedBackground>
  );
}

// Settings Row Component
function SettingsRow({
  icon,
  iconColor,
  title,
  subtitle,
  rightElement,
  onPress,
  showChevron,
}: {
  icon: keyof typeof Feather.glyphMap;
  iconColor: string;
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  onPress?: () => void;
  showChevron?: boolean;
}) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    if (onPress) {
      scale.value = withSpring(0.98, AnimationConfig.springResponsive);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, AnimationConfig.springResponsive);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const Container = onPress ? AnimatedPressable : Animated.View;

  return (
    <Container
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.settingsRow, animatedStyle]}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={`${title}${subtitle ? `, ${subtitle}` : ""}`}
    >
      <View style={[styles.settingsIcon, { backgroundColor: `${iconColor}15` }]}>
        <Feather name={icon} size={18} color={iconColor} />
      </View>
      <View style={styles.settingsContent}>
        <ThemedText type="bodyMedium">{title}</ThemedText>
        {subtitle && (
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {subtitle}
          </ThemedText>
        )}
      </View>
      {rightElement}
      {showChevron && !rightElement && (
        <Feather name="chevron-right" size={18} color={theme.textTertiary} />
      )}
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionLabel: {
    marginLeft: Spacing.sm,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  settingsCard: {
    padding: 0,
    overflow: "hidden",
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
  settingsContent: {
    flex: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: Spacing.md + 36 + Spacing.md,
  },
  appInfo: {
    alignItems: "center",
    marginTop: Spacing["2xl"],
    gap: Spacing.xs,
  },
});

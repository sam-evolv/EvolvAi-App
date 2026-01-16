import React from "react";
import { View, StyleSheet, ScrollView, Image, Dimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import Animated, {
  FadeInDown,
  FadeInUp,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { StatCard } from "@/components/StatCard";
import { JourneyCard } from "@/components/JourneyCard";
import { ModuleCard } from "@/components/ModuleCard";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BrandColors, BorderRadius } from "@/constants/theme";
import { bookingStackModules } from "@/constants/portfolio";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const journeySteps = [
  {
    step: 1,
    title: "You tell us your idea",
    description: "We'll shape your concept in one quick conversation.",
    icon: "message-circle" as const,
  },
  {
    step: 2,
    title: "We design and build fast",
    description: "Your custom site comes to life in days, not months.",
    icon: "code" as const,
  },
  {
    step: 3,
    title: "You're online and bookable",
    description: "Your customers can find you and book instantly.",
    icon: "globe" as const,
  },
  {
    step: 4,
    title: "You grow",
    description: "Real bookings, real growth, real results.",
    icon: "trending-up" as const,
  },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing["3xl"],
      }}
      showsVerticalScrollIndicator={false}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <Animated.View
        entering={FadeInDown.delay(100).duration(600)}
        style={styles.heroSection}
      >
        <Image
          source={require("../../assets/images/evolvai-full-logo.png")}
          style={styles.heroLogo}
          resizeMode="contain"
        />
        <ThemedText type="h2" style={styles.heroTitle}>
          Websites and Booking Systems
        </ThemedText>
        <View style={styles.heroSubtitleContainer}>
          <ThemedText
            type="h3"
            style={[styles.heroSubtitle, { color: BrandColors.purple }]}
          >
            Now in Days
          </ThemedText>
          <ThemedText type="h3" style={styles.heroSubtitle}>
            {" "}Not Months
          </ThemedText>
        </View>
        <ThemedText
          type="body"
          style={[styles.heroDescription, { color: theme.textSecondary }]}
        >
          Affordable, Custom, and Built for Real Businesses.
        </ThemedText>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(300).duration(600)}
        style={styles.statsSection}
      >
        <View style={styles.statsRow}>
          <StatCard
            icon="clock"
            value="7 days"
            label="Average time to go live"
            delay={400}
          />
          <View style={{ width: Spacing.md }} />
          <StatCard
            icon="check-circle"
            value="100%"
            label="Client satisfaction"
            delay={500}
          />
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(500).duration(600)}
        style={styles.section}
      >
        <ThemedText type="h3" style={styles.sectionTitle}>
          From Idea to Online
        </ThemedText>
        <ThemedText
          type="body"
          style={[styles.sectionSubtitle, { color: theme.textSecondary }]}
        >
          The journey from first message to live site
        </ThemedText>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(600).duration(600)}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.journeyScroll}
          decelerationRate="fast"
          snapToInterval={SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md + Spacing.md}
        >
          {journeySteps.map((step, index) => (
            <JourneyCard
              key={step.step}
              {...step}
              isLast={index === journeySteps.length - 1}
            />
          ))}
        </ScrollView>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(700).duration(600)}
        style={[styles.section, { marginTop: Spacing["3xl"] }]}
      >
        <ThemedText type="h3" style={styles.sectionTitle}>
          The Booking Stack
        </ThemedText>
        <ThemedText
          type="body"
          style={[styles.sectionSubtitle, { color: theme.textSecondary }]}
        >
          Six integrated modules powering your business
        </ThemedText>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(800).duration(600)}
        style={styles.modulesSection}
      >
        {bookingStackModules.map((module, index) => (
          <ModuleCard
            key={module.id}
            icon={module.icon as any}
            name={module.name}
            description={module.description}
            index={index}
          />
        ))}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroSection: {
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  heroLogo: {
    width: 160,
    height: 50,
    marginBottom: Spacing["2xl"],
  },
  heroTitle: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  heroSubtitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  heroSubtitle: {
    textAlign: "center",
  },
  heroDescription: {
    textAlign: "center",
    maxWidth: 280,
  },
  statsSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing["3xl"],
  },
  statsRow: {
    flexDirection: "row",
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    marginBottom: Spacing.xs,
  },
  sectionSubtitle: {
    marginBottom: Spacing.md,
  },
  journeyScroll: {
    paddingHorizontal: Spacing.lg,
  },
  modulesSection: {
    paddingHorizontal: Spacing.lg,
  },
});

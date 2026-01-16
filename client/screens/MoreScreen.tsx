import React from "react";
import { View, StyleSheet, ScrollView, Image, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import Animated, { FadeInDown } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ContactRow } from "@/components/ContactRow";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";

export default function MoreScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();

  return (
    <ThemedView style={styles.container}>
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
            Websites and booking systems, live in days not months.
          </ThemedText>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            Get in Touch
          </ThemedText>
          <ContactRow
            icon="phone"
            title="Call Us"
            value="+353 877403090"
            type="phone"
          />
          <ContactRow
            icon="mail"
            title="Email"
            value="sam@evolvai.ie"
            type="email"
          />
          <ContactRow
            icon="globe"
            title="Website"
            value="www.evolvai.ie"
            type="web"
          />
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(300).duration(500)}
          style={styles.section}
        >
          <ThemedText type="h4" style={styles.sectionTitle}>
            About EvolvAi
          </ThemedText>
          <View
            style={[
              styles.aboutCard,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.cardBorder,
              },
            ]}
          >
            <ThemedText
              type="body"
              style={[styles.aboutText, { color: theme.textSecondary }]}
            >
              EvolvAi helps Irish businesses get professional websites and booking systems live fast. We focus on real results for real businesses - from dog daycares to CVRT centres, dance schools to groundworks companies.
            </ThemedText>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <ThemedText type="h3" style={{ color: BrandColors.purple }}>
                  7
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Days average
                </ThemedText>
              </View>
              <View style={styles.statItem}>
                <ThemedText type="h3" style={{ color: BrandColors.blue }}>
                  100%
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Satisfaction
                </ThemedText>
              </View>
            </View>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(400).duration(500)}
          style={styles.section}
        >
          <ThemedText type="h4" style={styles.sectionTitle}>
            Location
          </ThemedText>
          <View
            style={[
              styles.locationCard,
              {
                backgroundColor: theme.backgroundDefault,
                borderColor: theme.cardBorder,
              },
            ]}
          >
            <View style={styles.locationIcon}>
              <ThemedText type="h3">Cork, Ireland</ThemedText>
            </View>
            <ThemedText
              type="body"
              style={{ color: theme.textSecondary }}
            >
              Serving businesses across Ireland
            </ThemedText>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(500).duration(500)}
          style={styles.footer}
        >
          <ThemedText
            type="small"
            style={[styles.version, { color: theme.textSecondary }]}
          >
            EvolvAi App v1.0.0
          </ThemedText>
          <ThemedText
            type="small"
            style={[styles.copyright, { color: theme.textSecondary }]}
          >
            Made with care in Cork
          </ThemedText>
        </Animated.View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
    maxWidth: 280,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  aboutCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
  },
  aboutText: {
    lineHeight: 24,
    marginBottom: Spacing.xl,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  locationCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    alignItems: "center",
  },
  locationIcon: {
    marginBottom: Spacing.sm,
  },
  footer: {
    alignItems: "center",
    marginTop: Spacing["3xl"],
    paddingTop: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  version: {
    marginBottom: Spacing.xs,
  },
  copyright: {},
});

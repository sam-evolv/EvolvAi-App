import React, { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  Modal,
  Pressable,
  Linking,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import Animated, {
  FadeIn,
  FadeInDown,
  SlideInRight,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { GradientButton } from "@/components/GradientButton";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { useTheme } from "@/hooks/useTheme";
import {
  Spacing,
  BorderRadius,
  BrandColors,
  Shadows,
  AnimationConfig,
} from "@/constants/theme";
import { portfolioProjects, Project } from "@/constants/portfolio";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md) / 2;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// Premium Project Card with 3D tilt effect
function PremiumProjectCard({
  project,
  onPress,
  index,
}: {
  project: Project;
  onPress: () => void;
  index: number;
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

  const colors = [
    BrandColors.purple,
    BrandColors.blue,
    BrandColors.cyan,
    BrandColors.magenta,
  ];
  const accentColor = colors[index % colors.length];

  return (
    <Animated.View
      entering={FadeInDown.delay(100 + index * 80).duration(500).springify()}
    >
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.cardContainer, animatedStyle]}
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: isDark
                ? "rgba(26, 27, 31, 0.8)"
                : "rgba(255, 255, 255, 0.9)",
              borderColor: `${accentColor}25`,
            },
            Shadows.medium,
          ]}
        >
          {/* Image with gradient overlay */}
          <View style={styles.imageContainer}>
            <Image
              source={project.image}
              style={styles.image}
              contentFit="cover"
              transition={300}
            />
            <LinearGradient
              colors={["transparent", isDark ? "rgba(26, 27, 31, 0.9)" : "rgba(255, 255, 255, 0.9)"]}
              style={styles.imageOverlay}
            />
            {/* Floating tag */}
            <View
              style={[
                styles.floatingTag,
                { backgroundColor: `${accentColor}20`, borderColor: `${accentColor}40` },
              ]}
            >
              <ThemedText
                type="caption"
                style={[styles.tagText, { color: accentColor }]}
                numberOfLines={1}
              >
                {project.tag}
              </ThemedText>
            </View>
          </View>

          {/* Content */}
          <View style={styles.cardContent}>
            <ThemedText type="bodyMedium" style={styles.projectName} numberOfLines={2}>
              {project.name}
            </ThemedText>

            <View style={styles.cardFooter}>
              <View style={[styles.iconBadge, { backgroundColor: `${accentColor}15` }]}>
                <Feather
                  name={project.icon as keyof typeof Feather.glyphMap}
                  size={14}
                  color={accentColor}
                />
              </View>
              <View style={[styles.arrowBadge, { backgroundColor: `${BrandColors.blue}15` }]}>
                <Feather name="arrow-up-right" size={14} color={BrandColors.blue} />
              </View>
            </View>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

// Premium Modal for project details
function ProjectDetailModal({
  project,
  visible,
  onClose,
}: {
  project: Project | null;
  visible: boolean;
  onClose: () => void;
}) {
  const { theme, isDark } = useTheme();

  const handleVisitSite = async () => {
    if (project) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      try {
        await Linking.openURL(project.url);
      } catch (error) {
        console.error("Failed to open URL:", error);
      }
    }
  };

  if (!project) return null;

  const colors = [BrandColors.purple, BrandColors.blue, BrandColors.cyan, BrandColors.magenta];
  const accentColor = colors[parseInt(project.id) % colors.length];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <ThemedView style={styles.modalContainer}>
        {/* Header */}
        <View style={styles.modalHeader}>
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeButton,
              {
                backgroundColor: isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)",
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <Feather name="x" size={22} color={theme.text} />
          </Pressable>
        </View>

        <Animated.ScrollView
          entering={FadeIn.duration(300)}
          style={styles.modalScroll}
          contentContainerStyle={styles.modalContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Image */}
          <View style={styles.modalImageContainer}>
            <Image
              source={project.image}
              style={styles.modalImage}
              contentFit="cover"
              transition={400}
            />
            <LinearGradient
              colors={["transparent", isDark ? "#0A0A0B" : "#FFFFFF"]}
              style={styles.modalImageGradient}
            />
          </View>

          {/* Content */}
          <View style={styles.modalBody}>
            {/* Tag */}
            <View
              style={[
                styles.modalTag,
                { backgroundColor: `${accentColor}15`, borderColor: `${accentColor}30` },
              ]}
            >
              <Feather
                name={project.icon as keyof typeof Feather.glyphMap}
                size={14}
                color={accentColor}
                style={{ marginRight: 6 }}
              />
              <ThemedText type="caption" style={{ color: accentColor, fontWeight: "600" }}>
                {project.tag}
              </ThemedText>
            </View>

            {/* Title */}
            <ThemedText type="h2" style={styles.modalTitle}>
              {project.name}
            </ThemedText>

            {/* Description */}
            <ThemedText
              type="body"
              style={[styles.modalDescription, { color: theme.textSecondary }]}
            >
              {project.summary}
            </ThemedText>

            {/* Features list */}
            <View style={styles.featuresSection}>
              <ThemedText type="overline" style={{ color: accentColor, marginBottom: Spacing.md }}>
                WHAT WE BUILT
              </ThemedText>
              {[
                "Custom responsive design",
                "Online booking system",
                "SEO optimization",
                "Mobile-first approach",
              ].map((feature, index) => (
                <Animated.View
                  key={feature}
                  entering={SlideInRight.delay(200 + index * 100).springify()}
                  style={styles.featureItem}
                >
                  <View style={[styles.featureIcon, { backgroundColor: `${accentColor}15` }]}>
                    <Feather name="check" size={14} color={accentColor} />
                  </View>
                  <ThemedText type="body" style={{ flex: 1 }}>
                    {feature}
                  </ThemedText>
                </Animated.View>
              ))}
            </View>

            {/* CTA */}
            <View style={styles.modalCTA}>
              <GradientButton
                onPress={handleVisitSite}
                icon="external-link"
                size="large"
                fullWidth
              >
                Visit Live Website
              </GradientButton>
            </View>
          </View>
        </Animated.ScrollView>
      </ThemedView>
    </Modal>
  );
}

export default function PortfolioScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleProjectPress = (project: Project) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedProject(project);
  };

  const renderItem = ({ item, index }: { item: Project; index: number }) => (
    <View style={[styles.cardWrapper, index % 2 === 0 ? styles.cardLeft : styles.cardRight]}>
      <PremiumProjectCard
        project={item}
        onPress={() => handleProjectPress(item)}
        index={index}
      />
    </View>
  );

  return (
    <AnimatedBackground variant="subtle">
      <FlatList
        data={portfolioProjects}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["3xl"],
          paddingHorizontal: Spacing.lg,
        }}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={BrandColors.purple}
          />
        }
        ListHeaderComponent={
          <Animated.View
            entering={FadeInDown.delay(50).duration(500)}
            style={styles.header}
          >
            <ThemedText type="overline" style={{ color: BrandColors.purple }}>
              PORTFOLIO
            </ThemedText>
            <ThemedText type="h2" style={styles.title}>
              Our Work
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.subtitle, { color: theme.textSecondary }]}
            >
              Real results for real Irish businesses
            </ThemedText>

            {/* Stats row */}
            <View style={[styles.statsRow, { borderColor: isDark ? "rgba(122, 60, 240, 0.15)" : "rgba(122, 60, 240, 0.1)" }]}>
              <View style={styles.statItem}>
                <ThemedText type="h3" style={{ color: BrandColors.purple }}>
                  {portfolioProjects.length}+
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Projects
                </ThemedText>
              </View>
              <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
              <View style={styles.statItem}>
                <ThemedText type="h3" style={{ color: BrandColors.blue }}>
                  100%
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Satisfaction
                </ThemedText>
              </View>
              <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
              <View style={styles.statItem}>
                <ThemedText type="h3" style={{ color: BrandColors.cyan }}>
                  7 Days
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Avg. Delivery
                </ThemedText>
              </View>
            </View>
          </Animated.View>
        }
      />

      <ProjectDetailModal
        project={selectedProject}
        visible={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </AnimatedBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    marginTop: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    marginBottom: Spacing.xl,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    backgroundColor: "rgba(122, 60, 240, 0.05)",
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
  },
  statItem: {
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    height: 32,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  cardWrapper: {},
  cardLeft: {},
  cardRight: {},
  cardContainer: {
    width: CARD_WIDTH,
  },
  card: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: "hidden",
  },
  imageContainer: {
    height: 110,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
  },
  floatingTag: {
    position: "absolute",
    top: Spacing.sm,
    left: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  tagText: {
    fontWeight: "600",
    fontSize: 10,
  },
  cardContent: {
    padding: Spacing.md,
  },
  projectName: {
    marginBottom: Spacing.sm,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  arrowBadge: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
  },
  // Modal styles
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  modalScroll: {
    flex: 1,
  },
  modalContent: {
    paddingBottom: Spacing["4xl"],
  },
  modalImageContainer: {
    height: 260,
    overflow: "hidden",
  },
  modalImage: {
    width: "100%",
    height: "100%",
  },
  modalImageGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  modalBody: {
    paddingHorizontal: Spacing.lg,
    marginTop: -Spacing.xl,
  },
  modalTag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  modalTitle: {
    marginBottom: Spacing.md,
  },
  modalDescription: {
    lineHeight: 26,
    marginBottom: Spacing.xl,
  },
  featuresSection: {
    marginBottom: Spacing.xl,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  featureIcon: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  modalCTA: {
    marginTop: Spacing.lg,
  },
});

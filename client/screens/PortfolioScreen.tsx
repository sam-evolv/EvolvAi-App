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
  FadeInUp,
  SlideInRight,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { GradientButton } from "@/components/GradientButton";
import { GlassCard } from "@/components/GlassCard";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { useTheme } from "@/hooks/useTheme";
import {
  Spacing,
  BorderRadius,
  BrandColors,
  Shadows,
  AnimationConfig,
  Gradients,
} from "@/constants/theme";
import { portfolioProjects, Project } from "@/constants/portfolio";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_WIDTH = (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.md) / 2;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ACCENT_COLORS = [
  BrandColors.purple,
  BrandColors.blue,
  BrandColors.cyan,
  BrandColors.magenta,
];

// Featured Project Card (first item, full width)
function FeaturedProjectCard({
  project,
  onPress,
}: {
  project: Project;
  onPress: () => void;
}) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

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

  return (
    <Animated.View entering={FadeInDown.delay(100).duration(600).springify()}>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.featuredContainer, animatedStyle]}
      >
        <View
          style={[
            styles.featuredCard,
            {
              backgroundColor: isDark
                ? "rgba(20, 20, 24, 0.8)"
                : "rgba(255, 255, 255, 0.9)",
              borderColor: `${BrandColors.purple}20`,
            },
            Shadows.large,
          ]}
        >
          <View style={styles.featuredImageContainer}>
            <Image
              source={project.image}
              style={styles.featuredImage}
              contentFit="cover"
              transition={400}
            />
            <LinearGradient
              colors={[
                "transparent",
                "transparent",
                isDark ? "rgba(20, 20, 24, 0.95)" : "rgba(255, 255, 255, 0.95)",
              ]}
              style={styles.featuredImageOverlay}
            />
            {/* Featured badge */}
            <View style={styles.featuredBadge}>
              <LinearGradient
                colors={Gradients.primaryButton as [string, string, ...string[]]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.featuredBadgeGradient}
              >
                <Feather name="star" size={12} color="#FFFFFF" style={{ marginRight: 4 }} />
                <ThemedText type="caption" style={{ color: "#FFFFFF", fontWeight: "700" }}>
                  FEATURED
                </ThemedText>
              </LinearGradient>
            </View>
          </View>

          <View style={styles.featuredContent}>
            <View style={styles.featuredTagRow}>
              <View
                style={[
                  styles.featuredTag,
                  { backgroundColor: `${BrandColors.purple}12`, borderColor: `${BrandColors.purple}25` },
                ]}
              >
                <Feather
                  name={project.icon as keyof typeof Feather.glyphMap}
                  size={12}
                  color={BrandColors.purple}
                  style={{ marginRight: 4 }}
                />
                <ThemedText type="caption" style={{ color: BrandColors.purple, fontWeight: "600" }}>
                  {project.tag}
                </ThemedText>
              </View>
            </View>
            <ThemedText type="h3" style={styles.featuredName}>
              {project.name}
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.featuredSummary, { color: theme.textSecondary }]}
              numberOfLines={2}
            >
              {project.summary}
            </ThemedText>
            <View style={styles.featuredAction}>
              <ThemedText type="bodyMedium" style={{ color: BrandColors.purple }}>
                View Project
              </ThemedText>
              <Feather name="arrow-right" size={16} color={BrandColors.purple} />
            </View>
          </View>
        </View>
      </AnimatedPressable>
    </Animated.View>
  );
}

// Premium Project Card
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

  const accentColor = ACCENT_COLORS[index % ACCENT_COLORS.length];

  return (
    <Animated.View
      entering={FadeInDown.delay(150 + index * 70).duration(500).springify()}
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
                ? "rgba(20, 20, 24, 0.8)"
                : "rgba(255, 255, 255, 0.9)",
              borderColor: `${accentColor}18`,
            },
            Shadows.medium,
          ]}
        >
          <View style={styles.imageContainer}>
            <Image
              source={project.image}
              style={styles.image}
              contentFit="cover"
              transition={300}
            />
            <LinearGradient
              colors={[
                "transparent",
                isDark ? "rgba(20, 20, 24, 0.9)" : "rgba(255, 255, 255, 0.9)",
              ]}
              style={styles.imageOverlay}
            />
            <View
              style={[
                styles.floatingTag,
                { backgroundColor: `${accentColor}18`, borderColor: `${accentColor}35` },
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

          <View style={styles.cardContent}>
            <ThemedText type="bodyMedium" style={styles.projectName} numberOfLines={2}>
              {project.name}
            </ThemedText>

            <View style={styles.cardFooter}>
              <View style={[styles.iconBadge, { backgroundColor: `${accentColor}12` }]}>
                <Feather
                  name={project.icon as keyof typeof Feather.glyphMap}
                  size={14}
                  color={accentColor}
                />
              </View>
              <View style={[styles.arrowBadge, { backgroundColor: `${BrandColors.purple}10` }]}>
                <Feather name="arrow-up-right" size={14} color={BrandColors.purple} />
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

  const accentColor = ACCENT_COLORS[parseInt(project.id) % ACCENT_COLORS.length];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <ThemedView style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeButton,
              {
                backgroundColor: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.04)",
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
          <View style={styles.modalImageContainer}>
            <Image
              source={project.image}
              style={styles.modalImage}
              contentFit="cover"
              transition={400}
            />
            <LinearGradient
              colors={["transparent", isDark ? "#08080A" : "#FFFFFF"]}
              style={styles.modalImageGradient}
            />
          </View>

          <View style={styles.modalBody}>
            <View
              style={[
                styles.modalTag,
                { backgroundColor: `${accentColor}12`, borderColor: `${accentColor}25` },
              ]}
            >
              <Feather
                name={project.icon as keyof typeof Feather.glyphMap}
                size={14}
                color={accentColor}
                style={{ marginRight: 6 }}
              />
              <ThemedText type="caption" style={{ color: accentColor, fontWeight: "700" }}>
                {project.tag}
              </ThemedText>
            </View>

            <ThemedText type="h2" style={styles.modalTitle}>
              {project.name}
            </ThemedText>

            <ThemedText
              type="body"
              style={[styles.modalDescription, { color: theme.textSecondary }]}
            >
              {project.summary}
            </ThemedText>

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
                  <View style={[styles.featureIcon, { backgroundColor: `${accentColor}12` }]}>
                    <Feather name="check" size={14} color={accentColor} />
                  </View>
                  <ThemedText type="body" style={{ flex: 1 }}>
                    {feature}
                  </ThemedText>
                </Animated.View>
              ))}
            </View>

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

  // First project is featured, rest are in grid
  const featuredProject = portfolioProjects[0];
  const gridProjects = portfolioProjects.slice(1);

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
        data={gridProjects}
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
          <View>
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
              <View
                style={[
                  styles.statsRow,
                  {
                    borderColor: isDark
                      ? "rgba(124, 58, 237, 0.12)"
                      : "rgba(124, 58, 237, 0.08)",
                  },
                ]}
              >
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

            {/* Featured project */}
            <FeaturedProjectCard
              project={featuredProject}
              onPress={() => handleProjectPress(featuredProject)}
            />

            <ThemedText
              type="overline"
              style={{
                color: theme.textTertiary,
                marginTop: Spacing.xl,
                marginBottom: Spacing.md,
              }}
            >
              ALL PROJECTS
            </ThemedText>
          </View>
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
    backgroundColor: "rgba(124, 58, 237, 0.04)",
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
  // Featured card
  featuredContainer: {
    marginBottom: Spacing.md,
  },
  featuredCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    overflow: "hidden",
  },
  featuredImageContainer: {
    height: 180,
    overflow: "hidden",
  },
  featuredImage: {
    width: "100%",
    height: "100%",
  },
  featuredImageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  featuredBadge: {
    position: "absolute",
    top: Spacing.md,
    right: Spacing.md,
  },
  featuredBadgeGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  featuredContent: {
    padding: Spacing.lg,
  },
  featuredTagRow: {
    flexDirection: "row",
    marginBottom: Spacing.sm,
  },
  featuredTag: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  featuredName: {
    marginBottom: Spacing.xs,
  },
  featuredSummary: {
    marginBottom: Spacing.md,
    lineHeight: 22,
  },
  featuredAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  // Grid cards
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
    height: 115,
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
  // Modal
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
    height: 280,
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
    height: 120,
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

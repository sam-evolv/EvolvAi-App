import React, { useState, useCallback } from "react";
import { View, StyleSheet, FlatList, RefreshControl, Modal, Pressable, Linking } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, BrandColors } from "@/constants/theme";
import { portfolioProjects, Project } from "@/constants/portfolio";

export default function PortfolioScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleProjectPress = (project: Project) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedProject(project);
  };

  const handleVisitSite = async () => {
    if (selectedProject) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      try {
        await Linking.openURL(selectedProject.url);
      } catch (error) {
        console.error("Failed to open URL:", error);
      }
    }
  };

  const renderItem = ({ item, index }: { item: Project; index: number }) => (
    <View style={[styles.cardWrapper, index % 2 === 0 ? styles.cardLeft : styles.cardRight]}>
      <ProjectCard
        project={item}
        onPress={() => handleProjectPress(item)}
        index={index}
      />
    </View>
  );

  return (
    <ThemedView style={styles.container}>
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
          <View style={styles.header}>
            <ThemedText type="h2" style={styles.title}>
              Our Work
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.subtitle, { color: theme.textSecondary }]}
            >
              Real results for real businesses
            </ThemedText>
          </View>
        }
      />

      <Modal
        visible={selectedProject !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setSelectedProject(null)}
      >
        {selectedProject ? (
          <ThemedView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Pressable
                onPress={() => setSelectedProject(null)}
                style={({ pressed }) => [
                  styles.closeButton,
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Feather name="x" size={24} color={theme.text} />
              </Pressable>
            </View>
            
            <Animated.ScrollView
              entering={FadeIn.duration(300)}
              style={styles.modalScroll}
              contentContainerStyle={styles.modalContent}
              showsVerticalScrollIndicator={false}
            >
              <Image
                source={selectedProject.image}
                style={styles.modalImage}
                contentFit="cover"
                transition={300}
              />
              
              <View style={styles.modalBody}>
                <View
                  style={[
                    styles.tagBadge,
                    { backgroundColor: `${BrandColors.purple}15` },
                  ]}
                >
                  <ThemedText
                    type="caption"
                    style={[styles.tagText, { color: BrandColors.purple }]}
                  >
                    {selectedProject.tag}
                  </ThemedText>
                </View>
                
                <ThemedText type="h2" style={styles.modalTitle}>
                  {selectedProject.name}
                </ThemedText>
                
                <ThemedText
                  type="body"
                  style={[styles.modalDescription, { color: theme.textSecondary }]}
                >
                  {selectedProject.summary}
                </ThemedText>
                
                <Button onPress={handleVisitSite} style={styles.visitButton}>
                  Visit Website
                </Button>
              </View>
            </Animated.ScrollView>
          </ThemedView>
        ) : null}
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.xs,
  },
  subtitle: {},
  row: {
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  cardWrapper: {},
  cardLeft: {},
  cardRight: {},
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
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
    paddingBottom: Spacing["3xl"],
  },
  modalImage: {
    width: "100%",
    height: 240,
    marginBottom: Spacing.xl,
  },
  modalBody: {
    paddingHorizontal: Spacing.lg,
  },
  tagBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  tagText: {
    fontWeight: "600",
  },
  modalTitle: {
    marginBottom: Spacing.md,
  },
  modalDescription: {
    marginBottom: Spacing["2xl"],
    lineHeight: 24,
  },
  visitButton: {
    marginTop: Spacing.md,
  },
});

import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import HomeStackNavigator from "@/navigation/HomeStackNavigator";
import PortfolioStackNavigator from "@/navigation/PortfolioStackNavigator";
import GetStartedStackNavigator from "@/navigation/GetStartedStackNavigator";
import MoreStackNavigator from "@/navigation/MoreStackNavigator";
import { useTheme } from "@/hooks/useTheme";
import { BrandColors, BorderRadius, Shadows, Spacing } from "@/constants/theme";

export type MainTabParamList = {
  HomeTab: undefined;
  PortfolioTab: undefined;
  GetStartedTab: undefined;
  MoreTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        tabBarActiveTintColor: BrandColors.purple,
        tabBarInactiveTintColor: isDark ? "#52525B" : "#94A3B8",
        tabBarStyle: {
          position: "absolute",
          bottom: Platform.OS === "ios" ? 0 : 0,
          left: 0,
          right: 0,
          backgroundColor: Platform.select({
            ios: "transparent",
            android: isDark ? "rgba(8, 8, 10, 0.95)" : "rgba(255, 255, 255, 0.95)",
          }),
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)",
          elevation: 0,
          height: Platform.OS === "ios" ? 88 : 64,
          paddingTop: 4,
        },
        tabBarBackground: () =>
          Platform.OS === "ios" ? (
            <BlurView
              intensity={isDark ? 80 : 90}
              tint={isDark ? "dark" : "light"}
              style={[
                StyleSheet.absoluteFill,
                {
                  borderTopWidth: StyleSheet.hairlineWidth,
                  borderTopColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.06)",
                },
              ]}
            />
          ) : null,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "600",
          letterSpacing: 0.2,
          marginTop: -2,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <View style={focused ? styles.activeIconWrap : undefined}>
              <Feather name="home" size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="PortfolioTab"
        component={PortfolioStackNavigator}
        options={{
          title: "Work",
          tabBarIcon: ({ color, focused }) => (
            <View style={focused ? styles.activeIconWrap : undefined}>
              <Feather name="grid" size={22} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="GetStartedTab"
        component={GetStartedStackNavigator}
        options={{
          title: "Start",
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.centerTabContainer}>
              <LinearGradient
                colors={
                  focused
                    ? (["#8B5CF6", "#7C3AED", "#6D28D9"] as [string, string, ...string[]])
                    : (["transparent", "transparent"] as [string, string])
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                  styles.centerIconContainer,
                  !focused && styles.centerIconInactive,
                  focused && Shadows.glow,
                ]}
              >
                <Feather
                  name="zap"
                  size={20}
                  color={focused ? "#FFFFFF" : color}
                />
              </LinearGradient>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="MoreTab"
        component={MoreStackNavigator}
        options={{
          title: "More",
          tabBarIcon: ({ color, focused }) => (
            <View style={focused ? styles.activeIconWrap : undefined}>
              <Feather name="menu" size={22} color={color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  activeIconWrap: {
    // subtle indicator for active state beyond color
  },
  centerTabContainer: {
    marginTop: -4,
  },
  centerIconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  centerIconInactive: {
    backgroundColor: "transparent",
  },
});

import React, { useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { Platform, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import HomeStackNavigator from "@/navigation/HomeStackNavigator";
import PortfolioStackNavigator from "@/navigation/PortfolioStackNavigator";
import GetStartedStackNavigator from "@/navigation/GetStartedStackNavigator";
import MoreStackNavigator from "@/navigation/MoreStackNavigator";
import { useTheme } from "@/hooks/useTheme";
import { BrandColors, Shadows } from "@/constants/theme";

export type MainTabParamList = {
  HomeTab: undefined;
  PortfolioTab: undefined;
  GetStartedTab: undefined;
  MoreTab: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

// ── Animated active dot indicator ────────────────────────────────────────────
function ActiveDot({ focused }: { focused: boolean }) {
  const scale = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(focused ? 1 : 0, {
      damping: 14,
      mass: 0.6,
      stiffness: 180,
    });
  }, [focused, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: scale.value,
  }));

  return (
    <Animated.View style={[styles.activeDot, animatedStyle]}>
      <LinearGradient
        colors={[BrandColors.purple, BrandColors.purpleLight] as [string, string]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.activeDotGradient}
      />
    </Animated.View>
  );
}

// ── Animated center "Start" button ───────────────────────────────────────────
function CenterButton({ focused }: { focused: boolean }) {
  const buttonScale = useSharedValue(1);

  useEffect(() => {
    buttonScale.value = withSpring(focused ? 1.1 : 1, {
      damping: 12,
      mass: 0.8,
      stiffness: 150,
    });
  }, [focused, buttonScale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  return (
    <View style={styles.centerTabContainer}>
      <Animated.View style={animatedStyle}>
        <LinearGradient
          colors={["#A855F7", "#7C3AED", "#6D28D9"] as [string, string, ...string[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.centerIconContainer, styles.centerGlow]}
        >
          <Feather name="zap" size={24} color="#FFFFFF" />
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

// ── Main navigator ───────────────────────────────────────────────────────────
export default function MainTabNavigator() {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();

  const tabBarHeight = Platform.OS === "ios" ? 72 : 64;

  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        tabBarActiveTintColor: BrandColors.purple,
        tabBarInactiveTintColor: isDark ? "#4A4A55" : "#9CA3AF",
        tabBarStyle: {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          marginHorizontal: 16,
          marginBottom: insets.bottom + 8,
          height: tabBarHeight,
          borderRadius: 28,
          backgroundColor: Platform.select({
            ios: "transparent",
            android: isDark
              ? "rgba(12, 12, 16, 0.85)"
              : "rgba(255, 255, 255, 0.85)",
          }),
          borderTopWidth: 0,
          borderWidth: 1,
          borderColor: isDark
            ? "rgba(255, 255, 255, 0.12)"
            : "rgba(0, 0, 0, 0.08)",
          paddingBottom: 0,
          paddingTop: 0,
          elevation: 0,
          ...Shadows.floating,
        },
        tabBarBackground: () =>
          Platform.OS === "ios" ? (
            <BlurView
              intensity={90}
              tint={isDark ? "dark" : "light"}
              style={[
                StyleSheet.absoluteFill,
                {
                  borderRadius: 28,
                  overflow: "hidden",
                  borderWidth: 1,
                  borderColor: isDark
                    ? "rgba(255, 255, 255, 0.12)"
                    : "rgba(0, 0, 0, 0.08)",
                },
              ]}
            />
          ) : null,
        tabBarLabelStyle: {
          fontSize: 11,
          letterSpacing: 0.2,
          marginTop: -2,
        },
        tabBarItemStyle: {
          paddingTop: 8,
          paddingBottom: 8,
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          title: "Home",
          tabBarLabelStyle: {
            fontSize: 11,
            letterSpacing: 0.2,
            marginTop: -2,
          },
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.iconColumn}>
              <Feather name="home" size={22} color={color} />
              <ActiveDot focused={focused} />
            </View>
          ),
          tabBarLabel: ({ focused }) => (
            <Animated.Text
              style={[
                styles.tabLabel,
                {
                  fontWeight: focused ? "700" : "500",
                  color: focused
                    ? BrandColors.purple
                    : isDark
                      ? "#4A4A55"
                      : "#9CA3AF",
                },
              ]}
            >
              Home
            </Animated.Text>
          ),
        }}
      />
      <Tab.Screen
        name="PortfolioTab"
        component={PortfolioStackNavigator}
        options={{
          title: "Work",
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.iconColumn}>
              <Feather name="grid" size={22} color={color} />
              <ActiveDot focused={focused} />
            </View>
          ),
          tabBarLabel: ({ focused }) => (
            <Animated.Text
              style={[
                styles.tabLabel,
                {
                  fontWeight: focused ? "700" : "500",
                  color: focused
                    ? BrandColors.purple
                    : isDark
                      ? "#4A4A55"
                      : "#9CA3AF",
                },
              ]}
            >
              Work
            </Animated.Text>
          ),
        }}
      />
      <Tab.Screen
        name="GetStartedTab"
        component={GetStartedStackNavigator}
        options={{
          title: "Start",
          tabBarIcon: ({ focused }) => <CenterButton focused={focused} />,
          tabBarLabel: ({ focused }) => (
            <Animated.Text
              style={[
                styles.tabLabel,
                {
                  fontWeight: focused ? "700" : "500",
                  color: focused
                    ? BrandColors.purple
                    : isDark
                      ? "#4A4A55"
                      : "#9CA3AF",
                  marginTop: -14,
                },
              ]}
            >
              Start
            </Animated.Text>
          ),
        }}
      />
      <Tab.Screen
        name="MoreTab"
        component={MoreStackNavigator}
        options={{
          title: "More",
          tabBarIcon: ({ color, focused }) => (
            <View style={styles.iconColumn}>
              <Feather name="menu" size={22} color={color} />
              <ActiveDot focused={focused} />
            </View>
          ),
          tabBarLabel: ({ focused }) => (
            <Animated.Text
              style={[
                styles.tabLabel,
                {
                  fontWeight: focused ? "700" : "500",
                  color: focused
                    ? BrandColors.purple
                    : isDark
                      ? "#4A4A55"
                      : "#9CA3AF",
                },
              ]}
            >
              More
            </Animated.Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // Icon wrapper that stacks icon + dot vertically
  iconColumn: {
    alignItems: "center",
    justifyContent: "center",
    height: 32,
  },

  // Active dot below standard tab icons
  activeDot: {
    marginTop: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  activeDotGradient: {
    width: "100%",
    height: "100%",
    borderRadius: 2,
  },

  // Center "Start" button
  centerTabContainer: {
    marginTop: -16,
    alignItems: "center",
    justifyContent: "center",
  },
  centerIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  centerGlow: {
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },

  // Tab label
  tabLabel: {
    fontSize: 11,
    letterSpacing: 0.2,
  },
});

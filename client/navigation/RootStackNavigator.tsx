import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainTabNavigator from "@/navigation/MainTabNavigator";
import DemoRequestScreen from "@/screens/DemoRequestScreen";
import PricingScreen from "@/screens/PricingScreen";
import AIPreviewScreen from "@/screens/AIPreviewScreen";
import ROICalculatorScreen from "@/screens/ROICalculatorScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type RootStackParamList = {
  Main: undefined;
  DemoRequest: undefined;
  Pricing: undefined;
  AIPreview: undefined;
  ROICalculator: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="DemoRequest"
        component={DemoRequestScreen}
        options={{
          headerTitle: "Request Demo",
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="Pricing"
        component={PricingScreen}
        options={{
          headerTitle: "Get Estimate",
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="AIPreview"
        component={AIPreviewScreen}
        options={{
          headerTitle: "AI Preview",
          headerShown: false,
          presentation: "fullScreenModal",
        }}
      />
      <Stack.Screen
        name="ROICalculator"
        component={ROICalculatorScreen}
        options={{
          headerTitle: "ROI Calculator",
          headerShown: false,
          presentation: "fullScreenModal",
        }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          headerTitle: "Settings",
          headerShown: false,
          presentation: "modal",
        }}
      />
    </Stack.Navigator>
  );
}

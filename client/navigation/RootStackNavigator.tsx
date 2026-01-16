import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import MainTabNavigator from "@/navigation/MainTabNavigator";
import DemoRequestScreen from "@/screens/DemoRequestScreen";
import PricingScreen from "@/screens/PricingScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type RootStackParamList = {
  Main: undefined;
  DemoRequest: undefined;
  Pricing: undefined;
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
    </Stack.Navigator>
  );
}

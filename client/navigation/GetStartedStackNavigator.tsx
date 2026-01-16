import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import GetStartedScreen from "@/screens/GetStartedScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type GetStartedStackParamList = {
  GetStarted: undefined;
};

const Stack = createNativeStackNavigator<GetStartedStackParamList>();

export default function GetStartedStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="GetStarted"
        component={GetStartedScreen}
        options={{
          headerTitle: "Get Started",
        }}
      />
    </Stack.Navigator>
  );
}

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import SplashScreen from "../screens/SplashScreen";
import SearchScreen from "../screens/SearchScreen";
import BusListScreen from "../screens/BusListScreen";
import ScheduleScreen from "../screens/ScheduleScreen";

export type RootStackParamList = {
  Splash: undefined;
  Search: undefined;
  BusList: { source: string; destination: string };
  Schedule: { busId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        {/* Splash → no header */}
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ headerShown: false }}
        />

        {/* Search → no header */}
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={{ headerShown: false }}
        />

        {/* BusList → custom header */}
        <Stack.Screen
          name="BusList"
          component={BusListScreen}
          options={{
            title: "Available Buses",
            headerStyle: { backgroundColor: "#e63946" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold", fontSize: 18 },
          }}
        />

        {/* Schedule → custom header */}
        <Stack.Screen
          name="Schedule"
          component={ScheduleScreen}
          options={{
            title: "Bus Schedule",
            headerStyle: { backgroundColor: "#e63946" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "600" },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
} 
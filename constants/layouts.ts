import type { NativeStackNavigationOptions } from "expo-router";
import { useMuzaloTheme } from "./tokens";

export function useStackScreenOptions(): NativeStackNavigationOptions {
  const muzaloTheme = useMuzaloTheme();
  return {
    headerLargeTitleEnabled: process.env.EXPO_OS === "ios",
    headerTitleStyle: {
      fontSize: 18,
      fontWeight: "bold",
      color: muzaloTheme.text,
    },
    headerLargeStyle: {
      backgroundColor: muzaloTheme.background,
    },
    headerLargeTitleStyle: {
      color: muzaloTheme.text,
      fontSize: 32,
    },
    navigationBarHidden: false,
    headerStyle: {
      backgroundColor: muzaloTheme.background,
    },
    headerTintColor: muzaloTheme.accent,
    statusBarStyle: muzaloTheme.dark ? "light" : "dark",

    headerShadowVisible: false,
  };
}

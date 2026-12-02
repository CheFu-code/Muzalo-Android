import { useMuzaloTheme } from "@/constants/tokens";
import { useStackScreenOptions } from "@/constants/layouts";
import { Stack } from "expo-router";
import React from "react";

const ArtistsScreenLayout = () => {
  const muzaloTheme = useMuzaloTheme();
  const StackScreenWithSearchBar = useStackScreenOptions();
  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: muzaloTheme.background },
        statusBarStyle: muzaloTheme.dark ? "light" : "dark",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          ...(StackScreenWithSearchBar || {}),
          headerTitle: "Artists",
          headerTitleAlign: "center",
        }}
      />
      <Stack.Screen name="[name]" options={{ headerShown: false }} />
    </Stack>
  );
};

export default ArtistsScreenLayout;

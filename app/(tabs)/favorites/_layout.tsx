import { useMuzaloTheme } from "@/constants/tokens";
import { useStackScreenOptions } from "@/constants/layouts";
import { Stack } from "expo-router";
import React from "react";
import { View } from "react-native";

const FavoritesScreenLayout = () => {
  const muzaloTheme = useMuzaloTheme();
  const StackScreenWithSearchBar = useStackScreenOptions();
  return (
    <View style={{ flex: 1, backgroundColor: muzaloTheme.background }}>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: muzaloTheme.background },
          statusBarStyle: muzaloTheme.dark ? "light" : "dark",
        }}
      >
        <Stack.Screen
          name="index"
          options={{ ...StackScreenWithSearchBar, headerTitle: "Favorites" }}
        />
      </Stack>
    </View>
  );
};

export default FavoritesScreenLayout;

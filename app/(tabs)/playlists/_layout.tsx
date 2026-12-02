import { useMuzaloTheme } from "@/constants/tokens";
import { useStackScreenOptions } from "@/constants/layouts";
import { Stack } from "expo-router";
import React from "react";
import { View } from "react-native";

const PlaylistsScreenLayout = () => {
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
          options={{
            ...(StackScreenWithSearchBar ?? {}),
            headerTitle: "Playlists",
            headerTitleAlign: "center",
          }}
        />
        <Stack.Screen
          name="[name]"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen name="create" options={{ headerShown: false }} />
      </Stack>
    </View>
  );
};

export default PlaylistsScreenLayout;

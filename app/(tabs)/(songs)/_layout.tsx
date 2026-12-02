import { useStackScreenOptions } from "@/constants/layouts";
import { useMuzaloTheme } from "@/constants/tokens";
import { Stack } from "expo-router";
import React from "react";
import { View } from "react-native";

const SongsScreenLayout = () => {
  const muzaloTheme = useMuzaloTheme();
  const headerOptions = useStackScreenOptions();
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
            ...headerOptions,
            headerTitle: "Your music",
            headerShown: true,
          }}
        />
      </Stack>
    </View>
  );
};

export default SongsScreenLayout;

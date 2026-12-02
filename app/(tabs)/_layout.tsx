import FloatingPlayer from "@/components/FloatingPlayer";
import { TAB_BAR_HEIGHT, useMuzaloTheme } from "@/constants/tokens";
import { NativeIcon as Ionicons } from "@/components/native-icon";
import { Tabs } from "expo-router";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabsNavigation = () => {
  const muzaloTheme = useMuzaloTheme();
  const insets = useSafeAreaInsets();
  return (
    <>
      <Tabs
        initialRouteName="(songs)"
        screenOptions={{
          tabBarActiveTintColor: muzaloTheme.accent,
          tabBarInactiveTintColor: muzaloTheme.muted,
          tabBarLabelStyle: { fontSize: 12, fontWeight: "600", marginTop: 2 },
          tabBarItemStyle: { paddingTop: 7 },
          headerShown: false,
          tabBarStyle: {
            position: "absolute",

            borderTopWidth: 1,
            borderTopColor: muzaloTheme.border,
            paddingBottom: insets.bottom,
            height: TAB_BAR_HEIGHT + insets.bottom,
            zIndex: 10,
            backgroundColor: muzaloTheme.background,
          },
        }}
      >
        <Tabs.Screen
          name="favorites"
          options={{
            title: "Favorites",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "heart" : "heart-outline"}
                size={22}
                color={color ?? muzaloTheme.muted}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="playlists"
          options={{
            title: "Playlists",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "albums" : "albums-outline"}
                size={22}
                color={color ?? muzaloTheme.muted}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="(songs)"
          options={{
            title: "Songs",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "musical-notes" : "musical-notes-outline"}
                size={22}
                color={color ?? muzaloTheme.muted}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="artists"
          options={{
            title: "Artists",
            tabBarIcon: ({ color, focused }) => (
              <Ionicons
                name={focused ? "people" : "people-outline"}
                size={22}
                color={color ?? muzaloTheme.muted}
              />
            ),
          }}
        />
      </Tabs>
      <FloatingPlayer />
    </>
  );
};

export default TabsNavigation;

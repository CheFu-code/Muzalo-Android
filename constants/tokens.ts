import { useColorScheme, useWindowDimensions } from "react-native";
import { useAppearance } from "./appearance";

// Explicit brand colors keep user-selected themes and animated styles consistent.
export const palettes = {
  dark: {
    dark: true,
    background: "#0C1114",
    surface: "#151D21",
    raised: "#202B30",
    border: "#34464E",
    controlBorder: "#5D767F",
    accent: "#80DECE",
    accentSoft: "#183431",
    onAccent: "#092522",
    text: "#F1F5F4",
    muted: "#A4B4B9",
    danger: "#FFB4AB",
    dangerSoft: "#402622",
    scrim: "rgba(0,0,0,0.72)",
  },
  light: {
    dark: false,
    background: "#F7F9F8",
    surface: "#FFFFFF",
    raised: "#E8EFEC",
    border: "#BDCDC7",
    controlBorder: "#6F8A80",
    accent: "#16695F",
    accentSoft: "#DFEFE9",
    onAccent: "#FFFFFF",
    text: "#142522",
    muted: "#516760",
    danger: "#A33228",
    dangerSoft: "#FCE9E5",
    scrim: "rgba(8,20,17,0.48)",
  },
};
export type MuzaloTheme = typeof palettes.dark;
export function useMuzaloTheme(): MuzaloTheme {
  const system = useColorScheme();
  const preference = useAppearance((state) => state.preference);
  return palettes[
    (preference === "system" ? system : preference) === "dark"
      ? "dark"
      : "light"
  ];
}
export const typeScale = {
  caption: 12,
  label: 13,
  secondary: 14,
  body: 16,
  subtitle: 18,
  title: 26,
  largeTitle: 32,
};
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  section: 24,
  page: 32,
};
export const radius = { artwork: 8, control: 10, surface: 12, sheet: 24 };
export const TAB_BAR_HEIGHT = 64;
export const MINI_PLAYER_HEIGHT = 76;
export function useMiniPlayerHeight() {
  const { fontScale } = useWindowDimensions();
  return MINI_PLAYER_HEIGHT + Math.max(0, fontScale - 1) * 40;
}
export function useColors() {
  const c = useMuzaloTheme();
  return {
    primary: c.accent,
    secondary: c.accent,
    background: c.background,
    foreground: c.surface,
    text: c.text,
    icon: c.text,
    textMuted: c.muted,
    maximumTrackTintColor: c.border,
    minimumTrackTintColor: c.accent,
  };
}
export const fontSize = { xs: 12, sm: 16, base: 20, lg: 24 };
export const screenPadding = { horizontal: 20 };

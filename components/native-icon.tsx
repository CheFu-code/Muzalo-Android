import type { ColorValue } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import type { ComponentProps } from "react";

type IconName = ComponentProps<typeof Ionicons>["name"];
type MaterialName = ComponentProps<typeof MaterialIcons>["name"];
const symbols: Partial<
  Record<IconName, [SymbolViewProps["name"], MaterialName]>
> = {
  "chevron-back": ["chevron.left", "arrow-back"],
  "chevron-down": ["chevron.down", "expand-more"],
  "chevron-forward": ["chevron.right", "chevron-right"],
  close: ["xmark", "close"],
  "close-circle": ["xmark.circle.fill", "cancel"],
  "search-outline": ["magnifyingglass", "search"],
  play: ["play.fill", "play-arrow"],
  pause: ["pause.fill", "pause"],
  "play-skip-back": ["backward.end.fill", "skip-previous"],
  "play-skip-forward": ["forward.end.fill", "skip-next"],
  shuffle: ["shuffle", "shuffle"],
  repeat: ["repeat", "repeat"],
  heart: ["heart.fill", "favorite"],
  "heart-outline": ["heart", "favorite-border"],
  albums: ["square.stack.fill", "library-music"],
  "albums-outline": ["square.stack", "library-music"],
  "musical-notes": ["music.note.list", "music-note"],
  "musical-notes-outline": ["music.note.list", "music-note"],
  people: ["person.2.fill", "people"],
  "people-outline": ["person.2", "people-outline"],
  "person-outline": ["person", "person-outline"],
  "settings-outline": ["gearshape", "settings"],
  "options-outline": ["slider.horizontal.3", "tune"],
  "list-outline": ["list.bullet", "queue-music"],
  "add-circle-outline": ["plus.circle", "add-circle-outline"],
  "add-outline": ["plus", "add"],
  "chatbox-ellipses-outline": ["quote.bubble", "lyrics"],
  "information-circle-outline": ["info.circle", "info-outline"],
  "download-outline": ["arrow.down.circle", "download"],
  "cloud-download-outline": ["icloud.and.arrow.down", "cloud-download"],
  "create-outline": ["square.and.pencil", "edit"],
  "volume-high-outline": ["speaker.wave.3", "volume-up"],
  "volume-mute-outline": ["speaker.slash", "volume-off"],
  "volume-medium": ["speaker.wave.2.fill", "volume-up"],
};

// Controls own the accessible name; their glyph is decorative.
export function NativeIcon({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconName;
  size?: number;
  color?: ColorValue;
  style?: ComponentProps<typeof Ionicons>["style"];
}) {
  const source = symbols[name];
  if (source && process.env.EXPO_OS === "ios") {
    return (
      <SymbolView
        accessible={false}
        name={source[0]}
        size={size}
        tintColor={color}
        style={{ width: size, height: size }}
      />
    );
  }
  if (source)
    return (
      <MaterialIcons
        accessible={false}
        name={source[1]}
        size={size}
        color={typeof color === "string" ? color : undefined}
        style={style}
      />
    );
  return (
    <Ionicons
      accessible={false}
      name={name}
      size={size}
      color={typeof color === "string" ? color : undefined}
      style={style}
    />
  );
}

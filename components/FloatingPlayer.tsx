import { Artwork } from "@/components/ui";
import {
    useMiniPlayerHeight,
    TAB_BAR_HEIGHT,
    useMuzaloTheme,
} from "@/constants/tokens";
import { usePlayerStore } from "@/tools/store/usePlayerStore";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
    PlayPauseButton,
    SkipToLastButton,
    SkipToNextButton,
} from "./PlayerControls";

const FloatingPlayer = () => {
    const MINI_PLAYER_HEIGHT = useMiniPlayerHeight();
    const muzaloTheme = useMuzaloTheme();
    const currentSong = usePlayerStore((s) => s.currentSong);
    const router = useRouter();
    const insets = useSafeAreaInsets();
    if (!currentSong) return null;

    return (
        <View
            style={{
                position: "absolute",
                left: Math.max(12, insets.left),
                right: Math.max(12, insets.right),
                maxWidth: 640,
                marginHorizontal: "auto",
                bottom: insets.bottom + TAB_BAR_HEIGHT + 8,
                height: MINI_PLAYER_HEIGHT,
                zIndex: 50,
                flexDirection: "row",
                alignItems: "center",
                padding: 10,
                borderRadius: 12,
                borderCurve: "continuous",
                borderWidth: 1,
                borderColor: muzaloTheme.border,
                backgroundColor: muzaloTheme.surface,
                boxShadow: muzaloTheme.dark
                    ? "0 4px 16px rgba(0,0,0,0.28)"
                    : "0 4px 16px rgba(16,40,32,0.10)",
            }}
        >
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Open player for ${currentSong.title || "current track"}`}
                onPress={() => router.navigate("/Playing")}
                style={({ pressed }) => ({
                    flex: 1,
                    minWidth: 0,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 10,
                    paddingRight: 6,
                    minHeight: 48,
                    opacity: pressed ? 0.65 : 1,
                })}
            >
                <Artwork uri={currentSong.coverArt} size={44} />
                <View style={{ flex: 1, minWidth: 0 }}>
                    <Text
                        numberOfLines={1}
                        style={{
                            color: muzaloTheme.text,
                            fontSize: 14,
                            fontWeight: "600",
                        }}
                    >
                        {currentSong.title || "Unknown title"}
                    </Text>
                    <Text
                        numberOfLines={1}
                        style={{
                            color: muzaloTheme.muted,
                            fontSize: 12,
                            marginTop: 3,
                        }}
                    >
                        {currentSong.artist || "Unknown artist"}
                    </Text>
                </View>
            </Pressable>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
                <SkipToLastButton
                    iconSize={16}
                    classNames="w-11 h-11 items-center justify-center"
                />
                <View
                    style={{
                        backgroundColor: muzaloTheme.accent,
                        borderRadius: 28,
                    }}
                >
                    <PlayPauseButton
                        iconSize={18}
                        color={muzaloTheme.onAccent}
                    />
                </View>
                <SkipToNextButton
                    iconSize={16}
                    classNames="w-11 h-11 items-center justify-center"
                />
            </View>
        </View>
    );
};

export default FloatingPlayer;

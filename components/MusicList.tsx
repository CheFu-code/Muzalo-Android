import TracksList from "@/components/TracksList";
import {
    useMiniPlayerHeight,
    TAB_BAR_HEIGHT,
    useMuzaloTheme,
} from "@/constants/tokens";
import {
    librarySortLabels,
    selectLibraryTracks,
} from "@/tools/libraryControls";
import { useLibraryPreferences } from "@/tools/store/useLibraryPreferences";
import { useLibraryStore } from "@/tools/store/useLibraryStore";
import { usePlayerStore } from "@/tools/store/usePlayerStore";
import { syncLibrary } from "@/tools/syncLibrary";
import { Song } from "@/types/types";
import { Ionicons } from "@expo/vector-icons";
import {
    Stack,
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from "expo-router";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { Alert, Linking, Text, TextInput, View } from "react-native";
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";
import LibraryControls from "./LibraryControls";
import { ActionButton, IconButton, SearchField } from "./ui";

interface Props {
    currentSong: Song | null;
}

const MusicList = ({ currentSong }: Props) => {
    const MINI_PLAYER_HEIGHT = useMiniPlayerHeight();
    const muzaloTheme = useMuzaloTheme();
    const router = useRouter();
    const files = usePlayerStore((s) => s.files);
    const preferences = useLibraryPreferences();
    const { scanning, access, canAskAgain, error } = useLibraryStore();
    const scan = () => {
        Alert.alert(
            "Allow access to your music?",
            "Muzalo needs audio access to find supported music already stored on this device. Your music files are not uploaded by the library scan.",
            [
                { text: "Not now", style: "cancel" },
                {
                    text: "Continue",
                    onPress: () =>
                        void syncLibrary({ requestPermission: true }),
                },
            ],
        );
    };
    const [search, setSearch] = useState("");
    const searchInput = useRef<React.ComponentRef<typeof TextInput>>(null);
    const consumedSearch = useRef<string | null>(null);
    const { focusSearch } = useLocalSearchParams<{ focusSearch?: string }>();
    useFocusEffect(
        useCallback(() => {
            if (!focusSearch || consumedSearch.current === focusSearch) return;
            const task = requestAnimationFrame(() => {
                searchInput.current?.focus();
                consumedSearch.current = focusSearch;
            });
            return () => cancelAnimationFrame(task);
        }, [focusSearch]),
    );
    const insets = useSafeAreaInsets();
    const filteredTracks = useMemo(() => {
        return selectLibraryTracks(files, preferences, search);
    }, [files, search, preferences]);
    const filtered =
        !!preferences.folder ||
        !!preferences.excludedFolders.length ||
        preferences.hideShort ||
        preferences.hideNonMusic;

    return (
        <SafeAreaView
            edges={["left", "right"]}
            style={{ flex: 1, backgroundColor: muzaloTheme.background }}
        >
            <Stack.Screen
                options={{
                    title: "Your music",
                    headerShown: true,
                    headerRight: () => (
                        <View style={{ flexDirection: "row", gap: 4 }}>
                            <LibraryControls songs={files} />
                            <IconButton
                                icon="settings-outline"
                                label="Settings and About"
                                onPress={() => router.push("/settings")}
                            />
                        </View>
                    ),
                }}
            />
            <View
                style={{
                    width: "100%",
                    maxWidth: 760,
                    alignSelf: "center",
                    paddingHorizontal: 20,
                    paddingTop: 12,
                    paddingBottom: 18,
                }}
            >
                <Text
                    numberOfLines={1}
                    style={{
                        color: muzaloTheme.muted,
                        fontSize: 12,
                        marginBottom: 12,
                    }}
                >
                    {preferences.folder?.split("/").pop() || "All folders"} ·{" "}
                    {librarySortLabels[preferences.sort]}
                    {filtered ? " · Filtered" : ""}
                </Text>
                <SearchField
                    value={search}
                    onChangeText={setSearch}
                    inputRef={searchInput}
                    placeholder="Search songs or artists"
                    containerStyle={{
                        paddingHorizontal: 0,
                        paddingVertical: 0,
                    }}
                />
            </View>
            {access === "denied" || error ? (
                <View
                    style={{
                        paddingHorizontal: 20,
                        paddingBottom: 16,
                        gap: 12,
                    }}
                >
                    <Text style={{ color: muzaloTheme.muted, lineHeight: 22 }}>
                        {access === "denied"
                            ? "Allow music and audio access to find songs across your device."
                            : error}
                    </Text>
                    <ActionButton
                        label={
                            access === "denied"
                                ? canAskAgain
                                    ? "Allow audio access"
                                    : "Open app settings"
                                : "Try scanning again"
                        }
                        onPress={
                            access === "denied" && !canAskAgain
                                ? () => {
                                      void Linking.openSettings();
                                  }
                                : scan
                        }
                        loading={scanning}
                        variant="secondary"
                    />
                </View>
            ) : null}
            <TracksList
                tracks={filteredTracks}
                extraData={currentSong?.id}
                search={search}
                keyboardDismissMode="on-drag"
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{
                    paddingBottom:
                        insets.bottom +
                        TAB_BAR_HEIGHT +
                        (currentSong ? MINI_PLAYER_HEIGHT + 24 : 20),
                    flexGrow: 1,
                }}
                ListEmptyComponent={
                    <View
                        style={{
                            alignItems: "center",
                            paddingHorizontal: 32,
                            paddingTop: 44,
                        }}
                    >
                        <Ionicons
                            name={
                                search.trim()
                                    ? "search-outline"
                                    : "musical-notes-outline"
                            }
                            size={40}
                            color={muzaloTheme.accent}
                        />
                        <Text
                            style={{
                                color: muzaloTheme.text,
                                fontSize: 19,
                                fontWeight: "600",
                                marginTop: 16,
                            }}
                        >
                            {search.trim()
                                ? "No matching tracks"
                                : scanning
                                  ? "Finding your music"
                                  : "A little quiet in here"}
                        </Text>
                        <Text
                            style={{
                                color: muzaloTheme.muted,
                                fontSize: 14,
                                lineHeight: 22,
                                textAlign: "center",
                                marginTop: 8,
                            }}
                        >
                            {search.trim()
                                ? "Try another song title or artist name."
                                : access === "unavailable"
                                  ? "Device music scanning is currently available on Android."
                                  : access === "denied"
                                    ? "Your songs stay on your device. Grant audio access above to show them here."
                                    : scanning
                                      ? "Songs will appear as Muzalo scans your device's audio library."
                                      : filtered
                                        ? "No songs match your library filters. Reset them to show your music again."
                                        : "No supported songs were found in your device's audio library. Add music to your device, then tap Scan for music."}
                        </Text>
                        {filtered && (
                            <ActionButton
                                label="Reset filters"
                                variant="secondary"
                                onPress={preferences.reset}
                            />
                        )}
                    </View>
                }
                scrollEventThrottle={16}
                removeClippedSubviews
                initialNumToRender={12}
                windowSize={11}
            />
        </SafeAreaView>
    );
};

export default MusicList;

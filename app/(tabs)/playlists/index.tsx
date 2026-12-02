import { SearchField } from "@/components/ui";
import LoadingScreen from "@/components/LoadingScreen";
import PlaylistsList from "@/components/PlaylistsList";
import {
  useMiniPlayerHeight,
  TAB_BAR_HEIGHT,
  useMuzaloTheme,
} from "@/constants/tokens";
import { usePlayerStore, usePlaylistStore } from "@/tools/store/usePlayerStore";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import { View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const PlaylistScreen = () => {
  const MINI_PLAYER_HEIGHT = useMiniPlayerHeight();
  const muzaloTheme = useMuzaloTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const loadPlaylists = usePlaylistStore((state) => state.loadPlaylists);
  const isLoading = usePlaylistStore((state) => state.isLoading);
  const setIsLoading = usePlaylistStore((state) => state.setIsLoading);
  const playlists = usePlaylistStore((state) => state.playlists);
  const hasCurrentSong = usePlayerStore((state) => Boolean(state.currentSong));
  const [search, setSearch] = useState("");

  useFocusEffect(
    useCallback(() => {
      const fetchPlaylists = async () => {
        try {
          setIsLoading(true);
          await loadPlaylists("all");
        } catch (error) {
          console.error(error);
        } finally {
          setIsLoading(false);
        }
      };
      void fetchPlaylists();
    }, [loadPlaylists, setIsLoading])
  );

  const filteredPlaylists = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return playlists;
    return playlists.filter(
      (playlist) =>
        playlist.name?.toLowerCase().includes(term) ||
        playlist.description?.toLowerCase().includes(term)
    );
  }, [playlists, search]);

  if (isLoading) return <LoadingScreen />;

  return (
    <SafeAreaView
      edges={["left", "right"]}
      style={{ flex: 1, backgroundColor: muzaloTheme.background }}
    >
      <SearchField value={search} onChangeText={setSearch} placeholder="Search playlists" />
      <PlaylistsList
        playlists={filteredPlaylists}
        searchQuery={search}
        onPlaylistPress={(id) =>
          router.push({ pathname: "/playlists/[name]", params: { name: id } })
        }
        contentContainerStyle={{
          paddingBottom:
            insets.bottom +
            TAB_BAR_HEIGHT +
            (hasCurrentSong ? MINI_PLAYER_HEIGHT + 24 : 24),
        }}
      />
    </SafeAreaView>
  );
};

export default PlaylistScreen;

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PlaylistItem } from "../types";
import { useVideosStore } from "./useVideosStore";

type PlaylistsStore = {
  savedPlaylists: PlaylistItem[];
  savePlaylist: (playlist: PlaylistItem) => void;
  removePlaylist: (playlistId: string) => void;
};

export const usePlaylistsStore = create<PlaylistsStore>()(
  persist(
    (set) => ({
      savedPlaylists: [],
      savePlaylist: (playlist) =>
        set((state) => {
          const exists = state.savedPlaylists.find((p) => p.id === playlist.id);
          if (exists) {
            return { savedPlaylists: state.savedPlaylists };
          }
          return {
            savedPlaylists: [...state.savedPlaylists, playlist],
          };
        }),
      removePlaylist: (playlistId) =>
        set((state) => {
          useVideosStore.getState().clearCourseProgress(playlistId);
          return {
            savedPlaylists: state.savedPlaylists.filter(
              (p) => p.id !== playlistId,
            ),
          };
        }),
    }),
    {
      name: "playlists-storage", // unique name in localStorage
      partialize: (state) => ({ savedPlaylists: state.savedPlaylists }),
    },
  ),
);

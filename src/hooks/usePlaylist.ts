import { useEffect, useState } from "react";
import type { PlaylistItem } from "../types";
import { getPlaylistInfo } from "../api/youtubeApi";

export default function usePlaylist(playlistId: string) {
  const [data, setData] = useState<PlaylistItem | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!playlistId) return;
    let active = true;

    const fetch = async () => {
      setLoading(true);
      setError(null);
      setData(null);
      try {
        const response = await getPlaylistInfo(playlistId);
        if (active) setData(response.items[0]);
      } catch (err) {
        if (active)
          setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetch();

    return () => {
      active = false;
    };
  }, [playlistId]);

  return { data, loading, error, reset: () => setData(null) };
}

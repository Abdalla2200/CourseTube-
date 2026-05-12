import { useEffect, useState } from "react";
import type { PlaylistVideoItem } from "../types";
import { getAllPlaylistItems } from "../api/youtubeApi";

export default function usePlaylistVideos(playlistId: string | undefined) {
  const [data, setData] = useState<PlaylistVideoItem[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const fetch = async () => {
      if (!playlistId) {
        setLoading(false);
        setError(null);
        setData(null);
        return;
      }
      setLoading(true);
      setError(null);
      setData(null);
      try {
        const items = await getAllPlaylistItems(playlistId);
        if (active) setData(items);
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

  return { data, loading, error };
}

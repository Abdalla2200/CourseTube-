import { useEffect, useState } from "react";
import { getVideosDuration } from "../api/youtubeApi";
import type { VideosDurationResponse } from "../types";

export default function useVideosDuration(videoIds: string[]) {
  const [data, setData] = useState<VideosDurationResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!videoIds.length) return;
    let active = true;

    const fetch = async () => {
      setLoading(true);
      try {
        // batch into groups of 50
        const chunks: string[][] = [];
        for (let i = 0; i < videoIds.length; i += 50) {
          chunks.push(videoIds.slice(i, i + 50));
        }
        const results = await Promise.all(chunks.map(getVideosDuration));
        const merged = { items: results.flatMap((r) => r.items) };
        if (active) setData(merged);
      } catch {
        // duration is non-critical, fail silently
      } finally {
        if (active) setLoading(false);
      }
    };

    fetch();
    return () => {
      active = false;
    };
  }, [videoIds]);

  // map of videoId → duration string
  const durationMap = Object.fromEntries(
    (data?.items ?? []).map((item) => [item.id, item.contentDetails.duration]),
  );

  return { durationMap, loading };
}

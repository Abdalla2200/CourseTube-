import type {
  PlaylistItemsResponse,
  PlaylistResponse,
  PlaylistVideoItem,
  VideosDurationResponse,
} from "../types";

const BASE_URL = "https://www.googleapis.com/youtube/v3";
const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

const cache = new Map<string, unknown>();

async function apiFetch<T>(endPoint: string): Promise<T> {
  const url = `${BASE_URL}${endPoint}`;
  if (cache.has(url)) {
    return cache.get(url) as T;
  }

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || `Error ${response.status}`);
  }

  cache.set(url, data);
  return data;
}

export async function getPlaylistInfo(playlistId: string) {
  return apiFetch<PlaylistResponse>(
    `/playlists?part=snippet,contentDetails&id=${playlistId}&key=${API_KEY}`,
  );
}

export async function getPlaylistItems(playlistId: string) {
  return apiFetch<PlaylistItemsResponse>(
    `/playlistItems?part=snippet&playlistId=${playlistId}&maxResults=50&key=${API_KEY}`,
  );
}

export async function getAllPlaylistItems(playlistId: string) {
  let items: PlaylistVideoItem[] = [];
  let pageToken = "";

  do {
    const url = `/playlistItems?part=snippet&playlistId=${playlistId}&maxResults=50&key=${API_KEY}${pageToken ? `&pageToken=${pageToken}` : ""}`;
    const data = await apiFetch<PlaylistItemsResponse>(url);
    items = [...items, ...data.items];
    pageToken = data.nextPageToken ?? "";
  } while (pageToken);

  return items;
}

export async function getVideosDuration(videoIds: string[]) {
  const ids = videoIds.join(",");
  return apiFetch<VideosDurationResponse>(
    `/videos?part=contentDetails&id=${ids}&key=${API_KEY}`,
  );
}

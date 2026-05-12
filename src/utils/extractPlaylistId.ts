export const extractPlaylistId = (playlistUrl: string) => {
  const playlistId = new URL(playlistUrl).searchParams.get("list");
  return playlistId;
};

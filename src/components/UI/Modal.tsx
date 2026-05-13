import { X, Upload } from "lucide-react";
import { useModal } from "../../store/useModal";
import { useState } from "react";
import { extractPlaylistId } from "../../utils/extractPlaylistId";
import usePlaylist from "../../hooks/usePlaylist";
import { usePlaylistsStore } from "../../store/usePlaylistsStore";
import { useNavigate } from "react-router-dom";

export default function Modal() {
  const isOpen = useModal((state) => state.isOpen);
  const closeModal = useModal((state) => state.closeModal);
  const [inputUrl, setInputUrl] = useState("");
  const [playlistId, setPlylistId] = useState("");
  const { data: playlist, loading, error, reset } = usePlaylist(playlistId);

  const savedPlaylists = usePlaylistsStore((state) => state.savedPlaylists);
  const savePlaylist = usePlaylistsStore((state) => state.savePlaylist);
  const isSaved = !!savedPlaylists.find((p) => p?.id === playlist?.id);

  const navigate = useNavigate();

  const handlePlaylistId = () => {
    if (inputUrl.trim() !== "" && inputUrl.length > 30) {
      setPlylistId(extractPlaylistId(inputUrl) ?? "");
      setInputUrl("");
    }
  };

  const handleClearData = () => {
    reset();
    setPlylistId("");
    setInputUrl("");
  };

  const handleStartNowBtn = () => {
    if (playlist) {
      savePlaylist(playlist);

      navigate(`/myCourses/${playlist.id}`);
    }
    closeModal();
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={closeModal}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-secondary-bg rounded-2xl p-4 sm:p-8 w-[550px] md:w-[600px] max-h-[95%] max-w-[95%] relative"
      >
        <button onClick={closeModal} className="absolute top-3 right-3">
          <X className="text-accent " />
        </button>
        <h1 className="text-2xl sm:text-3xl font-semibold text-primary-tx mb-2">
          Add a New Course
        </h1>
        <p className="text-secondary-tx  mb-3 sm:mb-6 leading-6">
          Paste a link to a YouTube playlist to automatically generate a
          structured learning path.
        </p>
        <div className="">
          <label
            htmlFor="urlInput"
            className="font-semibold text-sm mb-3 text-secondary-tx block"
          >
            YOUTUBE PLAYLIST URL
          </label>
          <input
            onChange={(e) => setInputUrl(e.target.value)}
            value={inputUrl}
            type="text"
            id="urlInput"
            className="bg-tertiary rounded-lg w-full  p-2 sm:p-3 text-lg outline-none"
            placeholder="https://www.youtube.com/playlist?list=..."
          />
        </div>
        <button
          disabled={inputUrl === ""}
          onClick={handlePlaylistId}
          className={`flex items-center justify-center gap-1 w-full  py-2 sm:py-4 text-muted mt-2 sm:mt-4 rounded-lg  duration-150  ${inputUrl === "" ? "cursor-not-allowed bg-gray-500" : "cursor-pointer bg-accent hover:bg-accent/80"}`}
        >
          <Upload />
          <p>{loading && playlistId ? "Fetching..." : "Fetch Playlist"}</p>
        </button>
        {error && <p className="text-red-400 mt-2">{error}</p>}
        <div className="bg-primary-bg flex justify-center items-center min-h-[200px] relative mt-4 sm:mt-8 p-3 sm:p-4 rounded-xl">
          {loading && (
            <div className="animate-spin border-2 border-b-transparent border-accent w-[48px] h-[48px] rounded-full mx-auto mt-14"></div>
          )}
          {playlist && (
            <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-6">
              <span
                className="absolute top-1 right-1 text-accent cursor-pointer"
                onClick={handleClearData}
              >
                <X />
              </span>
              <img
                className="w-[100px] md:w-[200px] object-contain rounded-lg"
                src={playlist.snippet.thumbnails?.medium?.url}
                alt={playlist.snippet.title}
              />

              <div className="text-center md:text-start">
                <h1 className="text-primary-tx sm:text-lg font-bold mb-2 line-clamp-2">
                  {playlist.snippet.title}
                </h1>
                <p className="text-sm text-secondary-tx mb-3 md:mb-6 line-clamp-1">
                  By {playlist.snippet.channelTitle}
                </p>
                <div className="flex items-center gap-3 justify-center md:justify-start ">
                  <button
                    disabled={isSaved}
                    onClick={() => savePlaylist(playlist)}
                    className={` text-black rounded-full font-semibold py-1 md:py-2 px-2 md:px-4 duration-150 text-sm ${isSaved ? "cursor-not-allowed bg-gray-500" : "cursor-pointer bg-primary-tx hover:bg-white/80"}`}
                  >
                    {isSaved ? "Saved" : "Save Course"}
                  </button>
                  <button
                    onClick={handleStartNowBtn}
                    className="bg-accent text-muted rounded-full font-semibold  hover:bg-accent/80 cursor-pointer py-1 md:py-2 px-2 md:px-4 duration-150 text-sm"
                  >
                    Start Learning
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

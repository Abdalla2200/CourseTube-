import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import usePlaylistVideos from "../hooks/usePlaylistVideos";
import LoadingHandler from "../components/UI/LoadingHandler";
import ErrorHandler from "../components/UI/ErrorHandler";
import { CircleCheck } from "lucide-react";
import { EMPTY_WATCHED, useVideosStore } from "../store/useVideosStore";
import useVideosDuration from "../hooks/useVideosDuration";
import { parseDuration } from "../utils/parseDuration";

export default function CoursePlayer() {
  const { courseId } = useParams();

  const { data: videoes, loading, error } = usePlaylistVideos(courseId);
  const currentPosition = useVideosStore((s) =>
    courseId ? (s.currentPositionByCourse[courseId] ?? 0) : 0,
  );
  const updateIndex = useVideosStore((s) => s.updateIndex);
  const moveToNextVideo = useVideosStore((s) => s.moveToNextVideo);
  const watchedVideos = useVideosStore((s) =>
    courseId
      ? (s.watchedVideosByCourse[courseId] ?? EMPTY_WATCHED)
      : EMPTY_WATCHED,
  );
  const updateWatchedVideos = useVideosStore((s) => s.updateWatchedVideos);
  const removeWatchedVideo = useVideosStore((s) => s.removeWatchedVideo);
  const setLessonCount = useVideosStore((s) => s.setLessonCount);

  const videoIds = useMemo(
    () => videoes?.map((v) => v.snippet.resourceId.videoId) ?? [],
    [videoes],
  );
  const { durationMap } = useVideosDuration(videoIds);

  useEffect(() => {
    if (courseId && videoes?.length) {
      setLessonCount(courseId, videoes.length);
    }
  }, [courseId, videoes, setLessonCount]);

  const currentVideo = videoes?.[currentPosition];

  const isWatched = currentVideo
    ? watchedVideos.includes(currentVideo.snippet.position)
    : false;

  const handleNextVideo = () => {
    if (!courseId || !videoes?.length || !currentVideo) return;
    if (isWatched) {
      removeWatchedVideo(courseId, currentVideo.snippet.position);
    } else {
      updateWatchedVideos(courseId, currentVideo.snippet.position);
      if (currentPosition < videoes.length - 1) {
        moveToNextVideo(courseId);
      }
    }
  };

  if (!courseId) {
    return null;
  }

  if (loading) {
    return <LoadingHandler />;
  }
  if (error) {
    return <ErrorHandler />;
  }
  if (!videoes?.length || !currentVideo) return null;

  return (
    <div className="flex min-h-screen flex-col-reverse gap-4 px-4  pt-2 sm:px-6 lg:flex-row lg:gap-0 lg:px-0 lg:pt-0">
      {/* Left Side */}
      <aside className="flex min-h-0 w-full max-w-2xl flex-col self-center rounded-2xl border border-border bg-secondary-bg sm:max-w-xl lg:mx-0 lg:max-w-[350px] lg:shrink-0 lg:rounded-none lg:border-0 lg:self-stretch h-[400px] mb-8 lg:mb-0 lg:h-screen">
        <div className="shrink-0 px-4 pt-4 pb-2 sm:px-6 lg:mt-4 lg:mb-2">
          <h2 className="mb-1 text-xl font-bold text-primary-tx sm:text-2xl">
            Course Content
          </h2>

          <p className="text-sm text-secondary-tx sm:text-base">
            <span>{watchedVideos.length}</span> of <span>{videoes.length}</span>{" "}
            lessons completed
          </p>
        </div>

        <nav
          aria-label="Course lessons"
          className="scrollbar-panel min-h-0 flex-1 overflow-y-auto overscroll-y-contain pr-1 sm:pr-2"
        >
          <ul className="list-none divide-y divide-border/40 pb-2">
            {videoes.map((video, i) => (
              <li key={video.id}>
                <button
                  type="button"
                  onClick={() =>
                    courseId && updateIndex(courseId, video.snippet.position)
                  }
                  className={`flex w-full min-h-12 items-center gap-6 md:gap-3 px-4 py-3 text-left transition-colors duration-300 sm:gap-5 sm:px-6 sm:min-h-0 sm:py-3 ${
                    currentPosition === video.snippet.position
                      ? "bg-accent/10"
                      : "hover:bg-accent/10"
                  }`}
                >
                  <span className="shrink-0 font-semibold text-secondary-tx">
                    {i + 1}
                  </span>

                  <span
                    className={`min-w-0 flex-1 text-sm sm:text-base ${
                      watchedVideos.includes(video.snippet.position)
                        ? "text-accent"
                        : "text-secondary-tx"
                    }`}
                  >
                    {video.snippet.title}
                  </span>
                  <span className="text-secondary-tx shrink-0">
                    {durationMap[video.snippet.resourceId.videoId]
                      ? parseDuration(
                          durationMap[video.snippet.resourceId.videoId],
                        )
                      : "--:--"}
                  </span>

                  <span
                    className={`shrink-0 text-accent ${
                      watchedVideos.includes(video.snippet.position)
                        ? "visible"
                        : "invisible"
                    }`}
                    aria-hidden
                  >
                    <CircleCheck className="size-5" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {/* Right Side */}
      <div className="min-w-0 flex-1 px-0 sm:px-2 lg:m-8 lg:px-0 ">
        <div className="mx-auto mt-4 lg:mb-12 aspect-video w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-secondary-bg shadow-lg sm:mt-6">
          <iframe
            title="Course video player"
            className="h-full w-full border-0"
            src={`https://www.youtube.com/embed/${currentVideo.snippet.resourceId.videoId}?autoplay=1`}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        </div>
        <div className="mt-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <h1 className="text-center text-lg font-bold leading-relaxed text-primary-tx sm:text-left sm:text-xl md:text-2xl">
            {currentVideo.snippet.title}
          </h1>
          <button
            type="button"
            onClick={handleNextVideo}
            className="shrink-0 rounded-xl bg-accent px-4 py-2.5 text-sm text-muted transition-colors hover:bg-accent/80 sm:text-base"
          >
            {isWatched ? "Unmark Video" : "Mark as Watched"}
          </button>
        </div>
        <p className="text-secondary-tx text-center lg:text-start my-2 lg:mb-6">
          By {currentVideo.snippet.videoOwnerChannelTitle}
        </p>
      </div>
    </div>
  );
}

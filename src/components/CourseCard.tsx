import { Trash2 } from "lucide-react";
import type { PlaylistItem } from "../types";
import { Link } from "react-router-dom";
import { usePlaylistsStore } from "../store/usePlaylistsStore";
import { EMPTY_WATCHED, useVideosStore } from "../store/useVideosStore";

export default function CourseCard({ course }: { course: PlaylistItem }) {
  const removePlaylist = usePlaylistsStore((state) => state.removePlaylist);
  const watched = useVideosStore(
    (s) => s.watchedVideosByCourse[course.id] ?? EMPTY_WATCHED,
  );
  const storedLessonCount = useVideosStore(
    (s) => s.lessonCountByCourse[course.id] ?? 0,
  );
  const totalLessons =
    storedLessonCount > 0
      ? storedLessonCount
      : course.contentDetails.itemCount > 0
        ? course.contentDetails.itemCount
        : 0;
  const progressPercent =
    totalLessons > 0
      ? Math.min(100, Math.round((watched.length / totalLessons) * 100))
      : 0;
  return (
    <div className="flex flex-col rounded-xl bg-secondary-bg overflow-hidden  h-full">
      <img
        src={course.snippet.thumbnails?.medium?.url}
        alt={course.snippet.title}
        className="w-full object-cover hover:scale-[1.05] duration-300"
      />

      <div className="flex flex-col flex-1 p-6">
        {/* Top Content */}
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <h1 className="font-bold text-lg sm:text-xl text-primary-tx line-clamp-2">
              {course.snippet.title}
            </h1>

            <Trash2
              onClick={() => removePlaylist(course.id)}
              className="min-w-[40px] cursor-pointer hover:text-accent duration-150"
            />
          </div>
          <p className="text-sm  line-clamp-1 text-accent">
            By {course.snippet.channelTitle}
          </p>
        </div>

        {/* Bottom Fixed Section */}
        <div className="mt-auto pt-6">
          <span className="text-accent font-semibold mb-1">
            {totalLessons} Videos
          </span>
          <div className="mb-6 flex items-center gap-3">
            <div className="relative h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-tertiary">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="shrink-0  tabular-nums text-accent">
              {progressPercent}%
            </span>
          </div>

          <Link
            to={`/myCourses/${course.id}`}
            className="rounded-lg block text-center w-full bg-accent hover:bg-accent/80 text-muted font-semibold py-2 hover:scale-[1.02] duration-200"
          >
            {progressPercent > 0 ? "CONTINUE" : "START"}
          </Link>
        </div>
      </div>
    </div>
  );
}

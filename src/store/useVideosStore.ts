import { create } from "zustand";
import { persist } from "zustand/middleware";

/** Stable reference for selectors — do not mutate. New `[]` in selectors breaks useSyncExternalStore. */
export const EMPTY_WATCHED: readonly number[] = [];

type VideosStore = {
  currentPositionByCourse: Record<string, number>;
  watchedVideosByCourse: Record<string, number[]>;
  lessonCountByCourse: Record<string, number>;
  setLessonCount: (courseId: string, count: number) => void;
  updateIndex: (courseId: string, videoPosition: number) => void;
  moveToNextVideo: (courseId: string) => void;
  updateWatchedVideos: (courseId: string, videoPosition: number) => void;
  removeWatchedVideo: (courseId: string, videoPosition: number) => void;
  clearCourseProgress: (courseId: string) => void;
};

export const useVideosStore = create<VideosStore>()(
  persist(
    (set) => ({
      currentPositionByCourse: {},
      watchedVideosByCourse: {},
      lessonCountByCourse: {},
      setLessonCount: (courseId, count) =>
        set((state) => ({
          lessonCountByCourse: {
            ...state.lessonCountByCourse,
            [courseId]: count,
          },
        })),
      updateIndex: (courseId, videoPosition) =>
        set((state) => ({
          currentPositionByCourse: {
            ...state.currentPositionByCourse,
            [courseId]: videoPosition,
          },
        })),
      moveToNextVideo: (courseId) =>
        set((state) => {
          const cur = state.currentPositionByCourse[courseId] ?? 0;
          return {
            currentPositionByCourse: {
              ...state.currentPositionByCourse,
              [courseId]: cur + 1,
            },
          };
        }),
      updateWatchedVideos: (courseId, videoPosition) =>
        set((state) => {
          const list = state.watchedVideosByCourse[courseId] ?? EMPTY_WATCHED;
          if (list.includes(videoPosition)) {
            return { watchedVideosByCourse: state.watchedVideosByCourse };
          }
          return {
            watchedVideosByCourse: {
              ...state.watchedVideosByCourse,
              [courseId]: [...list, videoPosition],
            },
          };
        }),
      removeWatchedVideo: (courseId, videoPosition) =>
        set((state) => {
          const list = state.watchedVideosByCourse[courseId] ?? EMPTY_WATCHED;
          return {
            watchedVideosByCourse: {
              ...state.watchedVideosByCourse,
              [courseId]: list.filter((v) => v !== videoPosition),
            },
          };
        }),
      clearCourseProgress: (courseId) =>
        set((state) => {
          const watchedVideosByCourse = {
            ...state.watchedVideosByCourse,
          };
          const currentPositionByCourse = {
            ...state.currentPositionByCourse,
          };
          const lessonCountByCourse = { ...state.lessonCountByCourse };
          delete watchedVideosByCourse[courseId];
          delete currentPositionByCourse[courseId];
          delete lessonCountByCourse[courseId];
          return {
            watchedVideosByCourse,
            currentPositionByCourse,
            lessonCountByCourse,
          };
        }),
    }),
    {
      name: "videos-storage",
      partialize: (state) => ({
        currentPositionByCourse: state.currentPositionByCourse,
        watchedVideosByCourse: state.watchedVideosByCourse,
        lessonCountByCourse: state.lessonCountByCourse,
      }),
      merge: (persistedState, currentState) => {
        const p = persistedState as Partial<{
          currentPositionByCourse: Record<string, number>;
          watchedVideosByCourse: Record<string, number[]>;
          lessonCountByCourse: Record<string, number>;
        }> | null;

        if (!p || typeof p !== "object") return currentState;

        if ("watchedVideosByCourse" in p && p.watchedVideosByCourse) {
          return {
            ...currentState,
            currentPositionByCourse: p.currentPositionByCourse ?? {},
            watchedVideosByCourse: p.watchedVideosByCourse,
            lessonCountByCourse: p.lessonCountByCourse ?? {},
          };
        }

        // Older flat `watchedVideos` / `currentIndex` shape cannot be mapped to a course; drop it.
        return currentState;
      },
    },
  ),
);

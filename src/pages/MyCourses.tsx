import CourseCard from "../components/CourseCard";
import { useModal } from "../store/useModal";
import { usePlaylistsStore } from "../store/usePlaylistsStore";

export default function MyCourses() {
  const savedPlaylists = usePlaylistsStore((state) => state.savedPlaylists);
  const openModal = useModal((state) => state.openModal);

  if (!savedPlaylists) return null;

  return (
    <div className="container mb-12">
      <div className="mt-2 mb-8">
        <div className="flex items-center gap-4 justify-between mt-4 mb-2">
          <h1 className="text-4xl font-bold text-primary-tx">My Courses</h1>
          <button
            onClick={openModal}
            className="sm:hidden md:font-semibold bg-accent hover:bg-accent/80 duration-200 rounded-xl text-sm py-1 px-4 text-muted"
          >
            Add Course
          </button>
        </div>
        <p className="text-secondary-tx ">
          Continue where you left off in your learning journey.
        </p>
      </div>
      {savedPlaylists.length === 0 && (
        <div className="container flex flex-col items-center justify-center mt-16">
          <p className="text-secondary-tx mb-6 text-2xl">
            You haven't added any courses yet.
          </p>
          <button
            onClick={openModal}
            className="bg-accent hover:bg-accent/80 text-muted py-3 px-6 rounded-xl font-semibold text-lg"
          >
            Add Course
          </button>
        </div>
      )}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
        {savedPlaylists.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}

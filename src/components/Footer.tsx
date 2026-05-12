import { AtSign, Earth } from "lucide-react";
export default function Footer() {
  return (
    <footer className=" py-3 border-t border-white/20">
      <div className="container flex items-center justify-between gap-2">
        <div className="">
          <h1 className="text-primary-tx mb-1 font-bold text-xl md:text-2xl tracking-[-1.2px]">
            Course<span className="text-accent">Tube</span>
          </h1>
          <p className="text-secondary-tx text-sm">
            CourseTube © 2026. Turn any playlist into a course.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-sm text-secondary-tx">
            Powered by YouTube API
          </span>
          <Earth />
          <AtSign />
        </div>
      </div>
    </footer>
  );
}

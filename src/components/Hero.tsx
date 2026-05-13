import { Rocket } from "lucide-react";
import { useModal } from "../store/useModal";
import { motion } from "framer-motion";

export default function Hero() {
  const openModal = useModal((state) => state.openModal);
  return (
    <section className="container my-sectionMargine py-sectionPadding flex items-center justify-center">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-primary-tx font-bold text-4xl sm:text-5xl mb-4 max-w-[650px]  leading-[50px] sm:leading-[60px]">
          Turn Any <span className="text-accent">YouTube Playlist</span> Into a{" "}
          <span className="text-accent">Course.</span>
        </h1>
        <p className="text-secondary-tx sm:text-lg leading-[25px] sm:leading-[30px] max-w-[630px] mb-10 sm:mb-[64px]">
          Paste any YouTube playlist link and turn it into a course — track your
          progress, mark videos as watched, and pick up right where you left
          off.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={openModal}
          className="flex items-center gap-2 text-muted bg-accent rounded-full py-4 sm:py-6 px-8 sm:px-12 hover:bg-accent/80 duration-200"
        >
          <Rocket />
          <span>Start Learning Now</span>
        </motion.button>
      </div>
    </section>
  );
}

import howItWorksImg from "../assets/How-it-works-section-img.png";
import { motion } from "framer-motion";

export default function HowItWorks() {
  const bullets = [
    { number: 1, title: "PASTE URL" },
    { number: 2, title: "ANALYZE" },
    { number: 3, title: "LEARN" },
  ];

  return (
    <section className="overflow-x-hidden container my-sectionMargine-mob sm:my-sectionMargine py-sectionPadding-mob sm:py-sectionPadding flex flex-col lg:flex-row items-center justify-between gap-6">
      <motion.div
        initial={{ x: -200, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className=""
      >
        <div className="text-center lg:text-start max-w-[550px] mb-10">
          <h1 className="text-3xl font-semibold text-primary-tx mb-2">
            How it Works
          </h1>
          <p className="text-secondary-tx  leading-6">
            One click transforms any YouTube playlist into a structured,
            distraction-free learning environment optimized for retention.
          </p>
        </div>
        <div className="p-6 bg-secondary-bg rounded-xl text-center lg:text-start">
          <h3 className="text-accent font-semibold mb-4">THE TRANSFORMATION</h3>
          <h2 className="text-primary-tx text-2xl font-bold mb-8">
            From Chaos to Clarity
          </h2>
          <div className="flex items-center justify-center lg:justify-start gap-10">
            {bullets.map((bullet) => (
              <div
                key={bullet.number}
                className="flex flex-col items-center gap-2"
              >
                <span className="text-accent border border-accent bg-tertiary rounded-full w-12 h-12 flex items-center justify-center  duration-200 hover:bg-accent hover:text-muted hover:border-border">
                  {bullet.number}
                </span>
                <span className="text-secondary-tx text-xs ">
                  {bullet.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
      <motion.img
        initial={{ x: 200, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        src={howItWorksImg}
        alt="How it works section image"
        className="rounded-2xl max-w-[350px] sm:max-w-[550px] lg:max-w-[600px] "
      />
    </section>
  );
}

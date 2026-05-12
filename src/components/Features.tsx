import { ChartNoAxesCombined, Bookmark, SquareCheck } from "lucide-react";
import { motion } from "framer-motion";
export default function Features() {
  const features = [
    {
      icon: ChartNoAxesCombined,
      title: "Track Progress",
      description:
        "Keep track of your course progress with simple progress bars.",
    },

    {
      icon: SquareCheck,
      title: "Pick up where you left off",
      description:
        "Your video progress is saved automatically so you can continue anytime.",
    },
    {
      icon: Bookmark,
      title: "Save Courses",
      description:
        "Save your favorite courses in one place and quickly check your progress anytime.",
    },
  ];

  return (
    <section className="container my-sectionMargine-mob sm:my-sectionMargine py-sectionPadding-mob sm:py-sectionPadding">
      <div className="container text-center max-w-[550px]">
        <h1 className="text-3xl font-semibold text-primary-tx mb-2">
          Master Your Learning
        </h1>
        <p className="text-secondary-tx mb-10 leading-6">
          Everything you need to transform passive watching into active mastery
          with our suite of student-focused features.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            key={feature.title}
            className="max-w-[500px] mx-auto bg-secondary-bg p-8 rounded-xl text-center md:text-start"
          >
            <feature.icon className="mx-auto md:m-0 text-accent" />
            <h2 className="text-primary-tx font-bold text-2xl mt-6 mb-3">
              {feature.title}
            </h2>
            <p className="text-secondary-tx leading-6">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

import designedForImg from "../assets/designed-for-img.png";
import listIcon from "../assets/list-Icon.png";
export default function DesignedFor() {
  return (
    <section className="container my-sectionMargine-mob sm:my-sectionMargine py-sectionPadding-mob sm:py-sectionPadding flex flex-col lg:flex-row items-center justify-between gap-6">
      <div className="">
        <div className="container text-center lg:text-start max-w-[550px] mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-tx mb-3">
            Designed for Deep Work
          </h1>
          <p className="text-secondary-tx leading-6">
            We've removed the noise to create a high-concentration environment
            where you can focus on what matters most: building your knowledge.
          </p>
        </div>
        <ul className="pl-8 lg:pl-4">
          <li className="flex items-center gap-3 mb-4">
            <img src={listIcon} alt="list icon" />{" "}
            <p className="text-secondary-tx text-sm sm:text-[16px]">
              Mark videos as watched and track your progress
            </p>
          </li>
          <li className="flex items-center gap-3 mb-4">
            <img src={listIcon} alt="list icon" />{" "}
            <p className="text-secondary-tx text-sm sm:text-[16px]">
              Pick up exactly where you left off, every time
            </p>
          </li>
          <li className="flex items-center gap-3 mb-4">
            <img src={listIcon} alt="list icon" />{" "}
            <p className="text-secondary-tx text-sm sm:text-[16px]">
              Save multiple playlists and switch between courses anytime
            </p>
          </li>
        </ul>
      </div>
      <img
        src={designedForImg}
        alt="designed for section image"
        className="rounded-2xl max-w-[350px] sm:max-w-[550px] lg:max-w-[600px] "
      />
    </section>
  );
}

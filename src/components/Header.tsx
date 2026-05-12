import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useModal } from "../store/useModal";
export default function Header() {
  const navLinks = [
    { title: "Home", href: "/" },
    { title: "My Courses", href: "/myCourses" },
  ];
  const openModal = useModal((state) => state.openModal);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-secondary-bg py-4 shadow-sm shadow-accent/60  z-40"
    >
      <nav className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/CourseTube logo.PNG"
            alt="CourseTube Logo"
            className="h-8 w-8 object-contain"
          />

          <h1 className="text-primary-tx font-bold text-xl md:text-2xl tracking-[-1.2px]">
            Course<span className="text-accent">Tube</span>
          </h1>
        </Link>
        <div className="flex items-center gap-8">
          {navLinks.map((link, i) => (
            <NavLink
              className={({
                isActive,
              }) => `py-1 font-semibold  md:text-lg hover:text-accent 
                ${isActive ? "border-b-2 border-accent text-accent" : "text-secondary-tx"}`}
              key={i}
              to={link.href}
            >
              {link.title}
            </NavLink>
          ))}
        </div>
        <button
          onClick={openModal}
          className="hidden sm:block md:font-semibold bg-accent hover:bg-accent/80 duration-200 rounded-xl text-sm md:text-[16px] py-1 md:py-[6px] px-4 text-muted"
        >
          Add Course
        </button>
      </nav>
    </motion.header>
  );
}

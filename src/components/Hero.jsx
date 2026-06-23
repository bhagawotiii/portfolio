import { motion } from "framer-motion";
import profile from "../assets/profile.png";

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut", delay },
  }),
};

function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h3 className="hero-intro">Hello, It's Me</motion.h3>
        <motion.h1>Bhagawoti Sharma</motion.h1>

        <motion.h2>
          I'm a <span>Frontend Developer</span>
        </motion.h2>

        <motion.p>
          I build modern, responsive and interactive web applications using
          React.
        </motion.p>

        <motion.button className="hero-cta">Download CV</motion.button>
      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <img src={profile} alt="Bhagawoti Sharma" />
      </motion.div>
    </section>
  );
}
export default Hero;

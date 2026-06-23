import { motion } from "framer-motion";
import profile from "../assets/profile.png";

function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h3>Hello, It's Me</h3>
        <h1>Bhagawoti Sharma</h1>
        <h2>
          I'm a <span>Frontend Developer</span>
        </h2>

        <p>
          I build modern, responsive and interactive web applications using
          React.
        </p>

        <button>Download CV</button>
      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img src={profile} alt="profile" />
      </motion.div>
    </section>
  );
}

export default Hero;

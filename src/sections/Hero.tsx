import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import { createAnimationVariants } from "../styles/animations";

function Hero() {
  const reducedMotion = useReducedMotion();
  const variants = createAnimationVariants(reducedMotion ?? false);
  return (
    <Section id="home" className="hero-section" aria-labelledby="hero-title">
      <Container className="hero-layout">
        <motion.div
          className="hero-main"
          initial="hidden"
          animate="visible"
          variants={variants.staggerChildren}
        >
          <motion.p className="eyebrow hero-kicker" variants={variants.slideUp}>
            <span className="status-mark" aria-hidden="true" />
            Software Developer <span className="hero-kicker__divider">
              /
            </span>{" "}
            React Native Developer
          </motion.p>
          <motion.h1
            id="hero-title"
            className="hero-title"
            variants={variants.slideUp}
          >
            Tushar Kadam
            <br />
            <span>Mobile experiences,</span>
            <br />
            built to work.
          </motion.h1>
          <motion.p className="hero-intro" variants={variants.slideUp}>
            About two years of professional React Native experience,
            contributing to a production CRM application alongside full-stack
            personal projects.
          </motion.p>
          <motion.p className="hero-supporting" variants={variants.slideUp}>
            Interested in creating reliable, performant mobile applications with
            clean architecture, thoughtful integrations, and smooth user
            experiences.
          </motion.p>
          <motion.div className="hero-actions" variants={variants.slideUp}>
            <a className="button button--primary" href="#expertise">
              Explore expertise <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a className="text-link" href="#experience">
              View experience <ArrowDownRight size={15} aria-hidden="true" />
            </a>
          </motion.div>
          <motion.div className="hero-shortcuts" variants={variants.slideUp}>
            <a href="#projects">Personal projects</a>
            <a href="#contact">Contact</a>
          </motion.div>
          <motion.div className="hero-socials" variants={variants.fadeIn}>
            <a
              href="https://github.com/tushar-kadam-n"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/tushar-kadam-n"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
        <motion.aside
          className="hero-aside"
          initial="hidden"
          animate="visible"
          variants={variants.fadeIn}
        >
          <span className="hero-aside__index">01 / 08</span>
          <p>
            Building for the space between a good idea and a dependable product.
          </p>
          <div className="hero-aside__rule" />
          <span className="hero-aside__stack">
            React Native <i /> TypeScript <i /> JavaScript
          </span>
        </motion.aside>
      </Container>
      <div className="hero-bottom container">
        <span>Independent in thought. Reliable in execution.</span>
        <a href="#about" aria-label="Scroll to about section">
          Scroll to explore <span aria-hidden="true">↓</span>
        </a>
      </div>
    </Section>
  );
}

export default Hero;

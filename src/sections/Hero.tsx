import {
  ArrowDownRight,
  ArrowUpRight,
  BatteryFull,
  BriefcaseBusiness,
  Code2,
  Download,
  Wifi,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useRef } from "react";
import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import { createAnimationVariants } from "../styles/animations";

const heroPhotoSrc = "/profile-photo.png";
const resumeHref = "/Tushar-Kadam-CV.pdf";

function Hero() {
  const reducedMotion = useReducedMotion();
  const variants = createAnimationVariants(reducedMotion ?? false);
  const pointerMotionEnabled = useRef(false);
  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const rotateX = useSpring(rotateXValue, { stiffness: 120, damping: 24 });
  const rotateY = useSpring(rotateYValue, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (reducedMotion) {
      pointerMotionEnabled.current = false;
      rotateX.set(0);
      rotateY.set(0);
      return;
    }

    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerMotion = () => {
      pointerMotionEnabled.current = query.matches;
      if (!query.matches) {
        rotateX.set(0);
        rotateY.set(0);
      }
    };
    updatePointerMotion();
    query.addEventListener("change", updatePointerMotion);
    return () => query.removeEventListener("change", updatePointerMotion);
  }, [reducedMotion, rotateX, rotateY]);

  return (
    <Section id="home" className="hero-section" aria-labelledby="hero-title">
      <Container className="hero-layout">
        <motion.div
          className="hero-main"
          initial="hidden"
          animate="visible"
          variants={variants.staggerChildren}
        >
          <motion.div className="hero-identity" variants={variants.slideUp}>
            <div className="hero-identity__person">
              <img
                className="hero-identity__photo"
                src={heroPhotoSrc}
                alt="Tushar Kadam, professional portrait"
                width="56"
                height="56"
                decoding="async"
                fetchPriority="high"
              />
              <div className="hero-identity__details">
                <div className="hero-identity__heading">
                  <p className="hero-identity__name">Tushar Kadam</p>
                </div>
                <motion.p
                  className="eyebrow hero-kicker"
                  variants={variants.slideUp}
                >
                  <span className="status-mark" aria-hidden="true" />
                  <span>Software Developer</span>
                </motion.p>
                <motion.div
                  className="hero-role"
                  variants={variants.slideUp}
                >
                  <p className="hero-role__title">React Native Developer</p>
                  <span className="hero-availability">Immediate joiner</span>
                </motion.div>
                <motion.div
                  className="hero-secondary-actions"
                  variants={variants.slideUp}
                >
                  <a
                    className="hero-resume"
                    href={resumeHref}
                    download="Tushar-Kadam-CV.pdf"
                  >
                    Download CV <Download size={16} aria-hidden="true" />
                  </a>
                  <a
                    className="hero-social-link"
                    href="https://github.com/tushar-kadam-n"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Code2 aria-hidden="true" /> GitHub{" "}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a
                    className="hero-social-link"
                    href="https://linkedin.com/in/tushar-kadam-n"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BriefcaseBusiness aria-hidden="true" /> LinkedIn{" "}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.h1
            id="hero-title"
            className="hero-title"
            variants={variants.slideUp}
          >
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
        </motion.div>
        <motion.aside
          className="hero-aside"
          initial="hidden"
          animate="visible"
          variants={variants.fadeIn}
        >
          <motion.div
            className="hero-workspace"
            role="group"
            aria-label="Conceptual Field CRM interface and technology labels. The interface is illustrative and does not depict a production application."
            style={{ rotateX, rotateY, transformPerspective: 1100 }}
            onPointerMove={(event) => {
              if (
                !pointerMotionEnabled.current ||
                event.pointerType !== "mouse"
              )
                return;
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = (event.clientX - bounds.left) / bounds.width - 0.5;
              const y = (event.clientY - bounds.top) / bounds.height - 0.5;
              rotateXValue.set(-y * 3);
              rotateYValue.set(x * 4);
            }}
            onPointerLeave={() => {
              rotateXValue.set(0);
              rotateYValue.set(0);
            }}
          >
            <div className="hero-workspace__grid" aria-hidden="true" />
            <svg
              className="hero-connectors"
              viewBox="0 0 400 560"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M86 86 H95" />
              <path d="M86 184 H95" />
              <path d="M86 300 H95" />
              <path d="M86 438 H95" />
              <path d="M305 78 H314" />
              <path d="M305 178 H314" />
              <path d="M305 300 H314" />
              <path d="M305 438 H314" />
              <circle cx="95" cy="86" r="2.5" />
              <circle cx="95" cy="184" r="2.5" />
              <circle cx="95" cy="300" r="2.5" />
              <circle cx="95" cy="438" r="2.5" />
              <circle cx="305" cy="78" r="2.5" />
              <circle cx="305" cy="178" r="2.5" />
              <circle cx="305" cy="300" r="2.5" />
              <circle cx="305" cy="438" r="2.5" />
            </svg>
            <motion.div
              className="hero-device"
              aria-hidden="true"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.48,
                delay: reducedMotion ? 0 : 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="hero-device__bezel">
                <div className="hero-device__statusbar">
                  <span>9:41</span>
                  <span className="hero-device__signal" />
                  <Wifi size={10} aria-hidden="true" />
                  <BatteryFull size={12} aria-hidden="true" />
                </div>
                <div className="hero-device__screen">
                  <div className="hero-device__appbar">
                    <span className="hero-device__appbrand">FIELD CRM</span>
                    <span className="hero-device__profile">TK</span>
                  </div>
                  <span className="hero-device__concept-label">
                    Concept interface
                  </span>
                  <h2 className="hero-device__greeting">Good morning</h2>
                  <p className="hero-device__subheading">
                    Your customer activity
                  </p>
                  <div className="hero-device__summary">
                    <div>
                      <strong>Open</strong>
                      <span>Customer records</span>
                    </div>
                    <div>
                      <strong>Today</strong>
                      <span>Follow-ups</span>
                    </div>
                  </div>
                  <div className="hero-device__list-heading">
                    <strong>Recent activity</strong>
                    <span>View all</span>
                  </div>
                  <div className="hero-device__activity">
                    <i aria-hidden="true">N</i>
                    <span>
                      <b>New enquiry</b>
                      <small>Contact details received</small>
                    </span>
                    <span className="hero-device__activity-mark" />
                  </div>
                  <div className="hero-device__activity">
                    <i aria-hidden="true">F</i>
                    <span>
                      <b>Follow-up</b>
                      <small>Next action due</small>
                    </span>
                    <span className="hero-device__activity-mark" />
                  </div>
                  <div className="hero-device__form">
                    <span>QUICK UPDATE</span>
                    <div>
                      Customer name <i />
                    </div>
                    <div>
                      Next follow-up <i />
                    </div>
                  </div>
                  <div className="hero-device__sync">
                    <i />
                    Offline ready <span>Sync when connected</span>
                  </div>
                  <div className="hero-device__navigation">
                    <span className="is-active">Home</span>
                    <span>People</span>
                    <span>Tasks</span>
                    <span>More</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <button className="hero-tech hero-tech--rn" type="button">
              React Native
            </button>
            <button className="hero-tech hero-tech--typescript" type="button">
              TypeScript
            </button>
            <button className="hero-tech hero-tech--javascript" type="button">
              JavaScript
            </button>
            <button className="hero-tech hero-tech--redux" type="button">
              Redux
            </button>
            <button className="hero-tech hero-tech--realm" type="button">
              Realm
            </button>
            <button className="hero-tech hero-tech--api" type="button">
              REST API
            </button>
            <button className="hero-tech hero-tech--biometrics" type="button">
              Biometrics
            </button>
            <button className="hero-tech hero-tech--navigation" type="button">
              Navigation
            </button>
          </motion.div>
          <span className="hero-aside__index">01 / 07</span>
          <p className="hero-aside__copy">
            Building for the space between a good idea and a dependable product.
          </p>
          <div className="hero-aside__rule" />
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

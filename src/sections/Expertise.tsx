import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import { expertiseCategories, type ExpertiseItem } from "../data/portfolio";

const contextDotClasses: Record<ExpertiseItem["context"], string> = {
  "Professional experience": "context-dot--professional",
  "Personal projects": "context-dot--projects",
  "Additional toolkit": "context-dot--additional",
  "AI-assisted workflow": "context-dot--ai",
};

function Expertise() {
  const [activeId, setActiveId] = useState(expertiseCategories[0].id);
  const [horizontalTabs, setHorizontalTabs] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion = useReducedMotion();
  const activeIndex = expertiseCategories.findIndex(
    ({ id }) => id === activeId,
  );
  const activeCategory = expertiseCategories[Math.max(0, activeIndex)];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 700px)");
    const updateOrientation = () => setHorizontalTabs(mediaQuery.matches);
    updateOrientation();
    mediaQuery.addEventListener("change", updateOrientation);
    return () => mediaQuery.removeEventListener("change", updateOrientation);
  }, []);

  const selectWithKeyboard = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;
    if (
      (horizontalTabs && event.key === "ArrowRight") ||
      (!horizontalTabs && event.key === "ArrowDown")
    )
      nextIndex = (index + 1) % expertiseCategories.length;
    if (
      (horizontalTabs && event.key === "ArrowLeft") ||
      (!horizontalTabs && event.key === "ArrowUp")
    )
      nextIndex =
        (index - 1 + expertiseCategories.length) % expertiseCategories.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = expertiseCategories.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      const next = expertiseCategories[nextIndex];
      setActiveId(next.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <Section
      id="expertise"
      className="expertise-section"
      aria-labelledby="expertise-heading"
    >
      <Container>
        <Reveal>
          <div className="section-intro-row">
            <SectionHeading
              eyebrow="What I work with"
              title="Expertise"
              description="Explore the tools and engineering disciplines behind my mobile work and personal full-stack projects."
              titleId="expertise-heading"
            />
            <span className="section-index">02 — CAPABILITIES</span>
          </div>
        </Reveal>
        <Reveal className="expertise-explorer">
          <div
            className="expertise-tabs"
            role="tablist"
            aria-label="Areas of expertise"
            aria-orientation={horizontalTabs ? "horizontal" : "vertical"}
          >
            {expertiseCategories.map((category, index) => (
              <button
                key={category.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`expertise-tab-${category.id}`}
                className={`expertise-tab${activeId === category.id ? " is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeId === category.id}
                aria-controls="expertise-panel"
                tabIndex={activeId === category.id ? 0 : -1}
                onClick={() => setActiveId(category.id)}
                onKeyDown={(event) => selectWithKeyboard(event, index)}
              >
                <span className="expertise-tab__number">0{index + 1}</span>
                <span>{category.label}</span>
                <ArrowDownRight aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="expertise-panel-wrap">
            <AnimatePresence mode="wait" initial={false}>
              <motion.section
                key={activeCategory.id}
                id="expertise-panel"
                className={`expertise-panel${activeCategory.tone === "ai" ? " expertise-panel--ai" : ""}`}
                role="tabpanel"
                aria-labelledby={`expertise-tab-${activeCategory.id}`}
                tabIndex={0}
                initial={{ opacity: 0, x: reducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reducedMotion ? 0 : -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.22 }}
              >
                <p className="eyebrow">
                  {activeCategory.tone === "ai"
                    ? "Practical workflow / "
                    : "Selected discipline / "}
                  {String(activeIndex + 1).padStart(2, "0")}
                </p>
                <h3>{activeCategory.label}</h3>
                <p className="expertise-panel__summary">
                  {activeCategory.summary}
                </p>
                <div
                  className="expertise-skill-list"
                  aria-label="Technologies and capabilities"
                >
                  {activeCategory.items.map((item) => (
                    <div className="expertise-skill" key={item.name}>
                      <span>{item.name}</span>
                      <span
                        className={`context-dot ${contextDotClasses[item.context]}`}
                        role="img"
                        aria-label={item.context}
                      />
                    </div>
                  ))}
                </div>
                <p className="expertise-evidence">
                  <span>Practical context</span>
                  {activeCategory.evidence}
                </p>
              </motion.section>
            </AnimatePresence>
          </div>
        </Reveal>
        <div
          className="expertise-context-key"
          aria-label="Experience context key"
        >
          <span>
            <i className="context-dot context-dot--professional" />
            Professional experience
          </span>
          <span>
            <i className="context-dot context-dot--projects" />
            Personal projects
          </span>
          <span>
            <i className="context-dot context-dot--additional" />
            Additional toolkit
          </span>
          <span>
            <i className="context-dot context-dot--ai" />
            AI-assisted workflow
          </span>
        </div>
      </Container>
    </Section>
  );
}

export default Expertise;

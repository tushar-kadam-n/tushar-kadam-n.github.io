import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import { engineeringStories } from "../data/portfolio";

function EngineeringStories() {
  const [openStory, setOpenStory] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <Section
      id="engineering-stories"
      className="stories-section"
      aria-labelledby="stories-heading"
    >
      <Container>
        <Reveal>
          <div className="section-intro-row">
            <SectionHeading
              eyebrow="How I approach the work"
              title="Engineering notes"
              description="A few practical problems from production mobile development, and the changes made to address them."
              titleId="stories-heading"
            />
            <span className="section-index">04 — FIELD NOTES</span>
          </div>
        </Reveal>
        <div className="story-list">
          {engineeringStories.map((story) => {
            const isOpen = openStory === story.id;
            const panelId = `story-panel-${story.id}`;
            return (
              <Reveal
                key={story.id}
                className={`story-item${isOpen ? " is-open" : ""}`}
              >
                <button
                  className="story-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenStory(isOpen ? null : story.id)}
                >
                  <span className="story-number">{story.number}</span>
                  <span className="story-title-group">
                    <span className="eyebrow">{story.category}</span>
                    <span className="story-title">{story.title}</span>
                  </span>
                  <ChevronDown className="story-chevron" aria-hidden="true" />
                </button>
                <motion.div
                  id={panelId}
                  className="story-panel"
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: reducedMotion ? 0 : 0.24 }}
                >
                  <dl className="story-details">
                    <div>
                      <dt>Problem</dt>
                      <dd>{story.problem}</dd>
                    </div>
                    <div>
                      <dt>Investigation</dt>
                      <dd>{story.investigation}</dd>
                    </div>
                    <div>
                      <dt>Implementation</dt>
                      <dd>{story.implementation}</dd>
                    </div>
                    <div>
                      <dt>Outcome</dt>
                      <dd>{story.outcome}</dd>
                    </div>
                  </dl>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export default EngineeringStories;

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
            <span className="section-index">05 — FIELD NOTES</span>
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
                    <span className="story-summary">{story.problem}</span>
                  </span>
                  <span
                    className={`story-visual story-visual--${story.id}`}
                    aria-hidden="true"
                  >
                    {story.id === "list-performance" && (
                      <>
                        <span>ROW</span>
                        <i />
                        <i />
                        <b>ONE MODAL</b>
                      </>
                    )}
                    {story.id === "timezone-display" && (
                      <>
                        <b>UTC</b>
                        <i />
                        <span>LOCAL TIME</span>
                      </>
                    )}
                    {story.id === "offline-access" && (
                      <>
                        <b>REALM</b>
                        <i />
                        <span>LOCAL CACHE</span>
                      </>
                    )}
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
                  transition={{
                    duration: reducedMotion ? 0 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div
                    className={`story-visual story-visual--expanded story-visual--${story.id}`}
                    aria-hidden="true"
                  >
                    {story.id === "list-performance" && (
                      <>
                        <span>FLATLIST ROWS</span>
                        <i />
                        <i />
                        <i />
                        <b>ONE SHARED MODAL</b>
                      </>
                    )}
                    {story.id === "timezone-display" && (
                      <>
                        <b>UTC VALUE</b>
                        <i />
                        <span>FRONTEND CONVERSION</span>
                        <i />
                        <span>LOCAL DISPLAY</span>
                      </>
                    )}
                    {story.id === "offline-access" && (
                      <>
                        <b>REALM</b>
                        <i />
                        <span>LOCAL CACHE</span>
                        <i />
                        <span>OFFLINE ACCESS</span>
                      </>
                    )}
                  </div>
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

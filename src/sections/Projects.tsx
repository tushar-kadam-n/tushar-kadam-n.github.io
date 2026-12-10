import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import {
  aiAssistedDevelopmentDescription,
  portfolioProjects,
} from "../data/portfolio";

function Projects() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <Section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-heading"
    >
      <Container>
        <Reveal>
          <div className="section-intro-row">
            <SectionHeading
              eyebrow="Selected personal work"
              title="Projects"
              description="A couple of personal builds exploring full-stack application development."
              titleId="projects-heading"
            />
            <span className="section-index">05 — PERSONAL WORK</span>
          </div>
        </Reveal>
        <div className="project-list">
          {portfolioProjects.map((project, index) => {
            const isExpanded = expandedProject === project.id;
            const detailId = `project-details-${project.id}`;
            return (
              <Reveal
                key={project.id}
                delay={index * 0.08}
                className={`project-row${isExpanded ? " is-expanded" : ""}`}
              >
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul
                    className="project-stack"
                    aria-label={`${project.name} technology stack`}
                  >
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>

                  <button
                    className="project-detail-toggle"
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={detailId}
                    onClick={() =>
                      setExpandedProject(isExpanded ? null : project.id)
                    }
                  >
                    {isExpanded
                      ? "Hide development notes"
                      : "Development notes"}
                    <ChevronDown aria-hidden="true" />
                  </button>

                  <motion.div
                    id={detailId}
                    className="project-detail-panel"
                    aria-hidden={!isExpanded}
                    inert={!isExpanded}
                    initial={false}
                    animate={{
                      height: isExpanded ? "auto" : 0,
                      opacity: isExpanded ? 1 : 0,
                    }}
                    transition={{ duration: reducedMotion ? 0 : 0.22 }}
                  >
                    <div className="project-detail-copy">
                      <p className="eyebrow">Development approach</p>
                      <p>{aiAssistedDevelopmentDescription}</p>
                    </div>
                    <span className="ai-development-tag">
                      <span aria-hidden="true">AI</span>AI-Assisted Development
                    </span>
                  </motion.div>
                </div>
                <a
                  className="project-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} repository on GitHub`}
                >
                  <div className="flex flex-col gap-2">
                    <span className="ai-development-tag">
                      <span aria-hidden="true">AI</span>
                      AI-Assisted Development
                    </span>
                    <div className="flex flex-row gap-2 justify-end items-center">
                      <span>View repository</span>
                      <ArrowUpRight aria-hidden="true" />
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export default Projects;

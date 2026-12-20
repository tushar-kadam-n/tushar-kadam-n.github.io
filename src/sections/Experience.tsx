import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import { Blocks, Gauge, MapPinned, ShieldCheck, Workflow } from "lucide-react";

const contributions = [
  "Cross-platform React Native and TypeScript development",
  "Reusable components and application architecture",
  "Redux state management and REST API integration",
  "Realm database and offline-first functionality",
  "Dynamic form engine and automation workflows",
  "Role-based access control",
  "OCR, biometrics, and location integrations",
  "Performance optimization and production debugging",
];

const technologies = [
  "React Native",
  "TypeScript",
  "JavaScript",
  "Redux",
  "Realm",
];

function Experience() {
  return (
    <Section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-heading"
    >
      <Container>
        <Reveal>
          <div className="section-intro-row experience-section__intro">
            <SectionHeading
              eyebrow="Where I’ve worked"
              title="Experience"
              description="A closer look at my work in production mobile engineering."
              titleId="experience-heading"
            />
            <span className="section-index">04 — CAREER</span>
          </div>
        </Reveal>
        <Reveal className="experience-profile">
          <header className="experience-profile__header">
            <div className="company-logo">
              <img
                src="/teb-logo-small.png"
                alt="TEBillion company logo"
                width="75"
                height="78"
              />
            </div>
            <div className="experience-profile__identity">
              <p className="eyebrow">Professional experience</p>
              <h3>TEBillion Systems</h3>
              <p className="experience-role">Associate Engineer</p>
            </div>
            <p className="experience-date">
              <span>Employment period</span>
              <strong>
                October 2024 <i aria-hidden="true">—</i> November 2026
              </strong>
            </p>
          </header>
          <div
            className="experience-achievements"
            role="list"
            aria-label="Selected professional achievements"
          >
            <article
              className="experience-achievement experience-achievement--automation"
              role="listitem"
            >
              <span className="experience-achievement__index">01</span>
              <Workflow aria-hidden="true" />
              <h4>Automation workflow engine</h4>
              <p>
                Built features for a customizable automation workflow engine
                with configurable sales pipelines, automated task triggers, and
                status-based actions, increasing overall sales process speed by{" "}
                <strong>40%</strong> and reducing manual follow-ups.
              </p>
              <span className="experience-achievement__metric">
                40% <small>faster sales process</small>
              </span>
            </article>
            <article
              className="experience-achievement experience-achievement--access"
              role="listitem"
            >
              <span className="experience-achievement__index">02</span>
              <ShieldCheck aria-hidden="true" />
              <h4>Role-based access control</h4>
              <p>
                Implemented role-based access control (RBAC) with dynamic
                permission rendering, ensuring secure and flexible user
                management across enterprise clients.
              </p>
              <span className="experience-achievement__metric">
                RBAC <small>dynamic permissions</small>
              </span>
            </article>
            <article
              className="experience-achievement experience-achievement--components"
              role="listitem"
            >
              <span className="experience-achievement__index">03</span>
              <Blocks aria-hidden="true" />
              <h4>Reusable components &amp; offline-first architecture</h4>
              <p>
                Developed <strong>20+ reusable UI components</strong> and
                offline-first data caching via Realm DB, reducing feature
                development time by <strong>30%</strong> and app load time by{" "}
                <strong>25%</strong>.
              </p>
              <span className="experience-achievement__metric">
                20+ <small>reusable components</small>
              </span>
              <span className="experience-achievement__metric-secondary">
                30% feature development time · 25% app load time
              </span>
            </article>
            <article
              className="experience-achievement experience-achievement--native"
              role="listitem"
            >
              <span className="experience-achievement__index">04</span>
              <MapPinned aria-hidden="true" />
              <h4>Native integrations</h4>
              <p>
                Integrated native modules including OCR, map-based location
                tracking, and biometrics (Face ID / Fingerprint).
              </p>
              <span className="experience-achievement__metric">
                OCR · Maps · Biometrics
              </span>
            </article>
            <article
              className="experience-achievement experience-achievement--performance"
              role="listitem"
            >
              <span className="experience-achievement__index">05</span>
              <Gauge aria-hidden="true" />
              <h4>Performance optimization</h4>
              <p>
                Optimized performance with lazy loading, memoization, and leaner
                API calls and state management (Redux / React Query).
              </p>
              <span className="experience-achievement__metric">
                Lean delivery <small>API · state · rendering</small>
              </span>
            </article>
          </div>
          <div className="experience-profile__body">
            <div className="experience-overview">
              <p className="eyebrow">Product · Production CRM application</p>
              <p className="experience-product-name">TEB CRM / TEB Apps</p>
              <p className="experience-summary">
                Contributed to the development and maintenance of a production
                React Native CRM application, focusing on reusable components,
                offline-first functionality, dynamic forms, automation workflows
                and native mobile integrations.
              </p>
              <div className="experience-tech">
                <span className="eyebrow">Technology</span>
                <ul aria-label="Technologies used">
                  {technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="experience-contributions">
              <p className="eyebrow">Technical contributions</p>
              <ul>
                {contributions.map((item, index) => (
                  <li key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export default Experience;

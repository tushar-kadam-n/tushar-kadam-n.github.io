import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
  Boxes,
  BriefcaseBusiness,
  Bug,
  Cable,
  ChevronDown,
  Code2,
  Database,
  Fingerprint,
  FolderKanban,
  Gauge,
  ListChecks,
  MapPin,
  ScanText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  Workflow,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import {
  expertiseCategories,
  type ExpertiseCategory,
  type ExpertiseItem,
} from "../data/portfolio";

const contextClass: Record<ExpertiseItem["context"], string> = {
  "Professional experience": "professional",
  "Personal projects": "projects",
  "Additional toolkit": "additional",
  "AI-assisted workflow": "ai",
};

function itemIcon(name: string): LucideIcon | null {
  const value = name.toLowerCase();
  if (/react native|navigation/.test(value)) return Smartphone;
  if (
    /typescript|javascript|\breact\b|spring boot|fastapi|python|\bjava\b/.test(
      value,
    )
  )
    return Code2;
  if (/redux|realm|cach|query|postgres|mysql|database|\bsql\b/.test(value))
    return Database;
  if (/rest api|axios/.test(value)) return Cable;
  if (/biometric/.test(value)) return Fingerprint;
  if (/ocr/.test(value)) return ScanText;
  if (/maps|location/.test(value)) return MapPin;
  if (/offline/.test(value)) return WifiOff;
  if (/form/.test(value)) return ListChecks;
  if (/performance/.test(value)) return Gauge;
  if (/debug/.test(value)) return Bug;
  if (/auth|access control/.test(value)) return ShieldCheck;
  return null;
}

function ExpertiseItems({ items }: { items: ExpertiseItem[] }) {
  return (
    <ul className="expertise-items">
      {items.map((item, index) => {
        const Icon = itemIcon(item.name);
        return (
          <li className="expertise-item" key={item.name}>
            <span className="expertise-item__number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="expertise-item__content">
              {Icon ? (
                <Icon className="expertise-item__icon" aria-hidden="true" />
              ) : null}
              <span className="expertise-item__name">{item.name}</span>
            </span>
            <span
              className={`expertise-context expertise-context--${contextClass[item.context]}`}
            >
              <i className="context-dot" aria-hidden="true" />
              {item.context}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function Evidence({ category }: { category: ExpertiseCategory }) {
  return (
    <p className="expertise-evidence">
      <span>Practical context</span>
      {category.evidence}
    </p>
  );
}

function CapabilityDisclosure({
  id,
  title,
  summary,
  visual,
  icon: Icon,
  children,
  className = "",
}: {
  id: string;
  title: string;
  summary: string;
  visual: ReactNode;
  icon: LucideIcon;
  children: ReactNode;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion();
  const titleId = `expertise-capability-${id}-title`;
  const summaryId = `expertise-capability-${id}-summary`;
  const visualId = `expertise-capability-${id}-visual`;
  const detailsId = `expertise-capability-${id}-details`;

  return (
    <article
      className={`expertise-capability${className ? ` ${className}` : ""}`}
      aria-labelledby={titleId}
    >
      <header className="expertise-capability__summary">
        <button
          className="expertise-capability__trigger"
          type="button"
          aria-labelledby={`${titleId} ${summaryId} ${visualId}`}
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() => setExpanded((current) => !current)}
        >
          <ChevronDown aria-hidden="true" />
        </button>
        <Icon className="expertise-capability__icon" aria-hidden="true" />
        <div
          className={`expertise-capability__copy${id === "ai-assisted" ? " expertise-capability__copy--ai" : ""}`}
        >
          <h3 id={titleId}>{title}</h3>
          <p id={summaryId}>{summary}</p>
        </div>
        <div className="expertise-capability__meta">
          <div className="expertise-capability__visual" id={visualId}>
            {visual}
          </div>
        </div>
      </header>
      <motion.div
        id={detailsId}
        className="expertise-capability__details"
        aria-hidden={!expanded}
        inert={!expanded}
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.32,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="expertise-capability__body">{children}</div>
      </motion.div>
    </article>
  );
}

function Expertise() {
  const [activeJump, setActiveJump] = useState<string | null>(null);
  useEffect(() => {
    const targets = [
      "experience",
      "projects",
      "expertise-capability-full-stack-title",
      "expertise-capability-ai-assisted-title",
    ]
      .map((id) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveJump(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const mobile = expertiseCategories.find(({ id }) => id === "mobile");
  const stateData = expertiseCategories.find(({ id }) => id === "state-data");
  const integrations = expertiseCategories.find(
    ({ id }) => id === "integrations",
  );
  const engineering = expertiseCategories.find(
    ({ id }) => id === "engineering",
  );
  const fullStack = expertiseCategories.find(({ id }) => id === "full-stack");
  const ai = expertiseCategories.find(({ id }) => id === "ai-assisted");

  if (
    !mobile ||
    !stateData ||
    !integrations ||
    !engineering ||
    !fullStack ||
    !ai
  ) {
    return null;
  }

  return (
    <Section
      id="expertise"
      className="expertise-section"
      aria-labelledby="expertise-heading"
    >
      <Container>
        <div className="expertise-groups">
          <div className="expertise-group">
            <Reveal className="expertise-intro expertise-editorial">
              <div className="expertise-intro__copy">
                <span className="hero-aside__index">
                  03 / 07 - CAPABILITIES
                </span>
                <p className="eyebrow">What I work with</p>
                <h2 id="expertise-heading">
                  I build mobile <span>experiences.</span>
                </h2>
              </div>
              <p className="type-secondary">
                Explore the tools and engineering disciplines behind my mobile
                work and personal full-stack projects.
              </p>
            </Reveal>

            <div className="expertise-card-list">
              <Reveal className="expertise-capability-reveal" delay={0.06}>
                <CapabilityDisclosure
                  id="mobile"
                  className="expertise-blueprint"
                  title={mobile.label}
                  summary={mobile.summary}
                  icon={Smartphone}
                  visual={<span>React Native · TypeScript · JavaScript</span>}
                >
                  <div className="expertise-blueprint__topline">
                    <span>Primary specialization</span>
                    <span className="expertise-blueprint__drawing-label">
                      Abstract application architecture / 01
                    </span>
                  </div>
                  <div className="expertise-blueprint__composition">
                    <article className="expertise-mobile-core">
                      <p className="expertise-mobile-core__eyebrow">
                        Mobile application layer
                      </p>
                      <h3>
                        React Native<span aria-hidden="true">.</span>
                      </h3>
                      <div
                        className="expertise-language-stack"
                        role="group"
                        aria-label="Primary technologies and experience context"
                      >
                        {mobile.items.map((item, index) => (
                          <div
                            className={`expertise-language expertise-language--${index + 1}`}
                            key={item.name}
                          >
                            <span className="expertise-language__name">
                              {item.name}
                            </span>
                            <span className="expertise-language__context">
                              <i
                                className="context-dot context-dot--professional"
                                aria-hidden="true"
                              />
                              {item.context}
                            </span>
                          </div>
                        ))}
                      </div>
                      <Evidence category={mobile} />
                    </article>
                    <figure className="expertise-architecture">
                      <svg
                        className="expertise-architecture__svg"
                        viewBox="0 0 760 520"
                        fill="none"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <defs>
                          <linearGradient
                            id="blueprint-line"
                            x1="110"
                            y1="95"
                            x2="640"
                            y2="430"
                            gradientUnits="userSpaceOnUse"
                          >
                            <stop
                              stopColor="var(--color-diagram-primary)"
                              stopOpacity=".8"
                            />
                            <stop
                              offset="1"
                              stopColor="var(--color-diagram-secondary)"
                              stopOpacity=".5"
                            />
                          </linearGradient>
                          <pattern
                            id="blueprint-grid"
                            width="24"
                            height="24"
                            patternUnits="userSpaceOnUse"
                          >
                            <path
                              d="M24 0H0V24"
                              stroke="var(--color-diagram-grid)"
                              strokeWidth=".7"
                            />
                          </pattern>
                        </defs>
                        <path
                          className="architecture-orbit architecture-orbit--outer"
                          d="M380 42 704 229v61L380 478 56 290v-61L380 42Z"
                        />
                        <path
                          className="architecture-orbit architecture-orbit--inner"
                          d="M380 84 642 235v50L380 436 118 285v-50L380 84Z"
                        />
                        <path
                          d="M380 42 704 229v61L380 478 56 290v-61L380 42Z"
                          fill="url(#blueprint-grid)"
                        />
                        <path
                          className="architecture-route"
                          d="M380 204V128M304 246 206 189M456 246l99-57M304 289l-98 57M456 289l99 57M380 332v62"
                        />
                        <path
                          className="architecture-route architecture-route--secondary"
                          d="M206 189v-54M555 189v-54M206 346v53M555 346v53M380 128h-90M380 394h90"
                        />
                        <g className="architecture-node architecture-node--app">
                          <rect
                            x="296"
                            y="202"
                            width="168"
                            height="132"
                            rx="18"
                          />
                          <rect
                            className="architecture-node__screen"
                            x="310"
                            y="216"
                            width="140"
                            height="104"
                            rx="10"
                          />
                          <path d="M326 236h40M326 249h96M326 262h74M326 289h48" />
                          <circle cx="430" cy="299" r="5" />
                        </g>
                        <g className="architecture-node">
                          <rect
                            x="139"
                            y="158"
                            width="134"
                            height="62"
                            rx="9"
                          />
                          <path d="M158 177h12v12h-12zM181 183h72M158 199h29M197 199h56" />
                        </g>
                        <g className="architecture-node">
                          <rect
                            x="488"
                            y="158"
                            width="134"
                            height="62"
                            rx="9"
                          />
                          <circle cx="512" cy="180" r="5" />
                          <circle cx="512" cy="198" r="5" />
                          <path d="M526 180h76M526 198h58" />
                        </g>
                        <g className="architecture-node">
                          <rect
                            x="139"
                            y="324"
                            width="134"
                            height="62"
                            rx="9"
                          />
                          <ellipse cx="163" cy="343" rx="8" ry="4" />
                          <path d="M155 343v20c0 5 16 5 16 0v-20M155 353c0 5 16 5 16 0M182 344h70M182 359h51" />
                        </g>
                        <g className="architecture-node">
                          <rect
                            x="488"
                            y="324"
                            width="134"
                            height="62"
                            rx="9"
                          />
                          <path d="M509 345h18v18h-18zM513 341h10M515 367h6M540 345h62M540 360h48" />
                        </g>
                        <g className="architecture-callout">
                          <path d="M380 112V72h88M380 410v36h-82" />
                          <circle cx="380" cy="112" r="3" />
                          <circle cx="380" cy="410" r="3" />
                        </g>
                      </svg>
                      <span className="architecture-label architecture-label--state">
                        Application state
                      </span>
                      <span className="architecture-label architecture-label--api">
                        API integration
                      </span>
                      <span className="architecture-label architecture-label--storage">
                        Local data &amp; storage
                      </span>
                      <span className="architecture-label architecture-label--native">
                        Native capabilities
                      </span>
                      <figcaption>
                        Conceptual engineering layers around a mobile
                        application; not a depiction of the exact architecture
                        of a shipped application.
                      </figcaption>
                    </figure>
                  </div>
                </CapabilityDisclosure>
              </Reveal>
            </div>
          </div>

          <div className="expertise-group">
            <Reveal
              className="expertise-zone-heading expertise-editorial"
              delay={0.04}
            >
              <div className="expertise-zone-heading__title">
                <h2>
                  Systems around <em>the screen.</em>
                </h2>
              </div>
              <p>
                State, persistence, APIs and device capabilities that support
                useful mobile workflows.
              </p>
            </Reveal>

            <div className="expertise-card-list">
              <Reveal className="expertise-support__state">
                <CapabilityDisclosure
                  id="state-data"
                  className="expertise-detail expertise-detail--state"
                  title={stateData.label}
                  summary={stateData.summary}
                  icon={Database}
                  visual={<span>STATE ↔ LOCAL DATA</span>}
                >
                  <div className="expertise-data-visual" aria-hidden="true">
                    <div className="data-flow data-flow--input">USER INPUT</div>
                    <div className="data-flow__line" />
                    <div className="data-core">
                      <b>STATE</b>
                      <i>↕</i>
                      <b>LOCAL DATA</b>
                    </div>
                    <div className="data-flow__line" />
                    <div className="data-flow data-flow--output">UI UPDATE</div>
                  </div>
                  <ExpertiseItems items={stateData.items} />
                  <Evidence category={stateData} />
                </CapabilityDisclosure>
              </Reveal>
              <Reveal className="expertise-support__integrations" delay={0.05}>
                <CapabilityDisclosure
                  id="integrations"
                  className="expertise-detail expertise-detail--integrations"
                  title={integrations.label}
                  summary={integrations.summary}
                  icon={Cable}
                  visual={<span>APP ↔ API ↔ DEVICE</span>}
                >
                  <div className="integration-map" aria-hidden="true">
                    <div className="integration-map__hub">
                      MOBILE
                      <br />
                      APP
                    </div>
                    <div className="integration-map__node integration-map__node--api">
                      API
                    </div>
                    <div className="integration-map__node integration-map__node--auth">
                      AUTH
                    </div>
                    <div className="integration-map__node integration-map__node--vision">
                      VISION
                    </div>
                    <div className="integration-map__node integration-map__node--place">
                      LOCATION
                    </div>
                    <svg viewBox="0 0 500 190" preserveAspectRatio="none">
                      <path d="M250 95 92 35M250 95 407 35M250 95 92 155M250 95 407 155" />
                    </svg>
                  </div>
                  <ExpertiseItems items={integrations.items} />
                  <Evidence category={integrations} />
                </CapabilityDisclosure>
              </Reveal>
            </div>
          </div>

          <div className="expertise-group">
            <Reveal className="expertise-zone-heading expertise-editorial expertise-zone-heading--practice">
              <div className="expertise-zone-heading__title">
                <h2>
                  Build, adapt, <em>verify.</em>
                </h2>
              </div>
              <p>
                Production engineering practice, personal project work and
                AI-assisted development each have their own context.
              </p>
            </Reveal>

            <div className="expertise-card-list">
              <Reveal className="expertise-practice__engineering">
                <CapabilityDisclosure
                  id="engineering"
                  className="expertise-detail expertise-detail--engineering"
                  title={engineering.label}
                  summary={engineering.summary}
                  icon={Workflow}
                  visual={<span>NEED → CHANGE → BEHAVIOR</span>}
                >
                  <div className="practice-trace" aria-hidden="true">
                    <span>REAL USER NEED</span>
                    <i />
                    <span>APPLICATION CHANGE</span>
                    <i />
                    <span>WORKING BEHAVIOR</span>
                  </div>
                  <ExpertiseItems items={engineering.items} />
                  <Evidence category={engineering} />
                </CapabilityDisclosure>
              </Reveal>
              <Reveal className="expertise-practice__fullstack" delay={0.04}>
                <CapabilityDisclosure
                  id="full-stack"
                  className="expertise-detail expertise-detail--fullstack"
                  title={fullStack.label}
                  summary={fullStack.summary}
                  icon={Boxes}
                  visual={<span>BACKEND · DATA · WEB</span>}
                >
                  <div className="project-systems" aria-hidden="true">
                    <span>
                      JAVA
                      <br />
                      SPRING BOOT
                    </span>
                    <i />
                    <span>
                      PYTHON
                      <br />
                      FASTAPI
                    </span>
                    <i />
                    <span>
                      REACT
                      <br />
                      WEB UI
                    </span>
                    <i />
                    <span>
                      SQL
                      <br />
                      DATABASES
                    </span>
                  </div>
                  <span className="expertise-distinction">
                    Personal projects · separate from professional experience
                  </span>
                  <ExpertiseItems items={fullStack.items} />
                  <Evidence category={fullStack} />
                </CapabilityDisclosure>
              </Reveal>

              <Reveal className="expertise-ai-reveal">
                <CapabilityDisclosure
                  id="ai-assisted"
                  className="expertise-ai__inner expertise-ai"
                  title={ai.label}
                  summary={ai.summary}
                  icon={Sparkles}
                  visual={<span>IMPLEMENT → INVESTIGATE → REVIEW</span>}
                >
                  <div className="expertise-ai__visual" aria-hidden="true">
                    <span className="ai-loop__center">
                      ENGINEER
                      <br />
                      IN CONTROL
                    </span>
                    <span className="ai-loop__step ai-loop__step--one">
                      IMPLEMENT
                    </span>
                    <span className="ai-loop__step ai-loop__step--two">
                      INVESTIGATE
                    </span>
                    <span className="ai-loop__step ai-loop__step--three">
                      REFACTOR
                    </span>
                    <span className="ai-loop__step ai-loop__step--four">
                      TEST
                    </span>
                    <span className="ai-loop__step ai-loop__step--five">
                      REVIEW
                    </span>
                    <svg viewBox="0 0 500 340" preserveAspectRatio="none">
                      <path d="M250 36C390 36 457 114 457 170S390 304 250 304 43 226 43 170 110 36 250 36Z" />
                    </svg>
                  </div>
                  <div className="expertise-ai__copy">
                    <ExpertiseItems items={ai.items} />
                    <Evidence category={ai} />
                  </div>
                </CapabilityDisclosure>
              </Reveal>
            </div>
          </div>
        </div>

        <div
          className="expertise-context-key"
          aria-label="Quick links by experience context"
        >
          <a
            className={activeJump === "experience" ? "is-active" : ""}
            href="#experience"
            aria-current={activeJump === "experience" ? "location" : undefined}
          >
            <BriefcaseBusiness aria-hidden="true" />
            Professional experience
          </a>
          <a
            className={activeJump === "projects" ? "is-active" : ""}
            href="#projects"
            aria-current={activeJump === "projects" ? "location" : undefined}
          >
            <FolderKanban aria-hidden="true" />
            Personal projects
          </a>
          <a
            className={
              activeJump === "expertise-capability-full-stack-title"
                ? "is-active"
                : ""
            }
            href="#expertise-capability-full-stack-title"
            aria-current={
              activeJump === "expertise-capability-full-stack-title"
                ? "location"
                : undefined
            }
          >
            <Wrench aria-hidden="true" />
            Additional toolkit
          </a>
          <a
            className={
              activeJump === "expertise-capability-ai-assisted-title"
                ? "is-active"
                : ""
            }
            href="#expertise-capability-ai-assisted-title"
            aria-current={
              activeJump === "expertise-capability-ai-assisted-title"
                ? "location"
                : undefined
            }
          >
            <Sparkles aria-hidden="true" />
            AI-assisted workflow
          </a>
        </div>
      </Container>
    </Section>
  );
}

export default Expertise;

import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";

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
            <span className="section-index">03 — CAREER</span>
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

import { BadgeCheck, Code2, Medal } from "lucide-react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";

const education = [
  {
    year: "2024",
    qualification: "Bachelor of Engineering",
    institution: "Rizvi College of Engineering . University of Mumbai",
    metadata: [
      "BE Electronics and Computer Science, TFWS",
      "May 2024 · CGPA 9.28",
    ],
    rank: "3rd rank in final year",
  },
  {
    year: "2020",
    qualification: "HSC — 12th Standard",
    institution: "Sathaye College",
    metadata: ["Science · HSC Board", "71%"],
  },
  {
    year: "2018",
    qualification: "SSC — 10th Standard",
    institution: "Parle Tilak Vidyalaya",
    metadata: ["SSC Board", "91%"],
  },
];

function EducationAchievements() {
  return (
    <Section
      className="credentials-section"
      aria-labelledby="credentials-heading"
    >
      <Container className="credentials-layout">
        <Reveal className="credentials-intro">
          <span className="section-index">07 — EDUCATION & ACHIEVEMENTS</span>

          <SectionHeading
            eyebrow="Beyond the day-to-day"
            title="Learning & milestones"
            titleId="credentials-heading"
          />
          <p className="credentials-intro__copy">
            An engineering foundation that shaped how I solve problems, design
            systems, and build dependable mobile products.
          </p>
        </Reveal>

        <div className="credentials-content">
          <Reveal className="education-journey" aria-label="Education journey">
            {education.map(
              ({ year, qualification, institution, metadata, rank }) => (
                <article className="education-milestone" key={year}>
                  <div className="education-milestone__heading">
                    <time className="education-milestone__year">{year}</time>
                    <h3>{qualification}</h3>
                  </div>
                  <p className="education-milestone__institution">
                    {institution}
                  </p>
                  <div className="education-milestone__metadata">
                    {metadata.map((item, index) => (
                      <span
                        className={
                          index === metadata.length - 1 ? "is-emphasis" : ""
                        }
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  {rank && (
                    <p className="education-rank">
                      <Medal aria-hidden="true" />
                      {rank}
                    </p>
                  )}
                </article>
              ),
            )}
          </Reveal>

          <Reveal className="education-achievements">
            <p className="eyebrow">Achievements</p>
            <ul>
              <li>
                <Code2 aria-hidden="true" />
                <span>220+ problems solved on LeetCode</span>
              </li>
              <li>
                <BadgeCheck aria-hidden="true" />
                <span>Microsoft Azure AI Fundamentals certification</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

export default EducationAchievements;

import { Award, Code2 } from "lucide-react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";

function EducationAchievements() {
  return (
    <Section
      className="credentials-section"
      aria-labelledby="credentials-heading"
    >
      <Container className="credentials-layout">
        <Reveal>
          <SectionHeading
            eyebrow="Beyond the day-to-day"
            title="Learning & milestones"
            titleId="credentials-heading"
          />
        </Reveal>
        <div className="credentials-content">
          <Reveal className="credential-block">
            <div className="credential-icon">
              <Code2 aria-hidden="true" />
            </div>
            <div>
              <p className="eyebrow">Education</p>
              <h3>BE Electronics and Computer Science</h3>
              <h4>(TFWS)</h4>
              <p>Rizvi College of Engineering</p>
              <span>
                May 2024 <i /> CGPA 9.28
              </span>
            </div>
          </Reveal>
          <Reveal className="credential-block">
            <div className="credential-icon">
              <Award aria-hidden="true" />
            </div>
            <div>
              <p className="eyebrow">Achievements</p>
              <ul>
                <li>220+ problems solved on LeetCode</li>
                <li>Microsoft Azure AI Fundamentals certification</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

export default EducationAchievements;

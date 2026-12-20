import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";

function About() {
  return (
    <Section
      id="about"
      className="about-section"
      aria-labelledby="about-heading"
    >
      <Container className="about-layout">
        <Reveal>
          <span className="hero-aside__index">02 / 07</span>

          <SectionHeading
            eyebrow="A little about me"
            title="Software should feel simple, even when the work behind it isn’t."
            titleId="about-heading"
          />
        </Reveal>
        <Reveal className="about-copy">
          <p className="about-lead">
            I’m a React Native developer who enjoys turning complex requirements
            into mobile experiences people can rely on.
          </p>
          <p className="type-secondary">
            My work spans production application development, TypeScript,
            thoughtful application architecture, API integration, offline-first
            functionality, and native integrations. I care about building
            software that stays clear to work on and dependable in the hands of
            its users.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

export default About;

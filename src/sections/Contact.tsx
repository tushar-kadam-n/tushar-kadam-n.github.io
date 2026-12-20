import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  Mail,
} from "lucide-react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";

function Contact() {
  const resumeHref = "/Tushar-Kadam-CV.pdf";

  return (
    <Section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <Container className="contact-layout">
        <Reveal>
          <p className="eyebrow">Have something worth building?</p>
          <h2 id="contact-heading">
            Let’s make it
            <br />
            <span>work beautifully.</span>
          </h2>
          <p className="contact-copy">
            For conversations about mobile development, product engineering, or
            a project you have in mind.
          </p>
          <div className="contact-cta-group flex flex-wrap items-center gap-3">
            <a
              className="button button--primary contact-cta"
              href="mailto:tushar.kadam.n@gmail.com"
            >
              <Mail size={17} aria-hidden="true" />
              Get in touch <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              className="button button--primary contact-cta"
              href={resumeHref}
              download="Tushar-Kadam-CV.pdf"
            >
              <Download size={17} aria-hidden="true" />
              Download CV
            </a>
          </div>
        </Reveal>
        <Reveal className="contact-details">
          <a href="mailto:tushar.kadam.n@gmail.com">
            <Mail aria-hidden="true" />
            <span>tushar.kadam.n@gmail.com</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/tushar-kadam-n"
            target="_blank"
            rel="noreferrer"
          >
            <BriefcaseBusiness aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href="https://github.com/tushar-kadam-n"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </Container>
    </Section>
  );
}

export default Contact;

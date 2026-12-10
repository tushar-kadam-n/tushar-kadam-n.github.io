import { ArrowUpRight, Mail } from "lucide-react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import Section from "../components/ui/Section";

function Contact() {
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
          <a
            className="button button--primary contact-cta"
            href="mailto:tushar.kadam.n@gmail.com"
          >
            <Mail size={17} aria-hidden="true" />
            Get in touch <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="contact-details">
          <a href="mailto:tushar.kadam.n@gmail.com">
            tushar.kadam.n@gmail.com <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/tushar-kadam-n"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href="https://github.com/tushar-kadam-n"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </Container>
    </Section>
  );
}

export default Contact;

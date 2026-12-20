import { ArrowUp } from "lucide-react";
import Navbar from "./components/layout/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Expertise from "./sections/Expertise";
import Experience from "./sections/Experience";
import EngineeringStories from "./sections/EngineeringStories";
import Projects from "./sections/Projects";
import EducationAchievements from "./sections/EducationAchievements";
import Contact from "./sections/Contact";
import "./styles/portfolio.css";

function App() {
  return (
    <div className="portfolio-shell">
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <EngineeringStories />
        <Projects />
        <EducationAchievements />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span>© {new Date().getFullYear()} Tushar Kadam</span>
          <a href="#home">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;

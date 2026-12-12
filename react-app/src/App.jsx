import { MotionConfig } from "framer-motion";
import { portfolioData } from "./data/portfolioData.js";
import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/Hero.jsx";
import { About } from "./components/About.jsx";
import { Achievements } from "./components/Achievements.jsx";
import { Skills } from "./components/Skills.jsx";
import { Projects } from "./components/Projects.jsx";
import { Business } from "./components/Business.jsx";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./components/Footer.jsx";

export default function App() {
  const totalSkills = portfolioData.skills.categories.reduce(
    (sum, category) =>
      sum + category.groups.reduce((groupSum, g) => groupSum + g.items.length, 0),
    0
  );

  const heroStats = [
    { label: "Projects", value: portfolioData.projects.length, suffix: "+" },
    { label: "Skills", value: totalSkills, suffix: "+" },
    { label: "Businesses", value: portfolioData.businesses.length, suffix: "" }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0B1220]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-600 focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar brand={portfolioData.brand} links={portfolioData.navLinks} />

        <main id="main-content">
          <Hero hero={portfolioData.hero} stats={heroStats} />
          <About about={portfolioData.about} />
          <Achievements achievements={portfolioData.achievements} />
          <Skills skills={portfolioData.skills} />
          <Projects projects={portfolioData.projects} />
          <Business businesses={portfolioData.businesses} />
          <Contact contact={portfolioData.contact} />
        </main>

        <Footer footer={portfolioData.footer} />
      </div>
    </MotionConfig>
  );
}

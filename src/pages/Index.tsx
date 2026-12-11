import Header from "@/sections/Header";
import Hero from "@/sections/Hero";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import Education from "@/sections/Education";
import Team from "@/sections/Team";
import Contact from "@/sections/Contact";

const Index = () => (
  <>
    <Header />
    <main id="contenu">
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Team />
    </main>
    <Contact />
  </>
);

export default Index;

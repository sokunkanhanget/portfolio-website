import Achievements from '../components/Achievements.jsx';
import Activities from '../components/Activities.jsx';
import Contact from '../components/Contact.jsx';
import Education from '../components/Education.jsx';
import Experiences from '../components/Experiences.jsx';
import Hero from '../components/Hero.jsx';
import Projects from '../components/Projects.jsx';
import Skills from '../components/Skills.jsx';

export default function Home() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 md:px-10">
        <Hero />
        <Projects />
        <Experiences />
        <Skills />
        <Activities />
        <Achievements />
        <Education />
      </main>
      <Contact />
    </>
  );
}
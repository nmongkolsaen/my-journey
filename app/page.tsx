import About from "@/components/about";
import Intro from "@/components/Intro";
import Projects from "@/components/projects";
import Activitys from "@/components/activitys";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <main>
      <Intro />
      <About />
      <Projects />
      <Activitys />
      <Skills />
    </main>
  );
}

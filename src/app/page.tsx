import { Header, Footer } from "@/components/layout";
import Introduce from "@/components/sections/Introduce";
import Project from "@/components/sections/Project";
import About from "@/components/sections/About";
import Skill from "@/components/sections/Skill";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Header />
      <Introduce />
      <Project />
      <About />
      <Skill />
      <Certificates />
      <Contact />
      <Footer />
    </main>
  );
}

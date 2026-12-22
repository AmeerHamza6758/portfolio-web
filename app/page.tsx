import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { SkillsMarquee } from "@/components/sections/skills-marquee";
import { Services } from "@/components/sections/services";
import { FeaturedWork } from "@/components/sections/featured-work";
import { MobileApps } from "@/components/sections/mobile-apps";
import { ProjectArchive } from "@/components/sections/project-archive";
import { TechStack } from "@/components/sections/tech-stack";
import { Experience } from "@/components/sections/experience";
import { Approach } from "@/components/sections/approach";
import { Credentials } from "@/components/sections/credentials";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <SkillsMarquee />
        <Services />
        <FeaturedWork />
        <MobileApps />
        <ProjectArchive />
        <TechStack />
        <Experience />
        <Approach />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

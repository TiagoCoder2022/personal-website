"use client";
import ProjectsSection from "@/components/projects-section";
import Contact from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { AboutTest } from "@/components/sections/about-test";
import { HeroTest } from "@/components/sections/hero-test";
import Technologies from "@/components/technoligies";

export default function Home() {
  return (
    <>
      {/*<Hero />*/}
      <HeroTest />
      <Technologies />
      <AboutTest />
      <Experience />
      <ProjectsSection />
      <Contact />      
    </>
  );
}

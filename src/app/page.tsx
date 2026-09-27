import { Hero } from "@/components/home/Hero";
import { Positioning } from "@/components/home/Positioning";
import { WorkScenes } from "@/components/home/WorkScenes";
import { EngineeringSystem } from "@/components/home/EngineeringSystem";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { About } from "@/components/home/About";
import { ContactClose } from "@/components/home/ContactClose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Positioning />
      <WorkScenes />
      <EngineeringSystem />
      <ExperienceSection />
      <About />
      <ContactClose />
    </>
  );
}

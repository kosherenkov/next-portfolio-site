import AgentStages from "@/components/AgentStages";
import BugReports from "@/components/BugReports";
import CaseStudies from "@/components/CaseStudies";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import SiteFooter from "@/components/SiteFooter";
import Skills from "@/components/Skills";
import ToTop from "@/components/ToTop";
import { PlantedBugs } from "@/components/bugs/PlantedBugs";

export default function Home() {
  return (
    <PlantedBugs>
      <Hero />
      <main>
        <Skills />
        <AgentStages />
        <CaseStudies />
        <BugReports />
        <Experience />
        <ToTop after="agents" />
      </main>
      <SiteFooter />
    </PlantedBugs>
  );
}

import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/home/hero";
import { Footer } from "@/components/layout/footer";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { JourneySkills } from "@/components/home/journey-skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen overflow-hidden">
        <Hero />
        <FeaturedProjects />
        <JourneySkills />
      </main>
      <Footer />
    </>
  );
}

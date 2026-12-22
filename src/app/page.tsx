import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import ToolsMarquee from "@/components/ToolsMarquee";
import ContactSection from "@/components/ContactSection";
import CommunitySection from "@/components/CommunitySection";
import AchievementsSection from "@/components/AchievementsSection";
import Footer from "@/components/Footer";
import ExperienceSticky from "@/components/ExperienceSticky";
import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <AboutSection />
      <ExperienceSticky />

      <ToolsMarquee />
      <ProjectsSection />
      <AchievementsSection />
      <CommunitySection />
      <ContactSection />
      <Footer />
    </main>
  );
}

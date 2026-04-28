import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ToolsMarquee from "@/components/ToolsMarquee";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <AboutSection />
      <ToolsMarquee />
    </main>
  );
}

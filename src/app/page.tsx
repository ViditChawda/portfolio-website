import Hero from "@/components/Hero";
import ToolsMarquee from "@/components/ToolsMarquee";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <ToolsMarquee />
    </main>
  );
}

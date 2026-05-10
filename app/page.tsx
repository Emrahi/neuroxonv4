import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import MindProtocol from "@/components/MindProtocol";
import FivePillars from "@/components/FivePillars";
import IndividualLayers from "@/components/IndividualLayers";
import TargetAudience from "@/components/TargetAudience";
import VisionMission from "@/components/VisionMission";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <WhoWeAre />
      <MindProtocol />
      <FivePillars />
      <IndividualLayers />
      <TargetAudience />
      <VisionMission />
      <CTA />
      <Footer />
    </main>
  );
}

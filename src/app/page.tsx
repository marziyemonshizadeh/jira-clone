import { HeroSection } from "./_component/HeroSection";
import { AiEraSection } from "./_component/AiEraSection";
import { KanbanShowcaseSection } from "./_component/KanbanShowcaseSection";
import { CapabilitiesSection } from "./_component/CapabilitiesSection";
import { SocialProofSection } from "./_component/SocialProofSection";
import { LatestUpdatesSection } from "./_component/LatestUpdatesSection";
import { TeamworkCtaSection } from "./_component/TeamworkCtaSection";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";

export default async function Home() {
  return (
    <div
      className="flex min-h-screen flex-col bg-white text-slate-900"
      dir="rtl"
    >
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AiEraSection />
        <KanbanShowcaseSection />
        <CapabilitiesSection />
        <SocialProofSection />
        <LatestUpdatesSection />
        <TeamworkCtaSection />
      </main>
      <Footer />
    </div>
  );
}

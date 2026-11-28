import { HeroSection } from "./_component/HeroSection";
import { AiEraSection } from "./_component/AiEraSection";
import { KanbanShowcaseSection } from "./_component/KanbanShowcaseSection";
import { CapabilitiesSection } from "./_component/CapabilitiesSection";
import { SocialProofSection } from "./_component/SocialProofSection";
import { LatestUpdatesSection } from "./_component/LatestUpdatesSection";
import { TeamworkCtaSection } from "./_component/TeamworkCtaSection";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { redirect } from "next/navigation";
import { getUser } from "@/lib/utils/authUtility";

export default async function Home() {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  console.log(user);
  // {
//   _id: new ObjectId('6b048932d79e63af2cc13e4c'),
//   userName: 'm_monshizade',
//   email: 'monshizademarziye1@gmail.com',
//   __v: 0
// }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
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

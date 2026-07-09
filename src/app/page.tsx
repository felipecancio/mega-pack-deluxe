import { StickyCTA } from "@/components/StickyCTA";
import { Hero } from "@/components/sections/Hero";
import { ExclusiveOffer } from "@/components/sections/ExclusiveOffer";
import { Benefits } from "@/components/sections/Benefits";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden pb-24 md:pb-0">
      <Hero />
      <ExclusiveOffer />
      <Benefits />
      <FinalCTA />
      <Footer />
      <StickyCTA />
    </main>
  );
}

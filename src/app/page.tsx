import { Loader } from "@/components/loader";
import { Hero } from "@/components/hero";
import { Infrastructure3D } from "@/components/infrastructure-3d";
import { GrowthJourney } from "@/components/growth-journey";
import { Pricing } from "@/components/pricing";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative bg-transparent min-h-screen block">
      <Loader />
      
      {/* SaaS Content Flow */}
      <Hero />
      <Infrastructure3D />
      <GrowthJourney />
      <Pricing />
      
      <Footer />
    </main>
  );
}

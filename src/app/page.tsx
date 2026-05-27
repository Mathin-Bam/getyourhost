import { Loader } from "@/components/loader";
import { Cursor } from "@/components/cursor";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Infrastructure3D } from "@/components/infrastructure-3d";
import { BentoGrid } from "@/components/bento-grid";
import { Pricing } from "@/components/pricing";
import { Stats } from "@/components/stats";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative">
      <Loader />
      <Cursor />
      
      <Hero />
      <Marquee />
      <Infrastructure3D />
      <BentoGrid />
      <Pricing />
      <Stats />
      <Footer />
    </main>
  );
}

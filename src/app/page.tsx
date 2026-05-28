import { Loader } from "@/components/loader";
import { Hero } from "@/components/hero";
import { BentoGrid } from "@/components/bento-grid";
import { Pricing } from "@/components/pricing";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative bg-transparent min-h-screen flex flex-col justify-between">
      <Loader />
      
      {/* SaaS Content Flow */}
      <Hero />
      <BentoGrid />
      <Pricing />
      
      <Footer />
    </main>
  );
}

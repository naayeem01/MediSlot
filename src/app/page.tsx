import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import FortClinic from "@/components/FortClinic";
import AISection from "@/components/AISection";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />
      <FortClinic />
      <AISection />
      <HowItWorks />
      <Pricing />
      <Contact />
    </>
  );
}

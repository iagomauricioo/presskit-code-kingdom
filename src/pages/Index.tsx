import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Mechanics } from "@/components/Mechanics";
import { Worlds } from "@/components/Worlds";
import { Allies } from "@/components/Allies";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Story />
      <Mechanics />
      <Worlds />
      <Allies />
      <Footer />
    </div>
  );
};

export default Index;

import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-kingdom.jpg";
import { Code2, Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-magic rounded-full animate-float opacity-60" />
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-code rounded-full animate-float opacity-40" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-royal rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }} />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20 text-center animate-slide-up">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Code2 className="w-8 h-8 text-magic animate-glow-pulse" />
          <Sparkles className="w-6 h-6 text-royal animate-glow-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">
          Code Kingdom
        </h1>
        
        <p className="text-2xl md:text-4xl font-semibold mb-8 text-foreground max-w-4xl mx-auto leading-tight">
          Seu teclado é sua espada.<br />
          Seu código, sua magia.<br />
          <span className="text-royal animate-glow-pulse">O reino precisa de você!</span>
        </p>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Embarque em uma jornada épica onde programar Java e Spring Boot se torna uma aventura RPG inesquecível
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="hero" size="lg" className="text-lg px-8 py-6 shadow-magic hover:shadow-royal transition-all duration-300">
            Começar a Aventura
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-2 border-primary hover:bg-primary/10">
            Saiba Mais
          </Button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

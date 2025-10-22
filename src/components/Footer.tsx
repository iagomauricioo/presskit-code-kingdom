import { Button } from "@/components/ui/button";
import { Code2, Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative py-20 px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-shadow" />
      <div className="absolute inset-0 bg-gradient-magic opacity-30" />
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* CTA Section */}
          <div className="mb-12 animate-slide-up">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Code2 className="w-10 h-10 text-magic animate-glow-pulse" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Pronto para a Aventura?
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Embarque agora em Code Kingdom e transforme o aprendizado de programação 
              em uma jornada épica inesquecível!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6 shadow-magic hover:shadow-royal transition-all duration-300">
                Iniciar Jornada
              </Button>
            </div>
          </div>

          {/* Divider */}
          <div className="w-32 h-1 bg-gradient-hero mx-auto my-12" />

          {/* Credits */}
          <div className="space-y-4 text-muted-foreground">
            <div className="flex items-center justify-center gap-2">
              <span>Feito por Iago Mauricio</span>
              <Github className="w-4 h-4 text-destructive fill-destructive animate-glow-pulse" />
              <span>para desenvolvedores que amam RPGs</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="hover:text-magic transition-colors">Sobre o Jogo</a>
              <a href="#" className="hover:text-magic transition-colors">Contato</a>
              <a href="#" className="hover:text-magic transition-colors">Imprensa</a>
              <a href="#" className="hover:text-magic transition-colors">Comunidade</a>
            </div>

            <p className="text-sm">
              © 2025 Code Kingdom. Aprenda Java e Spring Boot jogando.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-hero" />
    </footer>
  );
};

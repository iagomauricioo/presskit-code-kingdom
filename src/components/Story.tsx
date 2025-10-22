import { Card } from "@/components/ui/card";
import { AlertTriangle, Shield, Sword } from "lucide-react";

export const Story = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-magic opacity-50" />
      
      <div className="container relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            O Chamado
          </h2>
          <div className="w-24 h-1 bg-gradient-royal mx-auto mb-8" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="p-8 bg-card/80 backdrop-blur-sm border-2 border-destructive/30 hover:border-destructive hover:shadow-glow transition-all duration-300 animate-slide-up">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-destructive/20 rounded-full">
                <AlertTriangle className="w-12 h-12 text-destructive" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-destructive text-center">A Ameaça</h3>
            <p className="text-muted-foreground text-center leading-relaxed">
              Das profundezas do <span className="text-destructive font-semibold">Console Abissal</span>, 
              surge o temível <span className="text-destructive font-semibold">Bug Sombrio</span>, 
              corrompendo códigos e espalhando exceções fatais por toda Springlândia.
            </p>
          </Card>

          <Card className="p-8 bg-card/80 backdrop-blur-sm border-2 border-code/30 hover:border-code hover:shadow-glow transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-code/20 rounded-full">
                <Sword className="w-12 h-12 text-code" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-code text-center">Sua Missão</h3>
            <p className="text-muted-foreground text-center leading-relaxed">
              Como um <span className="text-code font-semibold">Desenvolvedor Júnior</span> recém-chegado 
              à Aldeia dos Fundamentos, você foi convocado pelo <span className="text-royal font-semibold">Rei de Springlândia</span> para 
              restaurar a ordem no reino.
            </p>
          </Card>

          <Card className="p-8 bg-card/80 backdrop-blur-sm border-2 border-spring/30 hover:border-spring hover:shadow-glow transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-spring/20 rounded-full">
                <Shield className="w-12 h-12 text-spring" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-spring text-center">A Promessa</h3>
            <p className="text-muted-foreground text-center leading-relaxed">
              Transforme o aprendizado de <span className="text-spring font-semibold">Java e Spring Boot</span> em 
              uma jornada épica, dominando a arte da programação enquanto salva o reino da destruição.
            </p>
          </Card>
        </div>

        <div className="mt-16 max-w-4xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl italic text-muted-foreground border-l-4 border-magic pl-6">
            "Antigamente, o conhecimento de programação era o poder supremo, mantido pelos 
            <span className="text-magic font-semibold not-italic"> Arquitetos das Anotações</span>. 
            Agora, cabe a você restaurar essa sabedoria perdida."
          </blockquote>
        </div>
      </div>
    </section>
  );
};

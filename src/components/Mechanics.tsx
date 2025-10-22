import { Card } from "@/components/ui/card";
import { Code, Lock, Map, TrendingUp } from "lucide-react";

export const Mechanics = () => {
  const mechanics = [
    {
      icon: Code,
      title: "Programação é Gameplay",
      description: "Escreva código Java real para resolver quebra-cabeças de lógica usando loops, condicionais e estruturas de dados.",
      color: "magic"
    },
    {
      icon: Lock,
      title: "Desbloqueie Áreas",
      description: "Use suas habilidades de programação para abrir portais, desativar armadilhas e acessar regiões secretas do reino.",
      color: "code"
    },
    {
      icon: Map,
      title: "Derrote Inimigos",
      description: "Enfrente bugs e exceções fatais escrevendo código correto e otimizado para derrotar os chefes de cada região.",
      color: "destructive"
    },
    {
      icon: TrendingUp,
      title: "Evolua Seu Personagem",
      description: "Progrida de Desenvolvedor Júnior até Arquiteto Real, desbloqueando novas habilidades e poderes de código.",
      color: "spring"
    }
  ];

  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            A Magia do Código
          </h2>
          <div className="w-24 h-1 bg-gradient-hero mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Em Code Kingdom, <span className="text-primary font-semibold">programar não é apenas uma mecânica</span> — 
            é o coração da experiência. Cada linha de código que você escreve molda sua jornada.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {mechanics.map((mechanic, index) => {
            const Icon = mechanic.icon;
            return (
              <Card 
                key={index}
                className={`p-8 bg-card/80 backdrop-blur-sm border-2 border-${mechanic.color}/30 hover:border-${mechanic.color} hover:shadow-glow transition-all duration-300 animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 bg-${mechanic.color}/20 rounded-lg flex-shrink-0`}>
                    <Icon className={`w-8 h-8 text-${mechanic.color}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{mechanic.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{mechanic.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-code/10 border-2 border-primary max-w-4xl mx-auto">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Condição de Vitória</h3>
            <p className="text-lg md:text-xl text-muted-foreground mb-6">
              Torne-se o <span className="text-royal font-bold">Arquiteto Real</span>, demonstrando 
              domínio completo de <span className="text-spring font-semibold">Java + Spring Boot + APIs</span> e 
              derrotando todos os chefes que ameaçam Springlândia.
            </p>
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-royal/20 rounded-full border border-royal">
              <span className="text-royal font-bold text-lg">🏆</span>
              <span className="text-foreground font-semibold">Arquiteto Real</span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

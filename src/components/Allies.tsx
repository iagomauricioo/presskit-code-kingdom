import { Card } from "@/components/ui/card";
import { BookOpenText, Hammer, Database, Crown } from "lucide-react";

export const Allies = () => {
  const allies = [
    {
      name: "Mestre Orion",
      role: "O Mentor Supremo",
      icon: BookOpenText,
      description: "Um antigo mago do código que guiará sua jornada. Seu grimório sagrado, o Javadoc, contém todo o conhecimento ancestral da programação.",
      specialty: "Fundamentos de Java e Boas Práticas",
      color: "magic"
    },
    {
      name: "Lira, a Ferreira de Código",
      role: "Mestra das Coleções",
      icon: Hammer,
      description: "Com suas forjas místicas, Lira ensina a arte de moldar estruturas de dados. Especialista em ArrayList, Map e outras coleções poderosas.",
      specialty: "Collections e Estruturas de Dados",
      color: "code"
    },
    {
      name: "Lady Selene",
      role: "Guardiã do Banco do Reino",
      icon: Database,
      description: "Protetora dos dados de Springlândia, ela domina os segredos da camada de serviço. Seu grimório está repleto de @Services sagrados.",
      specialty: "Arquitetura em Camadas e Serviços",
      color: "spring"
    },
    {
      name: "O Rei de Springlândia",
      role: "Soberano do Reino",
      icon: Crown,
      description: "Símbolo máximo da ordem e da justiça. Foi ele quem convocou você para esta aventura épica e restaurar a paz em suas terras.",
      specialty: "Sabedoria e Liderança",
      color: "royal"
    }
  ];

  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Aliados e Arquitetos
          </h2>
          <div className="w-24 h-1 bg-gradient-hero mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Conheça os sábios e poderosos NPCs que guiarão você através dos desafios de Springlândia
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {allies.map((ally, index) => {
            const Icon = ally.icon;
            return (
              <Card 
                key={index}
                className={`p-8 bg-card/80 backdrop-blur-sm border-2 border-${ally.color}/30 hover:border-${ally.color} hover:shadow-glow transition-all duration-300 animate-slide-up group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-6">
                  <div className={`p-4 bg-${ally.color}/20 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-10 h-10 text-${ally.color}`} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-bold mb-1 text-foreground">
                      {ally.name}
                    </h3>
                    <p className={`text-sm font-semibold text-${ally.color} mb-4 uppercase tracking-wide`}>
                      {ally.role}
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {ally.description}
                    </p>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 bg-${ally.color}/10 rounded-full border border-${ally.color}/30`}>
                      <span className="text-xs font-semibold text-muted-foreground uppercase">Especialidade:</span>
                      <span className={`text-sm font-bold text-${ally.color}`}>{ally.specialty}</span>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Card className="inline-block p-8 bg-gradient-to-br from-royal/20 to-magic/20 border-2 border-royal">
            <p className="text-xl md:text-2xl font-semibold text-foreground mb-2">
              "Com a sabedoria destes aliados ao seu lado..."
            </p>
            <p className="text-lg text-muted-foreground">
              Você estará pronto para enfrentar qualquer desafio que Code Kingdom apresentar!
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

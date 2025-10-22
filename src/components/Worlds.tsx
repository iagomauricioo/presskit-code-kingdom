import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import fundamentosImage from "@/assets/world-fundamentos.jpg";
import springbootImage from "@/assets/world-springboot.jpg";
import apisImage from "@/assets/world-apis.jpg";
import { BookOpen, Building2, Shield } from "lucide-react";

export const Worlds = () => {
  const worlds = [
    {
      name: "Aldeia dos Fundamentos",
      image: fundamentosImage,
      icon: BookOpen,
      concept: "Java Básico e Fundamentos",
      description: "Um vilarejo acolhedor onde ferreiros moldam classes e mentores ensinam os alicerces da programação.",
      elements: ["Classe Produto (getters/setters)", "ArrayList e Collections", "Loops for/while"],
      boss: {
        name: "Espírito do NullPointer",
        description: "Se alimenta de objetos não inicializados"
      },
      color: "spring"
    },
    {
      name: "Cidade do Spring Boot",
      image: springbootImage,
      icon: Building2,
      concept: "Construção de Aplicações e Serviços",
      description: "O coração do reino, repleto de comércio digital e lar dos Arquitetos das Anotações.",
      elements: ["@RestController", "@Service", "Injeção de Dependências"],
      boss: {
        name: "Erro 500",
        description: "Golem gigante que surge quando o código quebra no servidor"
      },
      color: "code"
    },
    {
      name: "Fortaleza das APIs",
      image: apisImage,
      icon: Shield,
      concept: "Design, Autenticação e Segurança REST",
      description: "Cidadela tecnológica nas fronteiras, com portões de endpoints e muralhas de segurança.",
      elements: ["Rotas RESTful", "Swagger/OpenAPI", "Autenticação e Segurança"],
      boss: {
        name: "Corsário 404",
        description: "Pirata espectral que sequestra rotas e esconde recursos"
      },
      color: "magic"
    }
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="container relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Os Mundos de Springlândia
          </h2>
          <div className="w-24 h-1 bg-gradient-royal mx-auto mb-8" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Três regiões épicas, cada uma representando um pilar fundamental do conhecimento que você deve dominar
          </p>
        </div>

        <div className="space-y-16 max-w-6xl mx-auto">
          {worlds.map((world, index) => {
            const Icon = world.icon;
            const isEven = index % 2 === 0;
            
            return (
              <Card 
                key={index}
                className={`overflow-hidden bg-card/80 backdrop-blur-sm border-2 border-${world.color}/30 hover:border-${world.color} hover:shadow-magic transition-all duration-500 animate-slide-up`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={`grid md:grid-cols-2 gap-0 ${!isEven ? 'md:grid-flow-col-dense' : ''}`}>
                  {/* Image */}
                  <div className={`relative h-64 md:h-auto ${!isEven ? 'md:col-start-2' : ''}`}>
                    <img 
                      src={world.image} 
                      alt={world.name}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${isEven ? 'from-background/80 to-transparent' : 'from-transparent to-background/80'}`} />
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <div className={`flex items-center gap-3 mb-4`}>
                      <div className={`p-2 bg-${world.color}/20 rounded-lg`}>
                        <Icon className={`w-6 h-6 text-${world.color}`} />
                      </div>
                      <Badge variant="outline" className={`border-${world.color} text-${world.color}`}>
                        Mundo {index + 1}
                      </Badge>
                    </div>

                    <h3 className="text-3xl md:text-4xl font-bold mb-3 text-foreground">
                      {world.name}
                    </h3>
                    
                    <p className={`text-lg font-semibold text-${world.color} mb-4`}>
                      {world.concept}
                    </p>

                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {world.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                        Elementos Chave
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {world.elements.map((element, i) => (
                          <Badge key={i} className="bg-muted text-foreground">
                            {element}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className={`p-4 bg-destructive/10 border-l-4 border-destructive rounded`}>
                      <h4 className="font-bold text-destructive mb-1 flex items-center gap-2">
                        ⚔️ Boss: {world.boss.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">{world.boss.description}</p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

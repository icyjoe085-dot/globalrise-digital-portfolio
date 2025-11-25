import { Target, Eye, Lightbulb, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Eye,
      title: "Notre Vision",
      description:
        "Devenir le partenaire de référence pour les entreprises cherchant à innover et à se développer dans l'écosystème digital.",
    },
    {
      icon: Target,
      title: "Notre Mission",
      description:
        "Accompagner nos clients dans leur transformation digitale en proposant des solutions technologiques innovantes et performantes.",
    },
    {
      icon: Lightbulb,
      title: "Notre Approche",
      description:
        "Nous identifions les problématiques de nos clients et créons des solutions sur-mesure qui répondent à leurs besoins spécifiques.",
    },
  ];

  const values = [
    "Innovation continue",
    "Excellence technique",
    "Satisfaction client",
    "Agilité et adaptabilité",
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            À propos de{" "}
            <span className="text-gradient">GLOBALRISE DIGITAL</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Une startup ambitieuse dédiée à l'innovation digitale et à la création
            de solutions technologiques qui transforment les entreprises.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-8 hover:shadow-glow transition-all duration-300 border-border/50 bg-card"
              >
                <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-primary">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 lg:p-12 bg-gradient-to-br from-card to-secondary/20 border-border/50">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">
                  Problème & Solution
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  De nombreuses entreprises peinent à digitaliser leurs processus
                  et à exploiter le plein potentiel des technologies modernes.
                </p>
                <p className="text-foreground font-medium leading-relaxed">
                  GLOBALRISE DIGITAL apporte une expertise technique pointue et
                  une approche personnalisée pour transformer ces défis en
                  opportunités de croissance.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Nos Valeurs</h4>
                <ul className="space-y-3">
                  {values.map((value, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;

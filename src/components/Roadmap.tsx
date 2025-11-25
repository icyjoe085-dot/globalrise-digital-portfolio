import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Circle, Target } from "lucide-react";

const Roadmap = () => {
  const milestones = [
    {
      quarter: "Q4 2023",
      title: "Lancement de la startup",
      status: "completed",
      achievements: [
        "Constitution de l'équipe fondatrice",
        "Définition de la vision et mission",
        "Premiers clients pilotes",
      ],
    },
    {
      quarter: "Q1 2024",
      title: "Développement de l'offre",
      status: "completed",
      achievements: [
        "Lancement de 3 services clés",
        "Partenariats stratégiques",
        "Certification ISO 27001",
      ],
    },
    {
      quarter: "Q2 2024",
      title: "Expansion et croissance",
      status: "completed",
      achievements: [
        "10+ projets réalisés",
        "Équipe de 15 personnes",
        "Ouverture bureau Paris",
      ],
    },
    {
      quarter: "Q3 2024",
      title: "Innovation et IA",
      status: "in-progress",
      achievements: [
        "Intégration solutions IA",
        "Nouveau service AI Consulting",
        "Recherche & Développement",
      ],
    },
    {
      quarter: "Q4 2024",
      title: "Consolidation",
      status: "upcoming",
      achievements: [
        "Levée de fonds Série A",
        "Expansion internationale",
        "50+ collaborateurs",
      ],
    },
    {
      quarter: "2025",
      title: "Leadership marché",
      status: "upcoming",
      achievements: [
        "Top 3 acteurs français",
        "100+ clients entreprises",
        "Nouveaux bureaux Europe",
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-primary" />;
      case "in-progress":
        return <Target className="h-5 w-5 text-primary animate-pulse" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-primary/10 text-primary hover:bg-primary/20">Réalisé</Badge>;
      case "in-progress":
        return <Badge className="bg-primary/10 text-primary hover:bg-primary/20">En cours</Badge>;
      default:
        return <Badge variant="outline">À venir</Badge>;
    }
  };

  return (
    <section id="roadmap" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Notre <span className="text-gradient">Roadmap</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Suivez notre évolution et découvrez nos objectifs pour les prochains
            trimestres. Ensemble, construisons l'avenir du digital.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute left-8 top-8 w-4 h-4 rounded-full bg-background border-2 border-primary transform -translate-x-1/2 hidden md:block"></div>

                  <Card className="md:ml-20 p-6 lg:p-8 hover:shadow-glow transition-all duration-300 border-border/50 bg-card">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(milestone.status)}
                        <div>
                          <h3 className="text-xl font-semibold">
                            {milestone.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {milestone.quarter}
                          </p>
                        </div>
                      </div>
                      {getStatusBadge(milestone.status)}
                    </div>

                    <ul className="space-y-2">
                      {milestone.achievements.map((achievement, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;

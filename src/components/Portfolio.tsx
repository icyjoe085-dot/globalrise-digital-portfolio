import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, TrendingUp } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "Plateforme E-commerce",
      description:
        "Solution complète de commerce en ligne avec paiement sécurisé et gestion des stocks.",
      tags: ["React", "Node.js", "Stripe"],
      results: "+150% de conversions",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Application Mobile Banking",
      description:
        "Application bancaire mobile avec authentification biométrique et gestion de comptes.",
      tags: ["React Native", "Firebase", "AI"],
      results: "50K+ utilisateurs",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Dashboard Analytics",
      description:
        "Tableau de bord analytique en temps réel pour le suivi des performances business.",
      tags: ["Next.js", "PostgreSQL", "Charts"],
      results: "Données en temps réel",
      color: "from-emerald-500 to-teal-500",
    },
    {
      title: "Système CRM",
      description:
        "Plateforme de gestion de la relation client avec automatisation et IA.",
      tags: ["TypeScript", "GraphQL", "OpenAI"],
      results: "+200% productivité",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Marketplace SaaS",
      description:
        "Marketplace pour services SaaS avec intégrations multiples et facturation automatisée.",
      tags: ["Vue.js", "Python", "AWS"],
      results: "100+ intégrations",
      color: "from-indigo-500 to-blue-500",
    },
    {
      title: "Plateforme EdTech",
      description:
        "Solution d'apprentissage en ligne avec vidéos, quiz et certification.",
      tags: ["React", "MongoDB", "WebRTC"],
      results: "10K+ étudiants",
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Notre <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Découvrez nos réalisations et les résultats concrets obtenus pour nos
            clients à travers divers secteurs d'activité.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-glow transition-all duration-300 border-border/50 bg-card"
            >
              {/* Header with gradient */}
              <div className={`h-48 bg-gradient-to-br ${project.color} relative`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <ExternalLink className="h-5 w-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="text-xs bg-secondary/50"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Results */}
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <TrendingUp className="h-4 w-4" />
                  {project.results}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

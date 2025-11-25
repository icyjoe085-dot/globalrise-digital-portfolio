import { Card } from "@/components/ui/card";
import {
  Smartphone,
  Globe,
  Database,
  Cpu,
  Cloud,
  Lock,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Développement Web",
      description:
        "Création de sites et applications web modernes, performants et responsive.",
      benefits: [
        "Design UX/UI moderne",
        "Technologies React & Next.js",
        "SEO optimisé",
      ],
    },
    {
      icon: Smartphone,
      title: "Applications Mobile",
      description:
        "Développement d'applications mobiles natives et cross-platform.",
      benefits: [
        "iOS & Android",
        "Performance optimale",
        "Expérience utilisateur fluide",
      ],
    },
    {
      icon: Database,
      title: "Solutions Backend",
      description:
        "Architecture backend robuste et scalable pour vos applications.",
      benefits: [
        "APIs RESTful & GraphQL",
        "Base de données optimisée",
        "Infrastructure cloud",
      ],
    },
    {
      icon: Cpu,
      title: "Intelligence Artificielle",
      description:
        "Intégration de solutions IA pour automatiser et optimiser vos processus.",
      benefits: [
        "Machine Learning",
        "Analyse prédictive",
        "Automatisation intelligente",
      ],
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      description:
        "Déploiement et gestion d'infrastructure cloud sécurisée et évolutive.",
      benefits: [
        "AWS, Azure, GCP",
        "CI/CD automatisé",
        "Monitoring 24/7",
      ],
    },
    {
      icon: Lock,
      title: "Cybersécurité",
      description:
        "Protection de vos données et systèmes contre les menaces numériques.",
      benefits: [
        "Audit de sécurité",
        "Conformité RGPD",
        "Protection des données",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Nos <span className="text-gradient">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Des solutions complètes pour accompagner votre transformation digitale
            de A à Z avec expertise et innovation.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group p-6 lg:p-8 hover:shadow-glow transition-all duration-300 border-border/50 bg-card hover:border-primary/50"
              >
                <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 group-hover:bg-gradient-primary transition-all duration-300">
                  <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.benefits.map((benefit, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

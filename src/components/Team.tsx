import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Linkedin, Twitter } from "lucide-react";

const Team = () => {
  const team = [
    {
      name: "steven mpiokolo divinga",
      role: "directeur de resource humaine .",
      bio: "15 ans d'expérience dans la tech et l'entrepreneuriat. Passionnée par l'innovation digitale.",
      initials: "SC",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "icy joel",
      role: "CTO & Co-fondateur",
      bio: "Expert en developement web, en science de donnnee et intelligence artificiel ..",
      initials: "MD",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Makali ntamwengue BOB",
      role: "Directeur de marketing",
      bio: "Spécialiste en gestion de produit avec un focus sur l'expérience utilisateur optimale.",
      initials: "AP",
      color: "from-emerald-500 to-teal-500",
    },
    {
      name: "Thomas Martin",
      role: "Lead Developer",
      bio: "Full-stack developer passionné par les nouvelles technologies et le code propre.",
      initials: "TM",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Lisa Wang",
      role: "Product Manager",
      bio: "Spécialiste en gestion de produit avec un focus sur l'expérience utilisateur optimale.",
      initials: "LW",
      color: "from-indigo-500 to-blue-500",
    },
    {
      name: "Alex Rodriguez",
      role: "DevOps Engineer",
      bio: "Expert en infrastructure cloud et automatisation des déploiements.",
      initials: "AR",
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="team" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Notre <span className="text-gradient">Équipe</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Une équipe passionnée et talentueuse, unie par la volonté de créer des
            solutions digitales exceptionnelles.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {team.map((member, index) => (
            <Card
              key={index}
              className="group text-center p-8 hover:shadow-glow transition-all duration-300 border-border/50 bg-card"
            >
              {/* Avatar */}
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <Avatar className="w-24 h-24 border-4 border-background shadow-lg">
                    <AvatarFallback
                      className={`bg-gradient-to-br ${member.color} text-white text-2xl font-semibold`}
                    >
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full border-4 border-background"></div>
                </div>
              </div>

              {/* Info */}
              <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
              <p className="text-primary font-medium mb-4">{member.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {member.bio}
              </p>

              {/* Social Links */}
              <div className="flex justify-center gap-3">
                <button className="w-10 h-10 rounded-full bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/btn">
                  <Linkedin className="h-4 w-4 text-muted-foreground group-hover/btn:text-primary transition-colors" />
                </button>
                <button className="w-10 h-10 rounded-full bg-secondary hover:bg-primary/10 flex items-center justify-center transition-colors group/btn">
                  <Twitter className="h-4 w-4 text-muted-foreground group-hover/btn:text-primary transition-colors" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

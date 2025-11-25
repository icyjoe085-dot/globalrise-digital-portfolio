import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Jean Dupont",
      role: "CEO, TechCorp",
      content:
        "GLOBALRISE DIGITAL a transformé notre vision en une solution digitale exceptionnelle. Leur expertise et leur professionnalisme sont remarquables.",
      rating: 5,
      initials: "JD",
      company: "TechCorp",
    },
    {
      name: "Sophie Martin",
      role: "Founder, StartupLab",
      content:
        "Une équipe réactive, créative et très compétente. Ils ont dépassé toutes nos attentes en termes de qualité et de délais.",
      rating: 5,
      initials: "SM",
      company: "StartupLab",
    },
    {
      name: "Ahmed Hassan",
      role: "CTO, InnovateX",
      content:
        "Le meilleur partenaire pour nos projets digitaux. Ils comprennent nos besoins et proposent des solutions innovantes et efficaces.",
      rating: 5,
      initials: "AH",
      company: "InnovateX",
    },
  ];

  const partners = [
    "Microsoft",
    "Google Cloud",
    "AWS",
    "Stripe",
    "Vercel",
    "MongoDB",
  ];

  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Ce que disent nos <span className="text-gradient">clients</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            La satisfaction de nos clients est notre priorité absolue. Découvrez
            leurs témoignages.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-20 lg:mb-32">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 lg:p-8 hover:shadow-glow transition-all duration-300 border-border/50 bg-card relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/20" />
              
              <div className="flex items-center gap-4 mb-6">
                <Avatar className="w-14 h-14 border-2 border-primary/20">
                  <AvatarFallback className="bg-gradient-primary text-white font-semibold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">
                "{testimonial.content}"
              </p>

              <div className="text-sm font-medium text-primary">
                {testimonial.company}
              </div>
            </Card>
          ))}
        </div>

        {/* Partners */}
        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-8">
            Ils nous font confiance
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="text-muted-foreground font-semibold text-lg hover:text-primary transition-colors"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

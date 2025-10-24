import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HardHat, Wrench, ArrowUpRightSquare, Users } from "lucide-react";

const services = [
  {
    icon: <HardHat className="h-10 w-10 text-primary-foreground" />,
    title: "Conception & Installation",
    description: "Des ascenseurs sur mesure, du concept à la mise en service, respectant les normes les plus strictes."
  },
  {
    icon: <Wrench className="h-10 w-10 text-primary-foreground" />,
    title: "Maintenance & Réparation",
    description: "Assurez la longévité et la performance de vos installations avec nos contrats de maintenance et service d'urgence 24/7."
  },
  {
    icon: <ArrowUpRightSquare className="h-10 w-10 text-primary-foreground" />,
    title: "Modernisation",
    description: "Donnez une nouvelle vie à vos ascenseurs avec nos solutions qui améliorent la sécurité, l'efficacité et l'esthétique."
  },
  {
    icon: <Users className="h-10 w-10 text-primary-foreground" />,
    title: "Ascenseurs Spécifiques",
    description: "Ascenseurs panoramiques, monte-charges, ascenseurs pour PMR, nous avons la solution adaptée à chaque projet."
  }
];

export function Services() {
  return (
    <section id="services" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Des solutions complètes pour tous vos besoins</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Que vous construisiez, entreteniez ou modernisiez, nous avons l'expertise pour vous accompagner.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="text-center flex flex-col items-center bg-secondary hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-2">
              <CardHeader className="items-center pb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  {service.icon}
                </div>
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

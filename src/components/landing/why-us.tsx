import { Award, ShieldCheck, Cpu, Headphones, Gem } from "lucide-react";

const reasons = [
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: "Expertise reconnue",
    description: "Des années d'expérience et une équipe d'experts qualifiés à votre service."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Sécurité avant tout",
    description: "Conformité aux normes de sécurité les plus rigoureuses pour une utilisation sans souci."
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: "Innovation & Technologie",
    description: "À la pointe de la technologie pour des ascenseurs performants et éco-énergétiques."
  },
  {
    icon: <Headphones className="h-8 w-8 text-primary" />,
    title: "Service client dédié",
    description: "Un accompagnement personnalisé et une réactivité optimale pour toutes vos demandes."
  },
  {
    icon: <Gem className="h-8 w-8 text-primary" />,
    title: "Qualité & Fiabilité",
    description: "Des matériaux de haute qualité pour des installations robustes et durables."
  }
];

export function WhyUs() {
  return (
    <section id="pourquoi-nous" className="py-12 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Votre tranquillité d'esprit, notre priorité</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nous nous engageons à fournir un service et des produits qui dépassent vos attentes.
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 max-w-7xl mx-auto">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex flex-col items-center text-center space-y-3">
              <div className="p-4 bg-primary/10 rounded-full">
                {reason.icon}
              </div>
              <h3 className="font-bold text-lg text-primary">{reason.title}</h3>
              <p className="text-sm text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

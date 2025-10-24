
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quelle est la durée de vie moyenne d'un ascenseur ?",
    answer:
      "La durée de vie d'un ascenseur bien entretenu est généralement de 20 à 30 ans. Cependant, des modernisations régulières peuvent prolonger considérablement sa longévité et garantir sa conformité avec les normes de sécurité actuelles.",
  },
  {
    question: "Proposez-vous des contrats de maintenance ?",
    answer:
      "Oui, nous proposons plusieurs types de contrats de maintenance adaptés à vos besoins, qu'il s'agisse d'un immeuble résidentiel, de bureaux ou d'un centre commercial. Nos contrats garantissent des visites régulières, une intervention rapide en cas de panne et la maintenance préventive de votre installation.",
  },
  {
    question: "En cas de panne, quel est votre délai d'intervention ?",
    answer:
      "Nous offrons un service de dépannage d'urgence disponible 24h/24 et 7j/7. Selon votre contrat et la nature de l'urgence, nos techniciens s'efforcent d'intervenir dans les plus brefs délais pour minimiser les désagréments.",
  },
  {
    question: "Comment puis-je obtenir un devis pour une nouvelle installation ?",
    answer:
      "Vous pouvez nous contacter directement par téléphone ou en remplissant le formulaire sur notre site. Un de nos experts prendra rendez-vous avec vous pour évaluer vos besoins, analyser les spécificités de votre bâtiment et vous fournir un devis détaillé et gratuit.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Questions fréquentes</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trouvez ici les réponses aux questions les plus courantes.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

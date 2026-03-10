import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, Zap, ShieldAlert, Bug } from "lucide-react";
import { Button } from "@/components/ui/button";

const faqData = [
  {
    question: "How much does wasp nest removal cost?",
    answer: "Professional wasp nest removal typically costs between $150-$400 depending on nest size, location, and accessibility. Emergency or hard-to-reach nests may cost more."
  },
  {
    question: "Is it safe to live near a wasp nest?",
    answer: "No—wasp nests near homes pose serious risks, especially to those allergic to stings. Professional removal should be pursued promptly for safety."
  },
  {
    question: "What to do when you find a wasp nest?",
    answer: "1) Keep distance and avoid disturbing the nest, 2) Keep children and pets away, 3) Don't attempt DIY removal for large nests, 4) Call a professional wasp removal specialist immediately."
  },
  {
    question: "Does homeowners insurance cover wasp nest removal?",
    answer: "Most policies don't cover pest control including wasp removal. Standalone extermination services are typically out-of-pocket expenses."
  },
  {
    question: "Can wasp nests be removed without damaging property?",
    answer: "Yes—professional removal uses targeted treatments and specialized equipment to eliminate wasps while minimizing any impact to your home structure."
  },
  {
    question: "How long does wasp nest removal take?",
    answer: "Most removals take 30-60 minutes depending on nest size and location. Treatment is immediate, though activity may continue for several hours."
  },
  {
    question: "Is professional wasp removal worth it?",
    answer: "Absolutely—attempting DIY removal can lead to multiple stings, allergic reactions, and incomplete elimination. Professionals have the equipment and expertise for safe removal."
  },
  {
    question: "What causes wasps to build nests near homes?",
    answer: "Wasps seek sheltered locations with easy access to food and water. Eaves, decks, attics, and sheds provide ideal nesting sites near human dwellings."
  },
  {
    question: "How effective is professional wasp extermination?",
    answer: "Professional treatments using commercial-grade insecticides are highly effective when applied by certified technicians. Most nests are eliminated within 24 hours."
  },
  {
    question: "Will wasps return after nest removal?",
    answer: "If completely removed and the area treated, wasps typically won't return to the same spot. However, preventive measures help keep new colonies from forming nearby."
  },
  {
    question: "What is the best method to remove a wasp nest?",
    answer: "Professional extermination using aerosol sprays designed for wasps, applied at dusk when the colony is less active. Safety equipment and proper technique are essential."
  },
  {
    question: "How often do wasps rebuild nests after removal?",
    answer: "Wasps rarely rebuild in the exact same location if properly treated. However, favorable conditions may attract new queens to build nearby in subsequent seasons."
  },
  {
    question: "Can I remove a wasp nest myself?",
    answer: "Small, accessible nests might be DIY-safe with proper protective gear and evening treatment. Large nests, high locations, or aggressive species require professional removal."
  },
  {
    question: "What are signs of a wasp infestation?",
    answer: "Increased wasp activity, visible nest construction, buzzing sounds near entry points, wasps entering ground holes, or finding dead wasps around your property."
  },
  {
    question: "Does wasp removal require immediate action?",
    answer: "Yes—colonies grow exponentially through summer, increasing sting risks. Early removal is safer, easier, and often less expensive than waiting."
  },
  {
    question: "How long do wasp removal results last?",
    answer: "Properly executed removal provides immediate results. The specific nest won't return, though preventive measures help avoid new nests in the future."
  },
  {
    question: "Can wasp stings cause health problems?",
    answer: "Yes—stings can cause severe allergic reactions in some individuals. Multiple stings are dangerous even for non-allergic people. Immediate medical attention may be required."
  },
  {
    question: "What questions should I ask a wasp removal specialist?",
    answer: "Ask about experience, safety protocols, treatment methods, guarantees offered, pricing structure, and whether they provide preventive recommendations."
  },
  {
    question: "Is night removal better than daytime?",
    answer: "Yes—wasps are less active at dusk and dawn, making evening treatment safer and more effective as the entire colony is present in the nest."
  },
  {
    question: "Can poor property maintenance attract wasps?",
    answer: "Yes—unsealed cracks, open trash cans, standing water, and overripe fruit attract wasps. Proper maintenance and sanitation help prevent infestations."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-600/5 -skew-x-12 translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20 px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-600 text-white mb-6 uppercase tracking-[0.2em] text-[10px] font-bold shadow-2xl">
              <HelpCircle className="w-4 h-4" />
              Wasp Removal Information
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 uppercase tracking-tighter leading-none italic">
              Wasp Nest Removal <span className="text-indigo-400">FAQ</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed italic font-medium max-w-2xl mx-auto">
              Get expert answers to your most important questions about wasp nest removal costs, treatment procedures, safety protocols, and prevention strategies for Pittsburgh homes.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl rounded-[3.5rem] p-8 md:p-12 border border-white/10 shadow-3xl">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqData.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-b-0 bg-white/5 rounded-3xl overflow-hidden hover:bg-white/10 transition-all border border-transparent hover:border-white/20 px-6 py-2"
                >
                  <AccordionTrigger className="text-left py-6 text-white hover:no-underline gap-4">
                    <span className="text-sm md:text-lg font-bold uppercase tracking-tight flex items-center gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center text-xs">
                        {index + 1}
                      </span>
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-8 pt-2">
                    <div className="pl-12 border-l-2 border-indigo-600/50">
                      <p className="text-slate-400 text-base leading-relaxed italic font-medium">
                        {faq.answer}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="mt-20 p-12 bg-indigo-600 rounded-[3rem] text-center text-white relative overflow-hidden shadow-2xl shadow-indigo-900/40">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-32 translate-x-32" />
            <div className="relative z-10">
              <h3 className="text-3xl font-black mb-6 uppercase tracking-tight italic">Need Professional Wasp Removal?</h3>
              <p className="text-indigo-100 mb-10 font-bold italic max-w-xl mx-auto opacity-80">
                Don't let wasps endanger your family. Our certified specialists provide safe nest removal and extermination services. Call now for immediate assistance.
              </p>
              <Button size="lg" className="bg-white text-indigo-600 hover:bg-slate-100 h-20 px-12 rounded-2xl font-black uppercase tracking-[0.2em] text-sm shadow-2xl transition-all active:scale-95" asChild>
                <a href="tel:3238801224">
                  Call for Emergency Service
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

import { Link } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import { Reveal } from "@/components/Reveal";
import { Check } from "lucide-react";
import heroImg from "@/assets/hero-3.jpg";
import nutritionImg from "@/assets/nutrition-safety.jpg";

const whyUsCards = [
  { 
    title: "Clean Ingredients", 
    items: ["No artificial preservatives", "No harmful additives"] 
  },
  { 
    title: "Infant-Safe Nutrition", 
    items: ["Age-specific meal planning", "Balanced nutrition for growth"] 
  },
  { 
    title: "Canadian Standards", 
    items: ["Compliant with Canadian food safety regulations", "Local operations in Calgary"] 
  },
  { 
    title: "Transparent Labeling", 
    items: ["Full ingredient disclosure", "No hidden contents"] 
  },
  { 
    title: "Convenient for Parents", 
    items: ["Ready-to-serve meals", "Time-saving nutrition solutions"] 
  },
  { 
    title: "Trusted Quality Control", 
    items: ["Multi-step safety checks", "Batch testing & inspections"] 
  },
];

export default function About() {
  useDocumentTitle("Tiny Spoon Foods");
  useScrollToHash();

  return (
    <>
      {/* HERO SECTION */}
      <section id="introduction" className="relative h-[70vh] min-h-[560px] overflow-hidden pt-24">
        <img src={heroImg} alt="About Tiny Spoon Foods" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-foreground/30" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 h-full flex items-end pb-16 text-background">
          <div className="max-w-4xl mb-12">
            <Reveal>
              <h1 className="font-display text-5xl md:text-7xl leading-[1.05]">About Tiny Spoon Foods</h1>
              <p className="mt-6 text-lg md:text-xl text-background/90 leading-relaxed max-w-3xl">
                Tiny Spoon Foods is a Calgary-based infant nutrition brand dedicated to providing safe, clean, and nutrient-rich packaged meals for babies and toddlers across Canada. The company focuses on transparent nutrition, responsible sourcing, and age-appropriate food development designed to support early childhood growth.
              </p>
              <div className="mt-6 space-y-2">
                {["Infant-focused nutrition brand", "Canadian quality standards", "Clean ingredient philosophy", "Parent-first product design"].map((point, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={16} className="text-accent" />
                    <span className="text-background/90">{point}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl mb-6">Introduction</h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Tiny Spoon Foods is built to simplify healthy feeding for parents while ensuring infants receive safe, balanced, and development-focused nutrition in every meal.
            </p>
            <div className="mt-6 space-y-3">
              <p className="text-foreground/75"><strong>Key Points:</strong></p>
              <ul className="space-y-2 pl-6">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">-</span>
                  <span className="text-foreground/80">Designed for modern Canadian families</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">-</span>
                  <span className="text-foreground/80">Focus on convenience + nutrition</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">-</span>
                  <span className="text-foreground/80">Safe packaged infant food solutions</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2: ABOUT THE COMPANY */}
      <section id="about-company" className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={nutritionImg} alt="About the Company" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h2 className="font-display text-4xl md:text-5xl mb-6">About the Company</h2>
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                Tiny Spoon Foods operates as a premium infant food brand based in Calgary, Alberta. The company focuses on delivering high-quality packaged meals for infants and toddlers using carefully selected ingredients and strict safety standards.
              </p>
              <div>
                <p className="font-medium text-foreground/90 mb-3">Business Focus:</p>
                <ul className="space-y-2">
                  {["Infant & toddler nutrition products", "Packaged fresh meal solutions", "Canadian market distribution", "Subscription-based meal delivery system"].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-1">-</span>
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR MISSION */}
      <section id="mission" className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl mb-8">Our Mission</h2>
            <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-light">
              Our mission is to provide Canadian families with safe, nutritious, and convenient infant food options that support healthy early childhood development while maintaining complete transparency in ingredients and food preparation.
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3 text-left">
              {["Improve infant nutrition accessibility", "Ensure complete food safety standards", "Promote clean eating habits from early age"].map((point, i) => (
                <div key={i} className="rounded-xl bg-card border border-border p-6">
                  <Check className="text-primary mb-3" size={24} />
                  <p className="text-foreground/80">{point}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: OUR VISION */}
      <section id="vision" className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl mb-8">Our Vision</h2>
              <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-light">
                To become one of Canada's most trusted infant nutrition brands by setting the standard for safe, transparent, and development-focused packaged food for children across all provinces.
              </p>
              <div className="mt-10 grid gap-4 md:grid-cols-3 text-left">
                {[
                  { title: "National Expansion", desc: "Across Canada" },
                  { title: "Industry Leadership", desc: "In infant nutrition" },
                  { title: "Quality Innovation", desc: "Baby food standards" }
                ].map((item, i) => (
                  <div key={i} className="rounded-xl bg-card border border-border p-6">
                    <h3 className="font-display text-xl text-primary mb-2">{item.title}</h3>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY US */}
      <section id="why-us" className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="text-center mb-12">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl">Why Choose Tiny Spoon Foods</h2>
          </Reveal>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyUsCards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.05}>
              <div className="rounded-2xl bg-card border border-border p-6 hover:border-primary/40 transition-colors h-full">
                <h3 className="font-display text-xl mb-4 text-primary">{card.title}</h3>
                <ul className="space-y-2">
                  {card.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-foreground/70">
                      <Check size={16} className="text-primary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="bg-muted/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
                Safe Nutrition You Can Trust
              </h2>
              <p className="text-lg text-foreground/75 mb-8">
                Join thousands of Canadian parents choosing safer, cleaner, and smarter infant nutrition.
              </p>
              <Link to="/shop" className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                Explore Products →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER TRUST STRIP */}
      <section className="bg-primary/10 py-6">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground/70 text-center">
            <span>Calgary-Based Brand</span>
            <span className="hidden md:inline">|</span>
            <span>Canadian Food Safety Compliant</span>
            <span className="hidden md:inline">|</span>
            <span>Infant-Safe Nutrition</span>
            <span className="hidden md:inline">|</span>
            <span>Transparent Food</span>
          </div>
        </div>
      </section>
    </>
  );
}

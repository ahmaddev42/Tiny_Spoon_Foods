import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import { Reveal } from "@/components/Reveal";
import { ShieldCheck, Leaf, AlertCircle, Baby, Sprout, Check } from "lucide-react";
import nutritionImg from "@/assets/nutrition-safety.jpg";

const ingredientsCards = [
  { title: "Clean Ingredients", items: ["No artificial preservatives", "No additives", "Natural whole foods"] },
  { title: "Protein Sources", items: ["Plant & dairy-based proteins", "Supports growth & development"] },
  { title: "Carbohydrates", items: ["Whole grains, fruits, vegetables", "Energy for daily activity"] },
  { title: "Healthy Fats", items: ["Omega-rich oils", "Brain development support"] },
  { title: "Vitamins & Minerals", items: ["Iron, calcium, zinc", "Essential micronutrients"] },
  { title: "No Hidden Ingredients", items: ["Full label transparency", "Parent-first trust model"] },
];

const safetyFeatures = [
  "HACCP-aligned safety processes",
  "Daily kitchen sanitization",
  "Cold chain storage system",
  "Temperature-controlled packaging",
  "Batch testing & quality inspection"
];

const allergens = ["Dairy", "Gluten", "Nuts", "Eggs"];

const allergenSafetyFeatures = [
  "Cross-contamination prevention",
  "Clear product labeling",
  "Parent-friendly icons"
];

const ageGroups = [
  { age: "6–8 Months", desc: "Smooth purees" },
  { age: "8–12 Months", desc: "Soft textures" },
  { age: "12–24 Months", desc: "Chunky & balanced meals" }
];

const ageGuidance = [
  "Portion control by age",
  "Nutritional density adjustments",
  "Safe texture progression"
];

const compliancePoints = [
  "Canadian food regulation alignment",
  "Calgary-based operations",
  "Local sourcing where possible",
  "High-quality packaging standards",
  "Regular audits & inspections"
];

const sourcingPoints = [
  "Locally sourced Canadian ingredients where possible",
  "Trusted supplier network",
  "Seasonal produce selection",
  "Traceability for every ingredient"
];

export default function NutritionSafety() {
  useDocumentTitle("Nutrition & Safety — Tiny Spoon Foods");
  useScrollToHash();

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-accent/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={nutritionImg} alt="Nutrition & Safety" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h1 className="font-display text-5xl md:text-6xl leading-tight">
                Nutrition & Safety Standards for Infant & Toddler Food in Canada
              </h1>
              <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
                Tiny Spoon Foods is a Calgary-based infant nutrition brand focused on safe, clean, and nutrient-rich packaged meals designed for babies and toddlers across Canada. Every product follows strict food safety standards, transparent ingredient sourcing, and age-appropriate nutrition guidelines to support early childhood development.
              </p>
              <div className="mt-6 space-y-2">
                {["Infant-safe nutrition formulation", "Canadian food safety compliance", "Clean ingredient sourcing", "Age-specific meal design"].map((point, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={16} className="text-primary" />
                    <span className="text-foreground/80">{point}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#ingredients" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                  View Ingredients & Nutrition
                </a>
                <a href="/shop" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium hover:bg-muted transition-colors">
                  Explore Products
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 1: INGREDIENTS & NUTRITION */}
      <section id="ingredients" className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="text-center mb-12">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl">Ingredients & Nutrition Transparency</h2>
            <p className="mt-4 text-lg text-foreground/70">Every meal is designed with complete nutritional clarity for parents.</p>
          </Reveal>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ingredientsCards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.05}>
              <div className="rounded-2xl bg-card border border-border p-6 hover:border-primary/40 transition-colors h-full">
                <h3 className="font-display text-xl mb-4">{card.title}</h3>
                <ul className="space-y-2">
                  {card.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-foreground/70">
                      <span className="text-primary mt-0.5">-</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 2: FOOD SAFETY STANDARDS */}
      <section id="food-safety" className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={nutritionImg} alt="Food Safety Standards" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h2 className="font-display text-4xl md:text-5xl">Food Safety Standards & Quality Control</h2>
              <p className="mt-6 text-lg font-medium text-foreground/90">Safety Framework:</p>
              <ul className="mt-4 space-y-2">
                {safetyFeatures.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ShieldCheck size={20} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-foreground/75 leading-relaxed italic">
                All Tiny Spoon Foods products are prepared under strict Canadian food safety guidelines ensuring safe consumption for infants and toddlers.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: ALLERGEN INFORMATION */}
      <section id="allergen-information" className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl text-center mb-6">Allergen Information & Safety Awareness</h2>
            <p className="text-center text-lg text-foreground/75 mb-12">
              Clear identification of all allergens in every product to ensure infant safety.
            </p>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal delay={0.1}>
              <div className="rounded-2xl bg-card border border-border p-8">
                <h3 className="font-display text-2xl mb-4 flex items-center gap-2">
                  <AlertCircle className="text-primary" /> Allergen List
                </h3>
                <div className="flex flex-wrap gap-3">
                  {allergens.map((allergen, i) => (
                    <span key={i} className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium">
                      {allergen}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-2xl bg-card border border-border p-8">
                <h3 className="font-display text-2xl mb-4">Safety Features</h3>
                <ul className="space-y-3">
                  {allergenSafetyFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check size={18} className="text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: AGE SUITABILITY GUIDE */}
      <section id="age-suitability" className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={nutritionImg} alt="Age Suitability" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h2 className="font-display text-4xl md:text-5xl">Age Suitability & Feeding Stages</h2>
              <div className="mt-8 space-y-4">
                <p className="text-lg font-medium text-foreground/90">Age Group Structure:</p>
                {ageGroups.map((group, i) => (
                  <div key={i} className="flex items-start gap-4 rounded-xl bg-card border border-border p-4">
                    <Baby className="text-primary mt-1 shrink-0" size={24} />
                    <div>
                      <p className="font-display text-lg text-primary">{group.age}</p>
                      <p className="text-foreground/70">{group.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <p className="text-lg font-medium text-foreground/90 mb-3">Guidance Notes:</p>
                <ul className="space-y-2">
                  {ageGuidance.map((note, i) => (
                    <li key={i} className="flex items-start gap-2 text-foreground/70">
                      <span className="text-primary">-</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 5: CANADIAN QUALITY STANDARDS */}
      <section id="canadian-quality" className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
              <img src={nutritionImg} alt="Canadian Quality" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <h2 className="font-display text-4xl md:text-5xl">Canadian Quality & Compliance Standards</h2>
            <p className="mt-6 text-lg font-medium text-foreground/90">Compliance System:</p>
            <ul className="mt-4 space-y-3">
              {compliancePoints.map((point, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Sprout size={20} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground/80">{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-lg text-primary font-medium italic">
              Proudly developed in Calgary, Alberta to support Canadian families with trusted infant nutrition
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: INGREDIENT SOURCING TRANSPARENCY */}
      <section className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl mb-12">Ingredient Sourcing Transparency</h2>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              {sourcingPoints.map((point, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="flex items-start gap-3 rounded-xl bg-card border border-border p-6 text-left">
                    <Leaf className="text-primary mt-1 shrink-0" size={20} />
                    <span className="text-foreground/80">{point}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL TRUST CTA */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Safe Nutrition for Every Stage of Growth
            </h2>
            <p className="mt-6 text-lg text-foreground/75">
              Give your child the safest start with clean, transparent, and nutrient-rich meals designed specifically for Canadian families.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="/shop" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                Shop Infant Meals
              </a>
              <a href="/feeding-guide" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-medium hover:bg-muted transition-colors">
                Explore Nutrition Plans
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-medium hover:bg-muted transition-colors">
                Contact Support
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER TRUST STRIP */}
      <section className="bg-primary/10 py-6">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground/70 text-center">
            <span>Canadian Food Safety Compliant</span>
            <span className="hidden md:inline">|</span>
            <span>Calgary-Based Brand</span>
            <span className="hidden md:inline">|</span>
            <span>Transparent Nutrition</span>
            <span className="hidden md:inline">|</span>
            <span>Infant Safe Food</span>
          </div>
        </div>
      </section>
    </>
  );
}

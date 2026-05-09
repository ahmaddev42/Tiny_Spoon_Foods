import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import { Reveal } from "@/components/Reveal";
import { Baby, AlertCircle, Check, Utensils } from "lucide-react";
import nutritionImg from "@/assets/nutrition-safety.jpg";

const feedingStages = [
  {
    age: "6–8 Months",
    items: ["Smooth purees", "Single-ingredient foods", "Introduction to solids"]
  },
  {
    age: "8–12 Months",
    items: ["Soft mashed textures", "Mixed vegetable blends", "Protein introduction"]
  },
  {
    age: "12–24 Months",
    items: ["Chunky meals", "Balanced full nutrition meals", "Self-feeding support"]
  }
];

const introductionGuidelines = [
  "Introduce one food at a time",
  "Wait 3–5 days before new ingredient",
  "Watch for allergic reactions",
  "Start with mild flavors first"
];

const portionSizes = [
  { age: "6–8 Months", serving: "2–4 tablespoons" },
  { age: "8–12 Months", serving: "4–8 tablespoons" },
  { age: "12–24 Months", serving: "½ to 1 full meal portion" }
];

const portionNotes = [
  "Adjust based on appetite",
  "Do not force feeding"
];

const nutritionTips = [
  { title: "Balanced Meals", desc: "Include protein, carbs, fats" },
  { title: "Hydration", desc: "Breast milk / formula / water as per age" },
  { title: "Variety of Foods", desc: "Rotate vegetables and fruits" },
  { title: "Avoid Sugar & Salt Early", desc: "No added sugar for infants" }
];

const allergens = ["Dairy", "Nuts", "Gluten", "Eggs"];

const allergySafetyNotes = [
  "Introduce slowly",
  "Monitor reactions",
  "Consult healthcare provider if needed"
];

const feedingPractices = [
  "Always supervise feeding",
  "Use age-appropriate utensils",
  "Ensure proper food texture",
  "Maintain hygiene before feeding"
];

export default function FeedingGuide() {
  useDocumentTitle("Feeding Guide — Tiny Spoon Foods");
  useScrollToHash();

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-peach/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={nutritionImg} alt="Feeding Guide" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h1 className="font-display text-5xl md:text-6xl leading-tight">
                Infant & Toddler Feeding Guide for Healthy Growth in Canada
              </h1>
              <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
                Tiny Spoon Foods provides a complete feeding guide for infants and toddlers in Canada, helping parents understand age-appropriate nutrition, portion sizes, food introduction stages, and safe feeding practices. Our guide supports healthy growth and development through structured, science-backed infant nutrition stages.
              </p>
              <div className="mt-6 space-y-2">
                {["Age-based feeding structure", "Safe food introduction guidance", "Nutrition-focused parenting support"].map((point, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check size={16} className="text-primary" />
                    <span className="text-foreground/80">{point}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 1: INFANT FEEDING STAGES */}
      <section id="feeding-stages" className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="text-center mb-12">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl">Infant Feeding Stages & Age Groups</h2>
          </Reveal>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {feedingStages.map((stage, i) => (
            <Reveal key={stage.age} delay={i * 0.1}>
              <div className="rounded-2xl bg-card border border-border p-8 hover:border-primary/40 transition-colors h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Baby className="text-primary" size={28} />
                  <h3 className="font-display text-2xl text-primary">{stage.age}</h3>
                </div>
                <ul className="space-y-2">
                  {stage.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="text-primary mt-1">-</span>
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 2: HOW TO INTRODUCE NEW FOODS */}
      <section id="introducing-foods" className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={nutritionImg} alt="Introducing New Foods" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h2 className="font-display text-4xl md:text-5xl mb-6">Introducing New Foods Safely</h2>
              <p className="text-lg font-medium text-foreground/90 mb-4">Guidelines:</p>
              <ul className="space-y-3">
                {introductionGuidelines.map((guideline, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4">
                    <Check size={20} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{guideline}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-foreground/75 italic">
                Safe food introduction is essential for infant digestive development and allergy prevention.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: PORTION SIZE GUIDE */}
      <section id="age-suitability" className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl text-center mb-12">Portion Size Recommendations</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl border border-border">
              <table className="w-full">
                <thead className="bg-primary/10">
                  <tr>
                    <th className="px-6 py-4 text-left font-display text-lg">Age Group</th>
                    <th className="px-6 py-4 text-left font-display text-lg">Serving Size</th>
                  </tr>
                </thead>
                <tbody className="bg-card">
                  {portionSizes.map((portion, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="px-6 py-4 font-medium text-foreground/90">{portion.age}</td>
                      <td className="px-6 py-4 text-foreground/80">{portion.serving}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 rounded-xl bg-muted/50 p-6">
              <p className="font-medium text-foreground/90 mb-3">Notes:</p>
              <ul className="space-y-2">
                {portionNotes.map((note, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary">-</span>
                    <span className="text-foreground/80">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: NUTRITION TIPS FOR PARENTS */}
      <section id="nutrition-tips" className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl">Nutrition Tips for Healthy Growth</h2>
            </Reveal>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {nutritionTips.map((tip, i) => (
              <Reveal key={tip.title} delay={i * 0.05}>
                <div className="rounded-2xl bg-card border border-border p-6 hover:border-primary/40 transition-colors h-full">
                  <Utensils className="text-primary mb-3" size={24} />
                  <h3 className="font-display text-xl mb-2">{tip.title}</h3>
                  <p className="text-sm text-foreground/70">{tip.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: ALLERGY AWARENESS */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl text-center mb-6">Allergy Awareness & Safety</h2>
            <p className="text-center text-lg text-foreground/75 mb-12">
              Parents should carefully monitor new food introductions for potential allergic reactions.
            </p>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal delay={0.1}>
              <div className="rounded-2xl bg-card border border-border p-8">
                <h3 className="font-display text-2xl mb-4 flex items-center gap-2">
                  <AlertCircle className="text-primary" /> Allergy List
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
                <h3 className="font-display text-2xl mb-4">Safety Notes</h3>
                <ul className="space-y-3">
                  {allergySafetyNotes.map((note, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check size={18} className="text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground/80">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 6: FEEDING BEST PRACTICES */}
      <section id="faqs" className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-4xl mx-auto">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl text-center mb-12">Safe Feeding Practices</h2>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2">
              {feedingPractices.map((practice, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="flex items-start gap-3 rounded-xl bg-card border border-border p-6">
                    <Check size={20} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{practice}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
              Support Your Child's Healthy Growth Today
            </h2>
            <p className="text-lg text-foreground/75 mb-8">
              Follow a safe, structured feeding plan designed for Canadian families and backed by nutrition-focused infant food standards.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="/shop" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                Shop Infant Foods →
              </a>
              <a href="/nutrition-safety" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-medium hover:bg-muted transition-colors">
                Learn About Safety
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

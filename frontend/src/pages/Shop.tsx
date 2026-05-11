import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { getCategoryProducts } from "@/data/products";
import { ShoppingBag } from "lucide-react";
import catPurees from "@/assets/cat-purees.jpg";
import catMeals from "@/assets/cat-meals.jpg";
import catSnacks from "@/assets/cat-snacks.jpg";
import catBoosters from "@/assets/cat-boosters.jpg";

export default function Shop() {
  useDocumentTitle("Tiny Spoon Foods");
  useScrollToHash();
  
  const infantPurees = getCategoryProducts("infant-purees");
  const toddlerMeals = getCategoryProducts("toddler-meals");
  const healthySnacks = getCategoryProducts("healthy-snacks");
  const nutritionBoosters = getCategoryProducts("nutrition-boosters");

  return (
    <>
      {/* BANNER / HERO SECTION */}
      <section className="bg-secondary/20 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <h1 className="font-display text-5xl md:text-7xl leading-[1.05] max-w-4xl">
              Shop Healthy Infant & Toddler Foods in Canada
            </h1>
            <p className="mt-5 max-w-3xl text-foreground/75 text-lg leading-relaxed">
              Explore nutrient-rich infant purees, toddler meals, healthy snacks, and nutrition-focused products designed for growing Canadian families
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('infant-purees');
                if (element) {
                  const headerOffset = 100;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <ShoppingBag size={18} /> Shop Products
            </button>
          </Reveal>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Premium Infant Nutrition for Modern Families
            </h2>
            <p className="mt-6 text-lg text-foreground/75 leading-relaxed">
              Tiny Spoon Foods offers carefully developed infant and toddler food products made with balanced nutrition, parent-focused trust, and convenient preparation for busy Canadian families. Every product is designed to support healthy childhood development while maintaining ingredient transparency and quality.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CATEGORY 1 — INFANT PUREES */}
      <section id="infant-purees" className="bg-muted/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={catPurees} alt="Infant Purees" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h2 className="font-display text-4xl md:text-5xl">Infant Purees</h2>
              <p className="mt-5 text-foreground/75 leading-relaxed text-lg">
                Our infant puree collection includes smooth fruit and vegetable blends created for early feeding stages. These products are designed to provide balanced nutrition support while helping parents introduce new flavours and textures with confidence.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {infantPurees.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* CATEGORY 2 — TODDLER MEALS */}
      <section id="toddler-meals" className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
            <Reveal delay={0.15} className="order-2 lg:order-1">
              <h2 className="font-display text-4xl md:text-5xl">Toddler Meals</h2>
              <p className="mt-5 text-foreground/75 leading-relaxed text-lg">
                Our toddler meal collection provides balanced meal options developed for growing children and busy family routines. These meals combine convenience, child-friendly flavours, and nutrition-focused ingredients suitable for active toddlers.
              </p>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={catMeals} alt="Toddler Meals" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {toddlerMeals.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* CATEGORY 3 — HEALTHY SNACKS */}
      <section id="healthy-snacks" className="bg-muted/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
            <Reveal>
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={catSnacks} alt="Healthy Snacks" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <h2 className="font-display text-4xl md:text-5xl">Healthy Snacks</h2>
              <p className="mt-5 text-foreground/75 leading-relaxed text-lg">
                Tiny Spoon Foods healthy snacks are designed for infants and toddlers learning independent eating habits. These snack options focus on balanced ingredients, soft textures, and convenient nutrition support for growing Canadian families.
              </p>
            </Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {healthySnacks.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* CATEGORY 4 — NUTRITION BOOSTERS */}
      <section id="nutrition-boosters" className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center mb-16">
            <Reveal delay={0.15} className="order-2 lg:order-1">
              <h2 className="font-display text-4xl md:text-5xl">Nutrition Boosters</h2>
              <p className="mt-5 text-foreground/75 leading-relaxed text-lg">
                Tiny Spoon Foods nutrition boosters are designed to complement balanced family routines with practical and convenient nutrition-focused blends that support healthy eating habits for growing children.
              </p>
            </Reveal>
            <Reveal className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-[2rem] aspect-[4/3]">
                <img src={catBoosters} alt="Nutrition Boosters" loading="lazy" width={1200} height={900} className="h-full w-full object-cover" />
              </div>
            </Reveal>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {nutritionBoosters.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* WHY SHOP WITH TINY SPOON FOODS */}
      <section className="bg-muted/40 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl mb-12">
                Why Canadian Families Choose Tiny Spoon Foods
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="grid gap-4 md:grid-cols-2 text-left">
                {[
                  "Carefully selected ingredients",
                  "Transparent nutrition information",
                  "Calgary-based Canadian brand",
                  "Convenient mobile-first shopping",
                  "Parent-focused product development",
                  "Secure online checkout"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-xl bg-card border border-border p-4">
                    <span className="text-primary text-xl">✓</span>
                    <span className="text-foreground/90">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-24">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Healthy Nutrition Starts with Tiny Spoon Foods
            </h2>
            <p className="mt-6 text-lg text-foreground/75">
              Explore premium infant and toddler foods designed for growing Canadian families
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('infant-purees');
                if (element) {
                  const headerOffset = 100;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
              }}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Shop Now →
            </button>
          </Reveal>
        </div>
      </section>
    </>
  );
}

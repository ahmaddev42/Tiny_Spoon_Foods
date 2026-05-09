import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { getCategoryProducts } from "@/data/products";
import catPurees from "@/assets/cat-purees.jpg";
import catMeals from "@/assets/cat-meals.jpg";
import catSnacks from "@/assets/cat-snacks.jpg";
import catBoosters from "@/assets/cat-boosters.jpg";
import nutritionImg from "@/assets/nutrition-safety.jpg";
import calgaryImg from "@/assets/calgary.jpg";

const categories = [
  { 
    name: "Infant Purees", 
    desc: "Smooth nutrient-rich purees made for early feeding stages", 
    img: catPurees,
    link: "/shop#infant-purees"
  },
  { 
    name: "Toddler Meals", 
    desc: "Balanced ready-to-eat meals for growing toddlers", 
    img: catMeals,
    link: "/shop#toddler-meals"
  },
  { 
    name: "Healthy Snacks", 
    desc: "Soft snacks and bites designed for little hands", 
    img: catSnacks,
    link: "/shop#healthy-snacks"
  },
  { 
    name: "Nutrition Boosters", 
    desc: "Functional blends and healthy nutrition support products", 
    img: catBoosters,
    link: "/shop#nutrition-boosters"
  },
];

const reasons = [
  "Carefully selected ingredients",
  "Transparent nutrition information",
  "Infant and toddler age suitability guidance",
  "Parent-focused product development",
  "Calgary-based Canadian business",
  "Mobile-friendly and convenient online shopping",
  "Designed for busy modern families",
];

export default function Home() {
  useDocumentTitle("Tiny Spoon Foods — Healthy Infant Foods Made for Growing Canadian Families");
  useScrollToHash();
  
  const featuredProducts = getCategoryProducts("infant-purees");

  return (
    <>
      <HeroSlideshow />

      {/* INTRODUCTION / BRAND OVERVIEW */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Premium Infant Nutrition for Modern Families
            </h2>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
              Tiny Spoon Foods is a Calgary-based e-commerce infant food brand focused on providing healthy, nutrient-rich packaged foods for infants and young children. Our products are created with carefully selected ingredients, balanced nutrition principles, and a strong commitment to transparency, safety, and quality.
            </p>
            <p className="mt-4 text-lg text-foreground/80 leading-relaxed">
              We believe parents deserve convenient food options they can trust. Our mission is to support healthier early childhood nutrition while helping Canadian families access premium infant foods designed for modern lifestyles.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="bg-muted/40 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-14">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl">Shop by Category</h2>
            </Reveal>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link to={c.link} className="group block overflow-hidden rounded-3xl bg-card border border-border hover:shadow-[0_30px_60px_-25px_rgba(148,123,103,0.35)] transition-all">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={c.img} alt={c.name} loading="lazy" width={800} height={1000} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl">{c.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{c.desc}</p>
                    <span className="mt-4 inline-flex text-sm font-medium text-primary">Shop Category →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY PARENTS CHOOSE TINY SPOON FOODS */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl leading-tight text-center mb-12">
              Why Canadian Parents Trust Tiny Spoon Foods
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="space-y-3">
              {reasons.map((r, i) => (
                <motion.li
                  key={r}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-4 rounded-2xl bg-card border border-border p-5 hover:border-primary/40 transition-colors"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Check size={16} /></span>
                  <span className="text-foreground/90 pt-1">{r}</span>
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* NUTRITION & FOOD SAFETY */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] aspect-[4/5]">
              <img src={nutritionImg} alt="Nutrition, Safety & Ingredient Transparency" loading="lazy" width={1200} height={1200} className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Nutrition, Safety & Ingredient Transparency
            </h2>
            <p className="mt-5 text-foreground/75 leading-relaxed">
              Tiny Spoon Foods is committed to creating products that prioritize infant safety, balanced nutrition, and ingredient transparency. Every product is developed with careful attention to quality standards, responsible sourcing, and parent trust.
            </p>
            <p className="mt-4 text-foreground/75 leading-relaxed">
              Product pages include detailed nutrition information, ingredient lists, allergen guidance, storage instructions, and age suitability recommendations to help parents make informed decisions.
            </p>
            <Link to="/nutrition-safety" className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:bg-primary transition-colors">
              Learn More →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FEEDING GUIDE PREVIEW */}
      <section className="bg-muted/40 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="text-center mb-14">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl">Feeding Guide</h2>
            </Reveal>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Infant Feeding Stages", desc: "Guidance for introducing foods at different ages" },
              { title: "Nutrition Tips for Parents", desc: "Helpful feeding and nutrition recommendations" },
              { title: "Introducing New Foods", desc: "Safe ways to expand infant food choices" }
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to="/feeding-guide" className="block rounded-3xl bg-card border border-border p-8 hover:border-primary/40 transition-colors h-full">
                  <h3 className="font-display text-2xl mb-3">{item.title}</h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CANADIAN & CALGARY IDENTITY */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={calgaryImg} alt="Calgary skyline with the Rockies" loading="lazy" width={1600} height={900} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/60 to-foreground/40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-28 md:py-36 text-background">
          <Reveal>
            <h2 className="font-display text-5xl md:text-6xl leading-tight max-w-3xl">
              Proudly Calgary-Based, Focused on Canadian Families
            </h2>
            <p className="mt-6 max-w-2xl text-background/90 text-lg leading-relaxed">
              Tiny Spoon Foods is proudly based in Calgary, Alberta, with a mission to support Canadian families through trusted nutrition and responsible business practices. The company aims to support local economic growth through Canadian partnerships, local hiring, and domestic business development.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Learn About Us →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32">
        <div className="text-center max-w-3xl mx-auto">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Healthy Nutrition Starts with Tiny Spoon Foods
            </h2>
            <p className="mt-6 text-lg text-foreground/75">
              Explore healthy infant foods designed for modern Canadian families
            </p>
            <Link to="/shop" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Shop Now →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

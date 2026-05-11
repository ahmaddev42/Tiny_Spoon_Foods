import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import logo from "@/assets/tiny-spoon-foods.png";

type MenuKey = "shop" | "nutrition" | "about" | "guide";

type MenuItem = {
  key: MenuKey;
  label: string;
  to: string;
  links: { label: string; to: string }[];
  feature?: { title: string; cta?: { label: string; to: string } };
};

const MENUS: MenuItem[] = [
  {
    key: "shop",
    label: "Shop",
    to: "/shop",
    links: [
      { label: "Sweet Potato Puree", to: "/shop#infant-purees" },
      { label: "Carrot & Pumpkin Puree", to: "/shop#infant-purees" },
      { label: "Apple Banana Puree", to: "/shop#infant-purees" },
      { label: "Pear Oat Puree", to: "/shop#infant-purees" },
      { label: "Avocado Spinach Blend", to: "/shop#infant-purees" },
      { label: "Vegetable Rice Bowl", to: "/shop#toddler-meals" },
      { label: "Lentil & Veggie Blend", to: "/shop#toddler-meals" },
      { label: "Chicken Veggie Pasta", to: "/shop#toddler-meals" },
      { label: "Quinoa Vegetable Mix", to: "/shop#toddler-meals" },
      { label: "Mild Curry Rice Bowl", to: "/shop#toddler-meals" },
      { label: "Fruit Oat Bites", to: "/shop#healthy-snacks" },
      { label: "Banana Teething Snacks", to: "/shop#healthy-snacks" },
      { label: "Yogurt Fruit Melts", to: "/shop#healthy-snacks" },
      { label: "Mini Veggie Crackers", to: "/shop#healthy-snacks" },
      { label: "Soft Granola Bites", to: "/shop#healthy-snacks" },
      { label: "Iron-Rich Blend", to: "/shop#nutrition-boosters" },
      { label: "Protein Smoothie Mix", to: "/shop#nutrition-boosters" },
      { label: "Healthy Breakfast Mix", to: "/shop#nutrition-boosters" },
      { label: "Omega Nutrition Blend", to: "/shop#nutrition-boosters" },
    ],
    feature: {
      title: "Clean nutrition designed for growing Canadian families",
      cta: { label: "Shop Now", to: "/shop" },
    },
  },
  {
    key: "nutrition",
    label: "Nutrition & Safety",
    to: "/nutrition-safety",
    links: [
      { label: "Ingredients & Nutrition", to: "/nutrition-safety#ingredients" },
      { label: "Food Safety Standards", to: "/nutrition-safety#food-safety" },
      { label: "Allergen Information", to: "/nutrition-safety#allergen-information" },
      { label: "Age Suitability Guide", to: "/nutrition-safety#age-suitability" },
      { label: "Canadian Quality Standards", to: "/nutrition-safety#canadian-quality" },
    ],
    feature: { title: "Transparent nutrition for growing families" },
  },
  {
    key: "about",
    label: "About",
    to: "/about",
    links: [
      { label: "Introduction", to: "/about#introduction" },
      { label: "About the Company", to: "/about#about-company" },
      { label: "Our Mission", to: "/about#mission" },
      { label: "Our Vision", to: "/about#vision" },
      { label: "Why Us", to: "/about#why-us" },
    ],
  },
  {
    key: "guide",
    label: "Feeding Guide",
    to: "/feeding-guide",
    links: [
      { label: "Infant Feeding Stages", to: "/feeding-guide#feeding-stages" },
      { label: "Age Suitability Guide", to: "/feeding-guide#age-suitability" },
      { label: "Nutrition Tips for Parents", to: "/feeding-guide#nutrition-tips" },
      { label: "Introducing New Foods", to: "/feeding-guide#introducing-foods" },
      { label: "FAQs for Parents", to: "/feeding-guide#faqs" },
    ],
    feature: { title: "Helpful guidance for healthy infant nutrition" },
  },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [mobile, setMobile] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (mobile) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
    };
  }, [mobile]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/90 backdrop-blur-xl shadow-[0_4px_30px_rgba(148,123,103,0.08)]" : "bg-background/60 backdrop-blur-md"
        }`}
        onMouseLeave={() => setOpen(null)}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5 md:px-8">
          <Link to="/" className="flex items-center gap-3 group pl-16 mt-2">
            <img src={logo} alt="Tiny Spoon Foods" className="h-14 w-auto scale-[4.0]" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {MENUS.map((m) => (
              <Link
                key={m.key}
                to={m.to}
                onMouseEnter={() => setOpen(m.key)}
                onClick={() => setOpen(null)}
                className="group inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {m.label}
                <ChevronDown size={14} className={`transition-transform ${open === m.key ? "rotate-180" : ""}`} />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link 
              to="/cart" 
              onClick={() => setOpen(null)}
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors relative"
            >
              <ShoppingBag size={16} /> Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {totalItems}
                </span>
              )}
            </Link>
            <Link 
              to="/shop" 
              onClick={() => setOpen(null)}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <ShoppingBag size={16} /> Shop Now
            </Link>
            <button 
              onClick={() => setMobile(true)} 
              className="lg:hidden rounded-full p-2 hover:bg-muted transition-colors"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              key={open}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onMouseEnter={() => setOpen(open)}
              className="absolute left-0 right-0 top-full hidden lg:block"
            >
              <div className="mx-auto max-w-7xl px-8 pb-6">
                <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-20px_rgba(148,123,103,0.25)]">
                  <MegaPanel item={MENUS.find((m) => m.key === open)!} onClose={() => setOpen(null)} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Portal - renders outside of header to avoid z-index issues */}
      {typeof window !== 'undefined' && createPortal(
        <AnimatePresence>
          {mobile && (
            <>
              {/* Backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm lg:hidden"
                style={{ zIndex: 9998 }}
                onClick={() => setMobile(false)}
              />
              
              {/* Mobile menu */}
              <motion.div
                initial={{ x: "100%" }} 
                animate={{ x: 0 }} 
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="fixed inset-y-0 right-0 w-full max-w-sm bg-background lg:hidden overflow-y-auto shadow-2xl"
                style={{ zIndex: 9999 }}
              >
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b bg-background sticky top-0 z-10 shadow-sm">
                  <div className="flex items-center gap-3 pl-4">
                    <img src={logo} alt="Tiny Spoon Foods" className="h-10 w-auto scale-[4.5]" />
                  </div>
                  <button 
                    onClick={() => setMobile(false)} 
                    className="rounded-full p-2 hover:bg-muted transition-colors active:scale-95"
                    aria-label="Close menu"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Menu Content */}
                <div className="p-6 space-y-8 pb-24">
                  {MENUS.map((m, idx) => (
                    <motion.div 
                      key={m.key}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Link 
                        to={m.to} 
                        onClick={() => setMobile(false)} 
                        className="font-display text-2xl text-primary hover:text-primary/80 transition-colors block mb-3"
                      >
                        {m.label}
                      </Link>
                      <ul className="space-y-1 pl-4 border-l-2 border-border">
                        {m.links.map((l) => (
                          <li key={l.label}>
                            <Link 
                              to={l.to} 
                              onClick={() => setMobile(false)} 
                              className="block py-2 px-3 text-foreground/70 hover:text-foreground hover:bg-muted rounded-lg transition-all"
                            >
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                  
                  {/* Mobile Cart & Shop Buttons */}
                  <motion.div 
                    className="pt-6 border-t space-y-3"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Link 
                      to="/cart" 
                      onClick={() => setMobile(false)}
                      className="flex items-center justify-center gap-2 rounded-full border border-border px-6 py-4 text-base font-medium hover:bg-muted transition-colors w-full active:scale-95 relative"
                    >
                      <ShoppingBag size={20} /> Cart
                      {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                          {totalItems}
                        </span>
                      )}
                    </Link>
                    <Link 
                      to="/shop" 
                      onClick={() => setMobile(false)}
                      className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors w-full shadow-lg active:scale-95"
                    >
                      <ShoppingBag size={20} /> Shop Now
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

function MegaPanel({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  // Special layout for Shop menu with 4 columns
  if (item.key === "shop") {
    const infantPurees = item.links.slice(0, 5);
    const toddlerMeals = item.links.slice(5, 10);
    const healthySnacks = item.links.slice(10, 15);
    const nutritionBoosters = item.links.slice(15, 19);
    
    return (
      <div className="grid md:grid-cols-[1.5fr_1fr]">
        <div className="p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-6">{item.label}</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
            {/* Column 1: Infant Purees */}
            <div>
              <h4 className="font-medium text-sm text-primary mb-3">INFANT PUREES</h4>
              <ul className="space-y-2">
                {infantPurees.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <Link to={l.to} onClick={onClose} className="group flex items-start text-sm hover:text-primary transition-colors">
                      <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary mr-1">→</span>
                      <span>{l.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            {/* Column 2: Toddler Meals */}
            <div>
              <h4 className="font-medium text-sm text-primary mb-3">TODDLER MEALS</h4>
              <ul className="space-y-2">
                {toddlerMeals.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (i + 5) * 0.03 }}
                  >
                    <Link to={l.to} onClick={onClose} className="group flex items-start text-sm hover:text-primary transition-colors">
                      <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary mr-1">→</span>
                      <span>{l.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            {/* Column 3: Healthy Snacks */}
            <div>
              <h4 className="font-medium text-sm text-primary mb-3">HEALTHY SNACKS</h4>
              <ul className="space-y-2">
                {healthySnacks.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (i + 10) * 0.03 }}
                  >
                    <Link to={l.to} onClick={onClose} className="group flex items-start text-sm hover:text-primary transition-colors">
                      <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary mr-1">→</span>
                      <span>{l.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            {/* Column 4: Nutrition Boosters */}
            <div>
              <h4 className="font-medium text-sm text-primary mb-3">NUTRITION BOOSTERS</h4>
              <ul className="space-y-2">
                {nutritionBoosters.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (i + 15) * 0.03 }}
                  >
                    <Link to={l.to} onClick={onClose} className="group flex items-start text-sm hover:text-primary transition-colors">
                      <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary mr-1">→</span>
                      <span>{l.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {item.feature && (
          <div className="relative bg-gradient-to-br from-secondary/30 via-accent/40 to-primary/20 p-10 flex flex-col justify-end min-h-[280px]">
            <h4 className="font-display text-2xl leading-snug text-foreground max-w-xs">{item.feature.title}</h4>
            {item.feature.cta && (
              <Link to={item.feature.cta.to} onClick={onClose} className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-foreground/90 transition-colors">
                {item.feature.cta.label} →
              </Link>
            )}
          </div>
        )}
      </div>
    );
  }
  
  // Default layout for other menus
  return (
    <div className="grid md:grid-cols-[1.2fr_1fr]">
      <div className="p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">{item.label}</p>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
          {item.links.map((l, i) => (
            <motion.li
              key={l.label}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Link to={l.to} onClick={onClose} className="group flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-muted transition-colors">
                <span className="font-medium">{l.label}</span>
                <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary">→</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
      {item.feature && (
        <div className="relative bg-gradient-to-br from-secondary/30 via-accent/40 to-primary/20 p-10 flex flex-col justify-end min-h-[220px]">
          <h4 className="font-display text-2xl leading-snug text-foreground max-w-xs">{item.feature.title}</h4>
          {item.feature.cta && (
            <Link to={item.feature.cta.to} onClick={onClose} className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-foreground/90 transition-colors">
              {item.feature.cta.label} →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

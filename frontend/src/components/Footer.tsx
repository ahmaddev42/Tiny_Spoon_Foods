import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, MapPin } from "lucide-react";
import logo from "@/assets/tiny-spoon-foods.png";

export function Footer() {
  return (
    <footer className="bg-muted/60 text-foreground mt-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="mb-4">
            <img src={logo} alt="Tiny Spoon Foods" className="h-12 w-auto scale-[4.5] origin-left" />
          </div>
          <p className="text-sm text-foreground/70 leading-relaxed">
            Healthy Infant Nutrition for Canadian Families
          </p>
          <div className="mt-5 flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors">
              <Facebook size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors">
              <Instagram size={16} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-colors">
              <Twitter size={16} />
            </a>
          </div>
        </div>
        
        <FooterCol 
          title="Shop" 
          links={[
            ["Infant Purees", "/shop#infant-purees"], 
            ["Toddler Meals", "/shop#toddler-meals"], 
            ["Healthy Snacks", "/shop#healthy-snacks"], 
            ["Nutrition Boosters", "/shop#nutrition-boosters"]
          ]} 
        />
        
        <FooterCol 
          title="Learn" 
          links={[
            ["Nutrition & Safety", "/nutrition-safety"], 
            ["About", "/about"], 
            ["Feeding Guide", "/feeding-guide"]
          ]} 
        />
        
        <div>
          <h4 className="font-display text-lg mb-4">Contact</h4>
          <div className="space-y-3 text-sm text-foreground/70">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" />
              <div>
                <p>Unit -13 2115 27 Ave NE</p>
                <p>Calgary, AB T2E 7E4</p>
                <p className="mt-1">Canada</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} className="shrink-0" />
              <a href="mailto:info@tinyspoonfoods.com" className="hover:text-primary transition-colors">
                info@tinyspoonfoods.com
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-foreground/60">
          <p>© {new Date().getFullYear()} Tiny Spoon Foods. All rights reserved.</p>
          <p>Proudly Canadian 🍁</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <h4 className="font-display text-lg mb-4">{title}</h4>
      <ul className="space-y-2 text-sm text-foreground/70">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link to={to} onClick={handleClick} className="hover:text-primary transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

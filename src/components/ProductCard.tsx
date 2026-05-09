import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`, {
      description: `CAD $${product.price.toFixed(2)}`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-card border border-border hover:shadow-[0_30px_60px_-25px_rgba(148,123,103,0.35)] transition-all"
    >
      <div className="aspect-square overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          loading="lazy" 
          width={600} 
          height={600} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
      </div>
      
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-display text-xl mb-2">{product.name}</h3>
        
        <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{product.description}</p>
        
        <div className="space-y-1 mb-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-primary">• Age Suitability:</span>
            <span className="text-foreground/80">{product.age}</span>
          </div>
          {product.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-primary text-xs mt-0.5">•</span>
              <span className="text-foreground/70 text-xs">{feature}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-auto pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground">NET WT: {product.weight}</p>
              <p className="text-2xl font-display text-primary">CAD ${product.price.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={handleAddToCart}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <ShoppingBag size={16} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

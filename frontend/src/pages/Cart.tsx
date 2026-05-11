import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function Cart() {
  useDocumentTitle('Shopping Cart');
  const { items, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-muted p-6">
              <ShoppingBag size={48} className="text-muted-foreground" />
            </div>
          </div>
          <h1 className="font-display text-3xl mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <ShoppingBag size={18} />
            Shop Now
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
      {/* Back to Shop Link */}
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft size={16} />
        Continue Shopping
      </Link>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8 lg:gap-12">
        {/* Cart Items */}
        <div>
          <h1 className="font-display text-3xl md:text-4xl mb-8">
            Shopping Cart
            <span className="text-muted-foreground text-2xl ml-3">
              ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </span>
          </h1>

          <div className="space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-4 rounded-2xl border border-border bg-card p-4 md:p-6"
              >
                {/* Product Image */}
                <div className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 md:h-32 md:w-32 rounded-xl object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-display text-lg md:text-xl mb-1">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.category}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex-shrink-0 rounded-full p-2 hover:bg-destructive/10 hover:text-destructive transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="rounded-full border border-border p-1.5 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-12 text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="rounded-full border border-border p-1.5 hover:bg-muted transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-display text-xl text-primary">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      {item.quantity > 1 && (
                        <p className="text-xs text-muted-foreground">
                          ${item.price.toFixed(2)} each
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:sticky lg:top-32 h-fit"
        >
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-2xl mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (estimated)</span>
                <span className="font-medium">${(totalPrice * 0.13).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between mb-6">
              <span className="font-display text-xl">Total</span>
              <span className="font-display text-2xl text-primary">
                ${(totalPrice * 1.13).toFixed(2)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="block w-full text-center rounded-full bg-primary px-6 py-4 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors mb-3"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/shop"
              className="block w-full text-center rounded-full border border-border px-6 py-4 text-base font-medium hover:bg-muted transition-colors"
            >
              Continue Shopping
            </Link>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                Free shipping on all orders across Canada
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import ScrollReveal from '@/components/ScrollReveal';

export default function CartSection() {
  const { items, removeItem, updateQuantity, totalPrice, isEmpty } = useCart();

  const scrollToMenu = () => {
    const el = document.querySelector('#menu');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="cart" className="py-[50px] md:py-[70px] lg:py-[100px] bg-[#0D0D0D]">
      <div className="max-w-[800px] mx-auto px-5 md:px-8">
        {/* Heading */}
        <ScrollReveal className="text-center mb-4">
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[48px] font-bold text-white">
            Your Cart
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="text-center mb-10">
          <p className="text-[16px] text-[#9A9A9A] font-body">
            Review your items before checkout
          </p>
        </ScrollReveal>

        {isEmpty ? (
          /* Empty Cart */
          <ScrollReveal delay={0.2} className="text-center py-16">
            <ShoppingCart size={64} className="mx-auto text-[#666] mb-6" />
            <h3 className="text-[22px] font-semibold text-[#9A9A9A] mb-3 font-body">
              Your cart is empty
            </h3>
            <p className="text-[16px] text-[#666] mb-8 font-body">
              Browse our menu and add some delicious items!
            </p>
            <button
              onClick={scrollToMenu}
              className="px-8 py-4 gradient-accent text-white text-[14px] font-semibold uppercase tracking-[0.08em] rounded-lg hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:translate-y-[-2px] transition-all duration-300 font-body"
            >
              BROWSE MENU
            </button>
          </ScrollReveal>
        ) : (
          /* Cart Items */
          <>
            <div className="space-y-0">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: '100%' }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-4 py-5 border-b border-[#2A2A2A]"
                  >
                    {/* Thumbnail */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-[72px] h-[72px] rounded-lg object-cover flex-shrink-0"
                    />

                    {/* Name + Unit Price */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[15px] font-semibold text-white truncate font-body">
                        {item.name}
                      </h4>
                      <p className="text-[13px] text-[#9A9A9A] font-body">
                        Rs. {item.price}
                      </p>
                    </div>

                    {/* Quantity Control */}
                    <div className="flex items-center border border-[#2A2A2A] rounded-lg overflow-hidden flex-shrink-0">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 bg-[#1A1A1A] flex items-center justify-center text-[#9A9A9A] hover:bg-[#222] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <motion.span
                        key={item.quantity}
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className="w-10 text-center text-white font-semibold text-[14px] font-body"
                      >
                        {item.quantity}
                      </motion.span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-[#1A1A1A] flex items-center justify-center text-[#9A9A9A] hover:bg-[#222] transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Line Total */}
                    <span className="text-[16px] font-bold text-[#FF6B00] whitespace-nowrap font-body min-w-[70px] text-right">
                      Rs. {item.price * item.quantity}
                    </span>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-[#EF4444] hover:scale-110 transition-transform flex-shrink-0"
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-right"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-[14px] text-[#9A9A9A] font-body">Subtotal</span>
                <span className="text-[16px] text-white font-body">Rs. {totalPrice}</span>
              </div>

              <div className="border-t border-[#2A2A2A] pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-display text-[22px] font-bold text-white">Total</span>
                  <span className="text-[24px] font-bold text-[#FF6B00] font-body">
                    Rs. {totalPrice}
                  </span>
                </div>
              </div>

              <button
                onClick={() => alert('Checkout coming soon!')}
                className="w-full sm:w-auto px-10 py-4 gradient-accent text-white text-[14px] font-semibold uppercase tracking-[0.08em] rounded-lg hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:translate-y-[-2px] transition-all duration-300 font-body"
              >
                CHECKOUT
              </button>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}

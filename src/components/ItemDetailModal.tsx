import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus } from 'lucide-react';
import type { MenuItem } from '@/data/menu';
import { useCart } from '@/contexts/CartContext';

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export default function ItemDetailModal({ item, onClose }: ItemDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    if (item) {
      setQuantity(1);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [item]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleAdd = () => {
    if (item) {
      addItem(item, quantity);
      setTimeout(() => onClose(), 500);
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/80" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative bg-[#1A1A1A] rounded-[20px] border border-[#2A2A2A] w-full max-w-[1000px] max-h-[90vh] overflow-y-auto flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-[#1A1A1A]/90 border border-[#2A2A2A] flex items-center justify-center text-white hover:text-[#FF6B00] hover:bg-[#222] transition-all"
            >
              <X size={20} />
            </button>

            {/* Image (Left) */}
            <div className="md:w-1/2 h-[240px] md:h-auto md:min-h-[450px] flex-shrink-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover rounded-t-[20px] md:rounded-l-[20px] md:rounded-tr-none"
              />
            </div>

            {/* Content (Right) */}
            <div className="md:w-1/2 p-6 md:p-10 flex flex-col justify-center">
              {/* Category Badge */}
              <span className="inline-block self-start px-4 py-1.5 text-[11px] font-medium uppercase tracking-wider bg-[#FF6B00] text-white rounded-full mb-4 font-body">
                {item.category}
              </span>

              {/* Name */}
              <h2 className="font-display text-[28px] md:text-[36px] font-bold text-white leading-tight mb-3">
                {item.name}
              </h2>

              {/* Price */}
              <p className="text-[28px] md:text-[32px] font-bold text-[#FF6B00] mb-5 font-body">
                Rs. {item.price}
              </p>

              {/* Description */}
              <p className="text-[16px] md:text-[18px] text-[#9A9A9A] leading-relaxed mb-8 font-body">
                {item.description}
              </p>

              {/* Quantity */}
              <div className="mb-6">
                <span className="text-[12px] font-medium uppercase tracking-wider text-[#9A9A9A] mb-2 block font-body">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#2A2A2A] rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="w-10 h-10 bg-[#1A1A1A] flex items-center justify-center text-[#9A9A9A] hover:bg-[#222] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-[50px] text-center text-white font-semibold font-body">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 bg-[#1A1A1A] flex items-center justify-center text-[#9A9A9A] hover:bg-[#222] transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAdd}
                className="w-full py-4 gradient-accent text-white text-[14px] font-semibold uppercase tracking-[0.08em] rounded-lg hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:translate-y-[-2px] active:scale-[0.98] transition-all duration-300 font-body"
              >
                ADD TO CART
              </button>

              {/* Total Preview */}
              <p className="text-center text-[14px] text-[#9A9A9A] mt-4 font-body">
                Total: Rs. {item.price * quantity}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

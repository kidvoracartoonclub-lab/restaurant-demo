import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { MenuItem } from '@/data/menu';
import { useCart } from '@/contexts/CartContext';

interface MenuCardProps {
  item: MenuItem;
  index: number;
  onClick: () => void;
}

export default function MenuCard({ item, index, onClick }: MenuCardProps) {
  const { addItem } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl overflow-hidden cursor-pointer group hover:border-[#3A3A3A] hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-all duration-300"
      onClick={onClick}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <motion.img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category Badge */}
        <span className="inline-block px-3 py-1 text-[11px] font-medium uppercase tracking-wider bg-[#FF6B00] text-white rounded-full mb-3 font-body">
          {item.category}
        </span>

        {/* Name */}
        <h3 className="text-[18px] font-semibold text-white mb-2 truncate font-body">
          {item.name}
        </h3>

        {/* Description */}
        <p className="text-[14px] text-[#9A9A9A] mb-4 line-clamp-2 font-body leading-relaxed">
          {item.description}
        </p>

        {/* Price + Add Button */}
        <div className="flex items-center justify-between">
          <span className="text-[20px] font-bold text-[#FF6B00] font-body">
            Rs. {item.price}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              addItem(item);
            }}
            className="flex items-center gap-1.5 px-4 py-2 gradient-accent text-white text-[12px] font-semibold uppercase tracking-wider rounded-lg hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:translate-y-[-1px] active:scale-[0.97] transition-all duration-200 font-body"
          >
            <Plus size={14} />
            ADD
          </button>
        </div>
      </div>
    </motion.div>
  );
}

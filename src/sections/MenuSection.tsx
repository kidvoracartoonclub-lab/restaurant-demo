import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menuItems, categories, type Category } from '@/data/menu';
import type { MenuItem } from '@/data/menu';
import MenuCard from '@/components/MenuCard';
import ItemDetailModal from '@/components/ItemDetailModal';
import ScrollReveal from '@/components/ScrollReveal';

export default function MenuSection() {
  const [filter, setFilter] = useState<Category>('ALL');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredItems = filter === 'ALL'
    ? menuItems
    : menuItems.filter(item => item.category === filter);

  return (
    <section id="menu" className="py-[50px] md:py-[70px] lg:py-[100px] bg-[#0D0D0D]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Heading */}
        <ScrollReveal className="text-center mb-4">
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[48px] font-bold text-white">
            Our Menu
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="text-center mb-10">
          <p className="text-[16px] sm:text-[18px] text-[#9A9A9A] font-body">
            18 handcrafted items. Click a card to view details.
          </p>
        </ScrollReveal>

        {/* Filter Buttons */}
        <ScrollReveal delay={0.15} className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-[12px] font-medium uppercase tracking-wider transition-all duration-250 font-body border ${
                filter === cat
                  ? 'bg-[#FF6B00] border-[#FF6B00] text-white'
                  : 'bg-transparent border-[#2A2A2A] text-[#9A9A9A] hover:border-[#3A3A3A] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </ScrollReveal>

        {/* Card Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <MenuCard
                key={item.id}
                item={item}
                index={i}
                onClick={() => setSelectedItem(item)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Item Detail Modal */}
      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

const navLinks = [
  { label: 'HOME', href: '#home' },
  { label: 'MENU', href: '#menu' },
  { label: 'CART', href: '#cart' },
  { label: 'REVIEWS', href: '#reviews' },
  { label: 'ABOUT', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-[70px] flex items-center transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D0D0D]/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.5)]'
            : 'bg-[#0D0D0D]/80 backdrop-blur-sm'
        } border-b border-[#2A2A2A]`}
      >
        <div className="max-w-[1200px] mx-auto w-full px-5 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('#home')}
            className="font-display text-[22px] font-bold text-[#FF6B00] hover:opacity-90 transition-opacity"
          >
            ByteBurst
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-[14px] font-medium tracking-[0.1em] text-[#9A9A9A] hover:text-white transition-colors duration-200 uppercase font-body"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Cart Icon + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('#cart')}
              className="relative p-2 text-white hover:text-[#FF6B00] transition-colors"
              aria-label="Cart"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[#FF6B00] rounded-full flex items-center justify-center text-[11px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              className="md:hidden p-2 text-white"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-[#0D0D0D] flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-5 p-2 text-white"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex flex-col items-center gap-8"
            >
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  onClick={() => scrollToSection(link.href)}
                  className="text-[22px] font-semibold text-white hover:text-[#FF6B00] transition-colors font-body"
                >
                  {link.label}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

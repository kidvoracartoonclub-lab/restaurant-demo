import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const scrollToMenu = () => {
    const el = document.querySelector('#menu');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-[800px] px-5">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="font-display text-[36px] sm:text-[48px] lg:text-[72px] font-bold text-white leading-[1.1] mb-6"
        >
          Taste the{' '}
          <span className="text-[#FF6B00]">Extraordinary</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          className="text-[16px] sm:text-[18px] text-[#9A9A9A] max-w-[600px] mx-auto mb-10 leading-relaxed font-body"
        >
          Premium fast food crafted with passion. From sizzling burgers to loaded fries, every bite is an experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8, ease: 'easeOut' }}
        >
          <button
            onClick={scrollToMenu}
            className="px-8 py-4 gradient-accent text-white text-[14px] font-semibold uppercase tracking-[0.08em] rounded-lg shadow-[0_4px_15px_rgba(255,107,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:translate-y-[-2px] active:scale-[0.97] transition-all duration-300 font-body"
          >
            ORDER NOW
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ChevronDown
          size={24}
          className="text-[#9A9A9A]/50 animate-bounce-scroll"
        />
      </motion.div>
    </section>
  );
}

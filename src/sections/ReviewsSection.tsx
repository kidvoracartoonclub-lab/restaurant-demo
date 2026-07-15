import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { reviews } from '@/data/menu';
import ScrollReveal from '@/components/ScrollReveal';

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrent(prev => (prev + 1) % reviews.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrent(prev => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  // Auto-play
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  const review = reviews[current];

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section
      id="reviews"
      className="py-[50px] md:py-[70px] lg:py-[100px] bg-[#0D0D0D]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-[900px] mx-auto px-5 md:px-8">
        {/* Heading */}
        <ScrollReveal className="text-center mb-4">
          <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[48px] font-bold text-white">
            What Our Customers Say
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="text-center mb-12">
          <p className="text-[16px] sm:text-[18px] text-[#9A9A9A] font-body">
            Real reviews from real food lovers
          </p>
        </ScrollReveal>

        {/* Carousel */}
        <ScrollReveal delay={0.2} className="relative">
          <div className="overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={review.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 md:p-10"
              >
                {/* Quote Icon */}
                <Quote size={32} className="text-[#FF6B00]/30 mb-4" />

                {/* Review Text */}
                <p className="text-[16px] md:text-[18px] text-white italic leading-[1.7] mb-8 font-body">
                  &ldquo;{review.review}&rdquo;
                </p>

                {/* Reviewer Info */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  {/* Avatar */}
                  <div className="w-14 h-14 rounded-full bg-[#FF6B00] flex items-center justify-center text-white font-bold text-[16px] flex-shrink-0 font-body">
                    {review.initials}
                  </div>

                  <div className="flex-1">
                    <h4 className="text-[18px] font-semibold text-white font-body">
                      {review.name}
                    </h4>
                    <p className="text-[12px] text-[#9A9A9A] uppercase tracking-wider font-body">
                      {review.role}
                    </p>
                  </div>

                  {/* Star Rating */}
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        size={18}
                        className={
                          star <= review.rating
                            ? 'text-[#FF6B00] fill-[#FF6B00]'
                            : 'text-[#2A2A2A]'
                        }
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={goPrev}
              className="w-12 h-12 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-white hover:border-[#3A3A3A] hover:bg-[#222] transition-all"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === current ? 'bg-[#FF6B00]' : 'bg-[#2A2A2A]'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              className="w-12 h-12 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center text-white hover:border-[#3A3A3A] hover:bg-[#222] transition-all"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

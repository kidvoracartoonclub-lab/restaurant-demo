import ScrollReveal from '@/components/ScrollReveal';

const stats = [
  { value: '18', label: 'Menu Items' },
  { value: '50K+', label: 'Happy Customers' },
  { value: '4.8', label: 'Average Rating' },
];

export default function AboutSection() {
  const scrollToMenu = () => {
    const el = document.querySelector('#menu');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-[50px] md:py-[70px] lg:py-[100px] bg-[#0D0D0D]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Image (Left) */}
          <ScrollReveal direction="left" className="lg:w-1/2 w-full">
            <img
              src="/images/about.jpg"
              alt="ByteBurst restaurant interior"
              className="w-full h-[300px] sm:h-[400px] lg:h-[550px] object-cover rounded-2xl border border-[#2A2A2A]"
            />
          </ScrollReveal>

          {/* Text Content (Right) */}
          <div className="lg:w-1/2 w-full">
            <ScrollReveal direction="right" delay={0.15}>
              <span className="text-[12px] font-medium uppercase tracking-[0.15em] text-[#FF6B00] mb-4 block font-body">
                ABOUT US
              </span>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[48px] font-bold text-white leading-tight mb-6">
                Crafted with Passion, Served with Pride
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.25}>
              <p className="text-[16px] md:text-[18px] text-[#9A9A9A] leading-relaxed mb-5 font-body">
                ByteBurst was born from a simple belief: fast food should never mean compromising on quality. Founded in 2020, we set out to create a dining experience that combines the speed and convenience of fast food with the flavors and presentation of a premium restaurant.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.3}>
              <p className="text-[16px] text-[#9A9A9A] leading-relaxed mb-5 font-body">
                Every item on our menu is crafted using the freshest ingredients, sourced from local suppliers whenever possible. Our chefs bring years of experience from fine dining kitchens, applying their expertise to create extraordinary fast food.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.35}>
              <p className="text-[16px] text-[#9A9A9A] leading-relaxed mb-8 font-body">
                Whether you&apos;re grabbing a quick lunch or feeding the whole family, ByteBurst delivers an unforgettable experience — bold flavors, generous portions, and prices that won&apos;t break the bank. This isn&apos;t just fast food. This is food, fast.
              </p>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal direction="right" delay={0.4}>
              <div className="flex flex-wrap gap-8 lg:gap-10 mb-8">
                {stats.map((stat, i) => (
                  <div key={i} className="flex flex-col items-center sm:items-start">
                    <span className="font-display text-[32px] lg:text-[36px] font-bold text-[#FF6B00]">
                      {stat.value}
                    </span>
                    <span className="text-[12px] text-[#9A9A9A] uppercase tracking-wider font-body">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* CTA */}
            <ScrollReveal direction="right" delay={0.45}>
              <button
                onClick={scrollToMenu}
                className="px-8 py-4 gradient-accent text-white text-[14px] font-semibold uppercase tracking-[0.08em] rounded-lg hover:shadow-[0_6px_20px_rgba(255,107,0,0.5)] hover:translate-y-[-2px] transition-all duration-300 font-body"
              >
                EXPLORE OUR MENU
              </button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

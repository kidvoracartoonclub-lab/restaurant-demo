import { CartProvider } from '@/contexts/CartContext';
import Navbar from '@/components/Navbar';
import ToastNotification from '@/components/ToastNotification';
import HeroSection from '@/sections/HeroSection';
import MenuSection from '@/sections/MenuSection';
import CartSection from '@/sections/CartSection';
import ReviewsSection from '@/sections/ReviewsSection';
import AboutSection from '@/sections/AboutSection';
import Footer from '@/sections/Footer';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#0D0D0D]">
        <Navbar />
        <ToastNotification />
        <main>
          <HeroSection />
          <MenuSection />
          <CartSection />
          <ReviewsSection />
          <AboutSection />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;

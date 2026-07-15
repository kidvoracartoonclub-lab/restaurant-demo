import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';

export default function ToastNotification() {
  const { toast } = useCart();

  return (
    <AnimatePresence>
      {toast?.visible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[200] bg-[#1A1A1A] border border-[#FF6B00]/50 text-white px-6 py-3 rounded-lg shadow-[0_8px_30px_rgba(0,0,0,0.5)] font-body text-[14px] font-medium"
        >
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

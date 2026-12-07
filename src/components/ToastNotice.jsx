import { AnimatePresence, motion } from 'framer-motion';

export default function ToastNotice({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
          className="fixed bottom-6 right-6 z-50 bg-stone-950 text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-stone-800"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-semibold">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

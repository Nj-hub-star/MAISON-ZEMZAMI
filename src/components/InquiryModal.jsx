import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Private Reserve Concierge',
  "ZEMZAMI Miel d'Oranger Reserve",
  'Adopt a Private Hive',
  'Luxury Corporate Gifting',
  'Michelin Gastronomy Flights',
  'Wild Mountain Sidr Reserve',
  'Royal Acacia Gold Reserve',
  'Manuka Reserve MGO 850+',
  'Bespoke Custom Honey Blend',
  'General Sanctuary Inquiry'
];

export default function InquiryModal({ isOpen, initialTopic, onClose, onSubmitted }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialTopic || 'Private Reserve Concierge');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialTopic) setService(initialTopic);
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitted(service);
    setName('');
    setEmail('');
    setNotes('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white max-w-lg w-full p-8 rounded-3xl border border-stone-200 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-900 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-amber-700 block mb-1">
                HONEY LAB CONCIERGE
              </span>
              <h3 id="inquiry-modal-title" className="font-serif text-2xl font-bold text-stone-950">
                {service}
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Our master apiarist will personally review your private allocation request.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Karim Benali"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:border-stone-950 text-xs text-stone-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:border-stone-950 text-xs text-stone-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Service or Reserve Allocation
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:border-stone-950 text-xs text-stone-900"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Private Message / Custom Requests
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your event, custom monogramming, or delivery preferences..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 focus:bg-white focus:outline-none focus:border-stone-950 text-xs text-stone-900"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-stone-950 text-white rounded-full py-3.5 text-xs font-bold shadow-lg hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Submit Private Allocation Request
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { motion } from 'framer-motion';
import { Home, Gift, Utensils, Check } from 'lucide-react';
import { SERVICES_LIST } from '../data/vitrineData';

const ICON_MAP = { Home, Gift, Utensils };

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-white py-16 sm:py-24 lg:py-28 relative overflow-hidden border-t border-stone-200/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-amber-700 block mb-2">
            Savoir-Faire Maison Zemzami
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-950 mb-4 tracking-tight">
            Nos Domaines d&apos;Excellence
          </h2>
          <p className="text-stone-500 text-sm sm:text-base max-w-lg mx-auto">
            Une expertise apicole transmise depuis 1960 pour accompagner les familles marocaines,
            la grande distribution et les métiers de bouche.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Home;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={`bg-white p-6 sm:p-8 rounded-3xl flex flex-col justify-between group relative overflow-hidden border shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgba(217,119,6,0.08)] transition-colors ${
                  service.featured ? 'border-amber-300' : 'border-stone-200/80 hover:border-amber-300'
                }`}
              >
                {service.badge && (
                  <div className="absolute top-0 right-0 bg-amber-400 text-stone-950 text-[10px] font-black uppercase py-1 px-3.5 rounded-bl-xl tracking-wider">
                    {service.badge}
                  </div>
                )}

                <div>
                  <div
                    className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 transition-all ${
                      service.featured
                        ? 'bg-amber-100 border-amber-300 text-stone-950 group-hover:bg-amber-400'
                        : 'bg-amber-50 border-amber-200 text-amber-700 group-hover:bg-amber-400 group-hover:text-stone-950'
                    }`}
                  >
                    <Icon className="w-7 h-7" strokeWidth={1.8} />
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 text-xs text-stone-600 font-medium">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" strokeWidth={2.5} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

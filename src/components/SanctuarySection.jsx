import { motion } from 'framer-motion';
import { SANCTUARY_STATS } from '../data/vitrineData';

export default function SanctuarySection() {
  return (
    <section
      id="story"
      className="py-16 sm:py-24 lg:py-28 relative border-t border-b border-stone-200 bg-[#fdfbf6] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center relative z-10">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="h-48 sm:h-64 rounded-3xl overflow-hidden shadow-xl border border-stone-200"
          >
            <img
              src="https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=600&q=80"
              alt="Récolte de miel doré Zemzami"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="h-48 sm:h-64 rounded-3xl overflow-hidden shadow-xl border border-stone-200 mt-6 sm:mt-8"
          >
            <img
              src="/assets/jar_and_dipper.jpg"
              alt="Miel pur naturel du Maroc"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700 block mb-3">
            Notre Philosophie
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-stone-950 mb-5 sm:mb-6 tracking-tight leading-tight">
            Un Terroir d&apos;Exception, un Savoir-Faire Familial
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-5">
            Depuis 1960, la maison <strong>ZEMZAMI</strong> perpétue l&apos;art apicole marocain de
            génération en génération. Chaque récolte est sélectionnée avec rigueur et conditionnée
            dans le respect absolu de la nature.
          </p>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-7">
            Des vergers ensoleillés de fleurs d&apos;oranger aux montagnes sauvages de l&apos;Atlas,
            nos miels reflètent toute la richesse botanique du Maroc.
          </p>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {SANCTUARY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-3 sm:p-4 rounded-2xl bg-white border border-stone-200/80 shadow-xs"
              >
                <span className="text-[10px] uppercase tracking-wider text-stone-400 block">
                  {stat.label}
                </span>
                <span className="text-xs sm:text-sm font-bold text-stone-950">{stat.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

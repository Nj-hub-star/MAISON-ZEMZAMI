import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { ZEMZAMI_HERITAGE_FACTS, ZEMZAMI_TIMELINE } from '../data/vitrineData';

export default function ArchitectureSection() {
  const [activeMilestoneId, setActiveMilestoneId] = useState(ZEMZAMI_TIMELINE[0].id);
  const activeMilestone =
    ZEMZAMI_TIMELINE.find((m) => m.id === activeMilestoneId) || ZEMZAMI_TIMELINE[0];

  return (
    <section
      id="histoire"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28 text-amber-50"
      style={{
        background:
          'linear-gradient(155deg, #3c0e10 0%, #561618 46%, #411012 100%)'
      }}
    >
      {/* Subtle Architectural Honeycomb Pattern (Official ZEMZAMI Catalogue Visual DNA) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='68' height='118' viewBox='0 0 68 118'%3E%3Cpath d='M34 0 L68 19.6 L68 59 L34 78.6 L0 59 L0 19.6 Z M34 78.6 L34 118 M0 98.3 L34 118 L68 98.3' fill='none' stroke='%23f6be44' stroke-width='1.1'/%3E%3C/svg%3E")`,
          backgroundSize: '68px 118px'
        }}
      />

      {/* Warm Golden Studio Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(245, 178, 42, 0.7) 0%, transparent 70%)'
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-[460px] h-[460px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.65) 0%, transparent 70%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 lg:px-12">
        {/* ================= MAIN EDITORIAL SPREAD ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14 lg:mb-16">
          {/* LEFT COLUMN (5 cols): Monumental 1960 Heritage Emblem + Real Iconic ZEMZAMI Jars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-[32px] border border-amber-300/20 bg-gradient-to-b from-[#2f090b]/85 via-[#471113]/75 to-[#2b080a]/90 p-6 sm:p-8 shadow-[0_28px_70px_rgba(18,3,4,0.45)] overflow-hidden">
              {/* Top Golden Accent Bar */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-amber-300/90">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Depuis 1960</span>
                </span>
                <span
                  dir="rtl"
                  className="text-lg sm:text-xl font-bold text-amber-200 tracking-wide"
                >
                  الزمزامي
                </span>
              </div>

              {/* Monumental Stacked "1960" Catalogue Typography + Authentic Studio Packshots */}
              <div className="relative flex items-end justify-between gap-2 min-h-[250px] sm:min-h-[285px] pt-2 pb-4">
                {/* Stacked Golden Year Backdrop (Echoing Page 02 of Catalogue ZEMZAMI 2026) */}
                <div
                  aria-hidden="true"
                  className="select-none pointer-events-none leading-[0.82] font-serif font-bold tracking-tight"
                >
                  <span className="block text-[5.4rem] sm:text-[6.8rem] text-amber-400/95 drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
                    19
                  </span>
                  <span className="block text-[5.4rem] sm:text-[6.8rem] text-amber-300/90 drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)]">
                    60
                  </span>
                </div>

                {/* Authentic Photographed ZEMZAMI Icons: 1969 Red-Cap Heritage Pot + Flagship Glass Jar */}
                <div className="relative flex items-end justify-end -mr-1 sm:mr-0">
                  {/* Soft golden spotlight behind jars */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-6 rounded-full blur-2xl opacity-45 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(251,191,36,0.55) 0%, transparent 72%)'
                    }}
                  />
                  {/* Iconic 1969 Red-Cap PET Jar (Real Photo from Catalogue Page 5) */}
                  <motion.img
                    whileHover={{ y: -6, rotate: -4 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    src="/assets/catalog_formats/boite_250g_pet.png"
                    alt="Pot historique ZEMZAMI au couvercle rouge"
                    draggable={false}
                    className="relative z-10 h-[145px] sm:h-[168px] w-auto object-contain -mr-7 sm:-mr-8 mb-1 -rotate-6 select-none"
                    style={{
                      filter: 'drop-shadow(0 18px 20px rgba(15, 3, 4, 0.55))'
                    }}
                  />
                  {/* Flagship ZEMZAMI Miel d'Oranger Glass Jar */}
                  <motion.img
                    whileHover={{ y: -8, rotate: 3 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                    src="/assets/catalog_studio/studio_oranger.png"
                    alt="Miel de Fleur d'Oranger ZEMZAMI"
                    draggable={false}
                    className="relative z-20 h-[215px] sm:h-[250px] w-auto object-contain rotate-2 select-none"
                    style={{
                      filter: 'drop-shadow(0 24px 28px rgba(15, 3, 4, 0.62))'
                    }}
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-gradient-to-r from-amber-300/40 via-amber-200/20 to-transparent my-4" />

              {/* Authentic Crystallization Note from Official Catalogue ZEMZAMI 2026 (Page 02) */}
              <div className="rounded-2xl bg-white/[0.06] border border-amber-200/15 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-amber-300 tracking-wide">
                    Votre miel cristallise ?
                  </span>
                  <span dir="rtl" className="text-xs font-semibold text-amber-200/90">
                    تبلور العسل ظاهرة طبيعية
                  </span>
                </div>
                <p className="text-[11.5px] sm:text-xs text-amber-100/80 leading-relaxed">
                  C&apos;est un phénomène naturel et un vrai gage d&apos;authenticité. Pour lui
                  redonner toute sa fluidité, réchauffez doucement le pot au bain-marie sans dépasser
                  40&nbsp;°C.
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN (7 cols): Authentic Deep-Researched ZEMZAMI Story Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-300/25 mb-5">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-200">
                Maison Zemzami &bull; Héritage Marocain
              </span>
            </div>

            <h2
              style={{ fontFamily: 'var(--font-editorial)' }}
              className="text-3xl sm:text-5xl lg:text-[3.2rem] font-semibold text-[#fffaf0] leading-[1.1] tracking-tight mb-6"
            >
              L&apos;histoire d&apos;une passion apicole,{' '}
              <span className="italic text-amber-300">de Tamanar aux tables du Maroc</span>
            </h2>

            {/* Heartfelt, Authentic Narrative Paragraphs with Classic Editorial Drop-Cap */}
            <div className="space-y-4 text-amber-50/88 text-sm sm:text-[15.5px] leading-[1.82] font-normal">
              <p>
                <span
                  style={{ fontFamily: 'var(--font-editorial)' }}
                  className="float-left text-5xl sm:text-[3.6rem] leading-[0.82] font-bold text-amber-400 pr-3 pt-1 select-none"
                >
                  D
                </span>
                ès la fin des années 1950, l&apos;aventure{' '}
                <strong className="text-white font-semibold">ZEMZAMI</strong> naît de la passion
                d&apos;<strong className="text-amber-200 font-semibold">Abdelkébir Zemzami</strong>,
                garde forestier dans la région de{' '}
                <strong className="text-white font-semibold">Tamanar</strong>, au cœur du Souss.
                Inspiré par les collines sauvages de thym et la vie des ruches, il s&apos;initie à
                l&apos;apiculture moderne et pose dès{' '}
                <strong className="text-amber-300 font-semibold">1960</strong> les fondations
                d&apos;une véritable maison familiale dédiée au miel marocain.
              </p>

              <p>
                Guidée par la{' '}
                <strong className="text-amber-200 font-semibold">transhumance des ruches</strong> au
                rythme des floraisons — des montagnes du Souss aux vergers d&apos;orangers et forêts
                d&apos;eucalyptus du{' '}
                <strong className="text-white font-semibold">Gharb</strong>, jusqu&apos;au{' '}
                <strong className="text-white font-semibold">Rif</strong> — la marque{' '}
                <strong className="text-white font-semibold">ZEMZAMI</strong> voit officiellement le
                jour en <strong className="text-amber-300 font-semibold">1969</strong>. Son célèbre
                pot au couvercle rouge s&apos;impose alors comme un repère familier dans les
                épiceries et sur les tables de générations de familles à travers tout le Royaume.
              </p>

              <p>
                Transmise de père en fils et structurée autour de son unité de conditionnement à{' '}
                <strong className="text-white font-semibold">Témara</strong> sous autorisation
                sanitaire{' '}
                <strong className="text-amber-200 font-semibold">ONSSA MA M.3.8.13</strong>, la
                maison <strong className="text-white font-semibold">ZEMZAMI</strong> perpétue
                aujourd&apos;hui la même exigence : sélectionner chaque récolte pour sa couleur, son
                parfum et sa pureté — du miel toutes fleurs à la fleur d&apos;oranger, du thym à
                l&apos;eucalyptus, jusqu&apos;au gingembre, au{' '}
                <strong className="text-white font-semibold">Petit Abi</strong> et au{' '}
                <strong className="text-white font-semibold">Thé vert 4011</strong>.
              </p>
            </div>

            {/* 3 Clean Authentic Heritage Markers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7">
              {ZEMZAMI_HERITAGE_FACTS.map((fact, idx) => {
                const Icons = [Award, Compass, ShieldCheck];
                const Icon = Icons[idx] || Award;
                return (
                  <div
                    key={fact.value}
                    className="rounded-2xl bg-white/[0.06] border border-amber-200/15 px-4 py-3.5 backdrop-blur-xs"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="font-serif text-lg sm:text-xl font-bold text-amber-300 leading-none">
                        {fact.value}
                      </span>
                    </div>
                    <span className="block text-[11.5px] text-amber-100/75 leading-snug">
                      {fact.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ================= INTERACTIVE LIVING HERITAGE TIMELINE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-[28px] border border-amber-300/20 bg-[#2a080a]/75 backdrop-blur-md p-5 sm:p-7 lg:p-8 shadow-[0_20px_50px_rgba(12,2,3,0.38)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-amber-300/90">
              Chronologie de la Maison ZEMZAMI
            </span>
            <span className="text-xs text-amber-100/60">
              Cliquez sur une étape pour explorer notre parcours
            </span>
          </div>

          {/* Interactive Year Pills */}
          <div
            role="tablist"
            aria-label="Chronologie Maison ZEMZAMI"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5 mb-6"
          >
            {ZEMZAMI_TIMELINE.map((item) => {
              const isActive = item.id === activeMilestone.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveMilestoneId(item.id)}
                  className={`relative text-left rounded-2xl px-3.5 py-3 border transition-all cursor-pointer ${
                    isActive
                      ? 'border-amber-400/90 text-[#3c0e10]'
                      : 'border-amber-200/15 bg-white/[0.03] text-amber-100/80 hover:bg-white/[0.08] hover:border-amber-300/35'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="zemzamiTimelineActivePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-[15px] bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 shadow-[0_8px_22px_rgba(245,158,11,0.32)]"
                    />
                  )}
                  <span
                    className={`relative z-10 block font-serif text-sm sm:text-base font-bold leading-tight ${
                      isActive ? 'text-[#3c0e10]' : 'text-amber-300'
                    }`}
                  >
                    {item.year}
                  </span>
                  <span
                    className={`relative z-10 block text-[11px] mt-0.5 truncate ${
                      isActive ? 'text-[#521417] font-semibold' : 'text-amber-100/65'
                    }`}
                  >
                    {item.region}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Active Milestone Story Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl bg-gradient-to-r from-white/[0.07] via-white/[0.04] to-transparent border border-amber-200/15 p-5 sm:p-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
            >
              <div className="shrink-0 md:w-56">
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.22em] text-amber-400 mb-1">
                  {activeMilestone.region}
                </span>
                <h3
                  style={{ fontFamily: 'var(--font-editorial)' }}
                  className="text-xl sm:text-2xl font-semibold text-white leading-snug"
                >
                  {activeMilestone.title}
                </h3>
              </div>

              <div className="hidden md:block w-px self-stretch bg-amber-300/20" />

              <p className="text-sm sm:text-[15px] text-amber-50/85 leading-relaxed flex-1">
                {activeMilestone.summary}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

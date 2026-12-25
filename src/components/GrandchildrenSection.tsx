import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import type { GrandchildCard } from '../config/familyConfig';
import { GoldDivider, HollyCorner } from './ChristmasIllustrations';
import { GrandchildCharacter } from './characters/ChristmasCharacters';

const CHILD_VARIANTS = ['boy-gift', 'girl-candy', 'boy-wave', 'girl-kiss'] as const;

interface GrandchildrenSectionProps {
  grandfatherName: string;
  grandchildren: GrandchildCard[];
  onPlayChime: () => void;
}

export function GrandchildrenSection({
  grandfatherName,
  grandchildren,
  onPlayChime,
}: GrandchildrenSectionProps) {
  const [united, setUnited] = useState(false);

  const handleUniteHearts = () => {
    setUnited((prev) => {
      if (!prev) onPlayChime();
      return !prev;
    });
  };

  return (
    <section
      id="grandchildren"
      className="relative overflow-hidden bg-[#0E241C] px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm tracking-[0.26em] uppercase text-[#D8B76E]">
            Voices of Love
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#FCF8F0] sm:text-5xl [text-wrap:balance]">
            A Little Love From Each of Us
          </h2>
          <GoldDivider className="my-6" />
          <p className="font-serif text-base leading-relaxed text-[#E7DAC3]/85">
            Every little heart holds a special corner of your love, {grandfatherName}. Together,
            these wishes carry all the warmth we feel for you.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {grandchildren.map((note, idx) => (
            <motion.article
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: Math.min(idx * 0.08, 0.32) }}
              className="parchment-surface relative flex flex-col justify-between overflow-hidden rounded-lg p-6 text-[#211613] shadow-[0_20px_50px_rgba(0,0,0,0.35)] ring-1 ring-[#C29E50]/45 sm:p-8"
            >
              <HollyCorner className="pointer-events-none absolute left-2 top-2 opacity-60" />
              <HollyCorner className="pointer-events-none absolute right-2 top-2 rotate-90 opacity-60" />

              <div>
                <div className="flex items-center gap-5">
                  {/* Illustrated 2D Storybook Grandchild */}
                  <div className="flex h-24 w-24 shrink-0 items-end justify-center overflow-hidden rounded-full border-2 border-[#C29E50]/85 bg-gradient-to-b from-[#1E4B3A] to-[#0D241C] pt-1 shadow-md sm:h-28 sm:w-28">
                    <GrandchildCharacter
                      variant={CHILD_VARIANTS[idx % CHILD_VARIANTS.length]}
                      size={80}
                      hearts={idx === 3}
                    />
                  </div>

                  {/* Title & Subtitle */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-2xl font-bold text-[#4A0E18] sm:text-3xl">
                      {note.name}
                    </h3>
                    <p className="mt-0.5 text-xs tracking-wide text-[#6B574C]">
                      {note.subtitle}
                    </p>
                  </div>
                </div>

                {/* Heartfelt Message */}
                <p className="mt-6 font-serif text-base italic leading-relaxed text-[#2D1F1B]">
                  “{note.message}”
                </p>
              </div>

              {/* Card Sign-Off */}
              <div className="mt-6 flex items-center justify-between border-t border-[#D9C6A5] pt-4">
                <span className="font-script text-2xl text-[#661523]">With all our love</span>
                <Heart
                  className="h-4 w-4 fill-[#8C1F31]/80 text-[#8C1F31]"
                  aria-hidden="true"
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Closing Heart Unity Animation */}
        <div className="mt-16 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={handleUniteHearts}
            className="gold-foil-bg inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 py-3 font-display text-lg font-bold tracking-wide text-[#2A170B] shadow-[0_10px_30px_rgba(216,183,110,0.28)] transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E5BE] whitespace-nowrap shrink-0"
          >
            <Heart className="h-4.5 w-4.5 fill-[#7F1D2E] text-[#7F1D2E]" aria-hidden="true" />
            <span>{united ? 'Hide Combined Heart' : 'Bring All Our Love Together'}</span>
          </button>

          <AnimatePresence>
            {united && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -12 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative mt-10 flex w-full max-w-2xl flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#17392C] to-[#0B1E17] px-6 py-12 ring-1 ring-[#D8B76E]/45 sm:px-10"
              >
                {/* Converging glowing messages forming one heart */}
                <div className="relative flex h-44 w-full items-center justify-center">
                  {grandchildren.map((note, i) => {
                    const angle =
                      (i / Math.max(grandchildren.length, 1)) * Math.PI * 2 - Math.PI / 2;
                    const startX = Math.cos(angle) * 165;
                    const startY = Math.sin(angle) * 78;
                    return (
                      <motion.span
                        key={note.id}
                        initial={{ x: startX, y: startY, opacity: 0.95, scale: 1 }}
                        animate={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                        transition={{
                          duration: 1.5,
                          delay: i * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute font-display text-sm font-semibold tracking-wide text-[#F4E5BE]"
                      >
                        {note.name}
                      </motion.span>
                    );
                  })}

                  {/* Glowing unified heart */}
                  <motion.div
                    initial={{ scale: 0.25, opacity: 0 }}
                    animate={{ scale: [0.25, 1.15, 1], opacity: 1 }}
                    transition={{ duration: 1.1, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.14, 1], opacity: [0.35, 0.6, 0.35] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute h-36 w-36 rounded-full bg-[#D8B76E]/25 blur-2xl"
                    />
                    <Heart
                      className="relative h-28 w-28 fill-[#8C1F31] text-[#E7CE93] drop-shadow-[0_0_25px_rgba(231,206,147,0.45)] sm:h-32 sm:w-32"
                      strokeWidth={1.2}
                    />
                    <Sparkles
                      className="absolute h-7 w-7 text-[#FCF8F0]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 1.4 }}
                  className="mt-2 max-w-lg"
                >
                  <p className="font-script text-4xl text-[#E7CE93] sm:text-5xl">
                    One Great Heart of Love
                  </p>
                  <p className="mt-3 font-serif text-base leading-relaxed text-[#F7F0E2]/90">
                    Gratitude · Laughter · Warmth · Devotion
                  </p>
                  <p className="mt-3 font-serif text-sm italic text-[#D8B76E]/90">
                    All of our little hearts beat together as one for you, {grandfatherName}.
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

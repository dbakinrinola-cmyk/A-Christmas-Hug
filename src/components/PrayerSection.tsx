import { useState } from 'react';
import { motion } from 'framer-motion';
import { PRAYER_CROSS_IMAGE } from '../config/familyConfig';
import { GoldDivider } from './ChristmasIllustrations';
import { AngelCharacter } from './characters/ChristmasCharacters';

interface PrayerSectionProps {
  heading: string;
  paragraphs: string[];
}

export function PrayerSection({ heading, paragraphs }: PrayerSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="prayer"
      className="relative overflow-hidden border-t border-[#D8B76E]/25 bg-gradient-to-b from-[#081712] via-[#0E241C] to-[#081712] px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Subtle radiant halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D8B76E]/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Glowing Golden Cross Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5"
          >
            <div className="pointer-events-none absolute -right-4 -top-10 z-20 sm:-right-8">
              <AngelCharacter size={108} className="drop-shadow-[0_10px_24px_rgba(244,229,190,0.3)]" />
            </div>
            <div className="relative overflow-hidden rounded-t-full border border-[#D8B76E]/55 bg-[#071510] p-3 shadow-[0_24px_65px_rgba(0,0,0,0.55)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-[#0D2119]">
                {!imgFailed ? (
                  <img
                    src={PRAYER_CROSS_IMAGE}
                    alt="Glowing antique golden cross beside a beeswax candle and evergreen pine"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <svg viewBox="0 0 120 160" className="h-36 w-28 text-[#D8B76E]" fill="currentColor">
                      <rect x="52" y="16" width="16" height="128" rx="4" />
                      <rect x="20" y="48" width="80" height="16" rx="4" />
                    </svg>
                  </div>
                )}
                {/* Soft candlelight glow pulse */}
                <div
                  aria-hidden="true"
                  className="animate-candle pointer-events-none absolute inset-0 bg-radial from-[#E7CE93]/18 via-transparent to-transparent"
                />
              </div>
            </div>
          </motion.div>

          {/* Sacred Prayer Prose */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <p className="font-display text-sm tracking-[0.26em] uppercase text-[#D8B76E]">
              A Blessing Across Generations
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#FCF8F0] sm:text-5xl [text-wrap:balance]">
              {heading}
            </h2>
            <GoldDivider className="my-7 lg:justify-start" />

            <div className="space-y-5 font-serif text-lg leading-[1.85] text-[#F4ECDC]/95">
              {paragraphs.map((line, idx) => (
                <p
                  key={idx}
                  className={
                    idx === paragraphs.length - 1
                      ? 'pt-2 font-display text-2xl font-semibold italic text-[#E7CE93] sm:text-3xl'
                      : ''
                  }
                >
                  {line}
                </p>
              ))}
            </div>

            <p className="mt-8 font-script text-4xl text-[#D8B76E]">Amen</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, RotateCcw, Sparkles, Star } from 'lucide-react';
import type { GiftSurprise } from '../config/familyConfig';
import { GoldDivider } from './ChristmasIllustrations';

interface SurprisesSectionProps {
  grandfatherName: string;
  hiddenWishTitle: string;
  hiddenWishMessage: string;
  gifts: GiftSurprise[];
  hugCount: number;
  onSendHug: () => void;
  onPlayChime: () => void;
}

interface CountdownState {
  isChristmasDay: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  year: number;
}

function computeCountdown(): CountdownState {
  const now = new Date();
  const year = now.getFullYear();
  if (now.getMonth() === 11 && now.getDate() === 25) {
    return { isChristmasDay: true, days: 0, hours: 0, minutes: 0, seconds: 0, year };
  }
  let target = new Date(year, 11, 25, 0, 0, 0, 0);
  if (now.getTime() > target.getTime()) {
    target = new Date(year + 1, 11, 25, 0, 0, 0, 0);
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { isChristmasDay: false, days, hours, minutes, seconds, year: target.getFullYear() };
}

interface ShowerItem {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  kind: 'heart' | 'star';
}

export function SurprisesSection({
  grandfatherName,
  hiddenWishTitle,
  hiddenWishMessage,
  gifts,
  hugCount,
  onSendHug,
  onPlayChime,
}: SurprisesSectionProps) {
  const [countdown, setCountdown] = useState<CountdownState>(computeCountdown);
  const [wishRevealed, setWishRevealed] = useState(false);
  const [openedGifts, setOpenedGifts] = useState<Record<string, boolean>>({});
  const [loveRevealed, setLoveRevealed] = useState(false);
  const [hugBurst, setHugBurst] = useState<ShowerItem[]>([]);
  const [hugAnimating, setHugAnimating] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(computeCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleOpenGift = (id: string) => {
    if (!openedGifts[id]) {
      setOpenedGifts((prev) => ({ ...prev, [id]: true }));
      onPlayChime();
    }
  };

  const handleRewrap = () => {
    setOpenedGifts({});
  };

  const handleRevealWish = () => {
    setWishRevealed((prev) => {
      if (!prev) onPlayChime();
      return !prev;
    });
  };

  const handleHugClick = () => {
    onSendHug();
    onPlayChime();
    setHugAnimating(true);

    const items: ShowerItem[] = Array.from({ length: 28 }, (_, i) => ({
      id: Date.now() + i,
      left: `${8 + Math.random() * 84}%`,
      size: 16 + Math.random() * 20,
      duration: 2.1 + Math.random() * 1.4,
      delay: Math.random() * 0.4,
      driftX: (Math.random() - 0.5) * 90,
      kind: i % 3 === 0 ? 'star' : 'heart',
    }));
    setHugBurst(items);

    window.setTimeout(() => setHugAnimating(false), 700);
    window.setTimeout(() => setHugBurst([]), 4000);
  };

  const handleFamilyLove = () => {
    setLoveRevealed(true);
    onPlayChime();
  };

  const anyGiftOpen = Object.values(openedGifts).some(Boolean);

  const giftStyles: Record<
    GiftSurprise['colorScheme'],
    { body: string; lid: string; ribbon: string }
  > = {
    burgundy: {
      body: 'from-[#7F1D2E] to-[#56111D]',
      lid: 'from-[#942437] to-[#6E1726]',
      ribbon: 'bg-[#E7CE93]',
    },
    evergreen: {
      body: 'from-[#1D4B3A] to-[#102B21]',
      lid: 'from-[#26604A] to-[#173C2E]',
      ribbon: 'bg-[#E7CE93]',
    },
    gold: {
      body: 'from-[#C8A352] to-[#98742D]',
      lid: 'from-[#DFBF74] to-[#B08A3A]',
      ribbon: 'bg-[#7F1D2E]',
    },
  };

  return (
    <section
      id="surprises"
      className="relative overflow-hidden border-t border-[#D8B76E]/20 bg-[#0D221B] px-5 py-24 sm:px-8 sm:py-28"
    >
      {/* Shower of hearts & stars overlay on "Send Grandpa a Hug" */}
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
        {hugBurst.map((item) => (
          <motion.div
            key={item.id}
            initial={{ y: '105vh', x: 0, opacity: 0, scale: 0.6 }}
            animate={{ y: '-10vh', x: item.driftX, opacity: [0, 1, 1, 0], scale: [0.7, 1.2, 1] }}
            transition={{ duration: item.duration, delay: item.delay, ease: 'easeOut' }}
            style={{ left: item.left }}
            className="absolute"
          >
            {item.kind === 'heart' ? (
              <Heart
                style={{ width: item.size, height: item.size }}
                className="fill-[#B52B42] text-[#F4E5BE] drop-shadow-[0_0_10px_rgba(244,229,190,0.6)]"
              />
            ) : (
              <Star
                style={{ width: item.size, height: item.size }}
                className="fill-[#E7CE93] text-[#FCF8F0] drop-shadow-[0_0_12px_rgba(231,206,147,0.8)]"
              />
            )}
          </motion.div>
        ))}
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm tracking-[0.26em] uppercase text-[#D8B76E]">
            Little Moments of Joy
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#FCF8F0] sm:text-5xl [text-wrap:balance]">
            Christmas Surprises Just For You
          </h2>
          <GoldDivider className="my-6" />
          <p className="font-serif text-base leading-relaxed text-[#E7DAC3]/85">
            Unwrap each little gift below, reveal a hidden wish, and send yourself a warm family hug.
          </p>
        </motion.div>

        {/* 1. Festive Christmas Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mt-12 max-w-3xl rounded-xl bg-gradient-to-b from-[#16362A] to-[#0E241C] px-6 py-8 text-center shadow-[0_18px_45px_rgba(0,0,0,0.3)] ring-1 ring-[#D8B76E]/40 sm:px-10"
        >
          {countdown.isChristmasDay ? (
            <div>
              <p className="font-script text-4xl text-[#E7CE93] sm:text-5xl">
                Merry Christmas Day, {grandfatherName}!
              </p>
              <p className="mt-3 font-serif text-base text-[#F7F0E2]/90">
                Today is the blessed day we celebrate the gift of Christ — and the gift of having
                you in our family!
              </p>
            </div>
          ) : (
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.26em] uppercase text-[#E7CE93]">
                Counting Down to Christmas Day {countdown.year}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                {[
                  { label: 'Days', value: countdown.days },
                  { label: 'Hours', value: countdown.hours },
                  { label: 'Minutes', value: countdown.minutes },
                  { label: 'Seconds', value: countdown.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-lg bg-[#0A1C15]/80 px-3 py-4 ring-1 ring-[#D8B76E]/25"
                  >
                    <div className="font-display text-4xl font-semibold tabular-nums text-[#F4E5BE] sm:text-5xl">
                      {String(unit.value).padStart(2, '0')}
                    </div>
                    <div className="mt-1 text-xs tracking-[0.18em] uppercase text-[#D8B76E]/80">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* 2. Open a Present — Three Interactive Gift Boxes */}
        <div className="mt-16">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#FCF8F0]">
                Open a Present
              </h3>
              <p className="mt-1 font-serif text-sm text-[#E7DAC3]/80">
                Tap each wrapped gift box to unveil a special note inside.
              </p>
            </div>
            {anyGiftOpen && (
              <button
                type="button"
                onClick={handleRewrap}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#D8B76E]/45 px-4 py-2 text-xs font-medium text-[#F4E5BE] hover:bg-[#D8B76E]/12 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Rewrap All Presents</span>
              </button>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
            {gifts.map((gift, idx) => {
              const isOpen = !!openedGifts[gift.id];
              const style = giftStyles[gift.colorScheme];

              return (
                <motion.div
                  key={gift.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="flex min-h-[290px] flex-col"
                >
                  <AnimatePresence mode="wait">
                    {!isOpen ? (
                      <motion.button
                        key="closed"
                        type="button"
                        onClick={() => handleOpenGift(gift.id)}
                        whileHover={{ y: -6 }}
                        whileTap={{ scale: 0.97 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center rounded-xl bg-[#0B1D16] p-8 text-center shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-1 ring-[#D8B76E]/35 transition-shadow hover:ring-[#D8B76E]/75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E5BE]"
                      >
                        {/* Tactile wrapped CSS gift box */}
                        <div className="relative mb-6 h-28 w-28">
                          {/* Ribbon bow */}
                          <div className="absolute -top-4 left-1/2 z-20 flex -translate-x-1/2 items-end gap-0.5">
                            <span
                              className={`h-5 w-6 -rotate-12 rounded-tl-full rounded-tr-full ${style.ribbon} shadow-sm`}
                            />
                            <span
                              className={`h-5 w-6 rotate-12 rounded-tl-full rounded-tr-full ${style.ribbon} shadow-sm`}
                            />
                          </div>
                          {/* Gift lid */}
                          <div
                            className={`relative z-10 h-8 w-full rounded-t-sm bg-gradient-to-b ${style.lid} shadow-md transition-transform duration-300 group-hover:-translate-y-2`}
                          >
                            <div
                              className={`mx-auto h-full w-5 ${style.ribbon} opacity-95`}
                            />
                          </div>
                          {/* Gift base */}
                          <div
                            className={`relative mx-auto h-20 w-[88%] rounded-b-sm bg-gradient-to-b ${style.body} shadow-lg`}
                          >
                            <div
                              className={`mx-auto h-full w-5 ${style.ribbon} opacity-95`}
                            />
                            <div
                              className={`absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 ${style.ribbon} opacity-90`}
                            />
                          </div>
                        </div>

                        <p className="font-display text-2xl font-semibold text-[#FCF8F0]">
                          {gift.label}
                        </p>
                        <span className="mt-2 inline-flex items-center gap-1.5 text-xs tracking-wider uppercase text-[#E7CE93]">
                          <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                          Tap to Unwrap
                        </span>
                      </motion.button>
                    ) : (
                      <motion.div
                        key="open"
                        initial={{ opacity: 0, scale: 0.9, rotateY: -12 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        className="parchment-surface relative flex h-full w-full flex-col justify-between rounded-xl p-7 text-center text-[#211613] shadow-[0_18px_45px_rgba(0,0,0,0.4)] ring-1 ring-[#C29E50]/70"
                      >
                        <div className="flex flex-col items-center">
                          <Sparkles className="h-6 w-6 text-[#A6833A]" aria-hidden="true" />
                          <h4 className="mt-3 font-display text-2xl font-bold text-[#661523]">
                            {gift.title}
                          </h4>
                          <p className="mt-4 font-serif text-base italic leading-relaxed text-[#2D1F1B]">
                            “{gift.message}”
                          </p>
                        </div>
                        <p className="mt-6 font-script text-2xl text-[#661523]">
                          Opened with love
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 3. Wish, 4. Hug & 5. Family Love interactive row */}
        <div className="mt-16 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {/* A Christmas Wish */}
          <div className="flex flex-col justify-between rounded-xl bg-[#132E25] p-7 text-center ring-1 ring-[#D8B76E]/35">
            <div>
              <Star className="mx-auto h-7 w-7 text-[#E7CE93]" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#FCF8F0]">
                A Christmas Wish
              </h3>
              <p className="mt-2 font-serif text-sm text-[#E7DAC3]/80">
                A quiet, heartfelt wish tucked away just for you.
              </p>

              <AnimatePresence>
                {wishRevealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.45 }}
                    className="parchment-surface mt-5 rounded-lg p-5 text-[#211613] ring-1 ring-[#C29E50]/60"
                  >
                    <p className="font-display text-lg font-bold text-[#661523]">
                      {hiddenWishTitle}
                    </p>
                    <p className="mt-2 font-serif text-sm italic leading-relaxed text-[#2D1F1B]">
                      {hiddenWishMessage}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleRevealWish}
              className="mt-6 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full border border-[#D8B76E]/65 px-5 py-2.5 text-sm font-semibold text-[#F4E5BE] transition-colors hover:bg-[#D8B76E]/15 whitespace-nowrap"
            >
              {wishRevealed ? 'Tuck Wish Away' : 'Reveal Hidden Wish'}
            </button>
          </div>

          {/* Send Grandpa a Hug */}
          <div className="flex flex-col justify-between rounded-xl bg-gradient-to-b from-[#5F1321] to-[#420C16] p-7 text-center ring-1 ring-[#E7CE93]/40">
            <div>
              <motion.div
                animate={hugAnimating ? { scale: [1, 1.4, 1.05, 1] } : { scale: [1, 1.07, 1] }}
                transition={
                  hugAnimating
                    ? { duration: 0.65, ease: 'easeOut' }
                    : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                }
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E7CE93]/15"
              >
                <Heart className="h-9 w-9 fill-[#E7CE93] text-[#FCF8F0]" strokeWidth={1.3} />
              </motion.div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#FCF8F0]">
                Send Grandpa a Hug
              </h3>
              <p className="mt-2 font-serif text-sm text-[#F4E5BE]/85">
                Fill the screen with warm hearts and golden stars!
              </p>
              <p className="mt-4 font-display text-3xl font-semibold tabular-nums text-[#F4E5BE]">
                {hugCount} {hugCount === 1 ? 'Hug' : 'Hugs'} Sent
              </p>
            </div>

            <button
              type="button"
              onClick={handleHugClick}
              className="gold-foil-bg mt-6 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-[#2A170B] shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <Heart className="h-4 w-4 fill-[#7F1D2E] text-[#7F1D2E]" aria-hidden="true" />
              <span>Send a Christmas Hug</span>
            </button>
          </div>

          {/* A Family Love Button */}
          <div className="flex flex-col justify-between rounded-xl bg-[#132E25] p-7 text-center ring-1 ring-[#D8B76E]/35">
            <div>
              <Sparkles
                className="mx-auto h-7 w-7 text-[#E7CE93]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#FCF8F0]">
                A Family Love Note
              </h3>
              <p className="mt-2 font-serif text-sm text-[#E7DAC3]/80">
                Whenever you need a reminder of how treasured you are, press below.
              </p>

              <AnimatePresence>
                {loveRevealed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-5 rounded-lg bg-[#0A1C15] p-5 ring-1 ring-[#D8B76E]/55"
                  >
                    <p className="font-script text-3xl leading-snug text-[#F4E5BE]">
                      {grandfatherName}, you are loved more than you will ever know!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleFamilyLove}
              className="mt-6 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full border border-[#D8B76E]/65 px-5 py-2.5 text-sm font-semibold text-[#F4E5BE] transition-colors hover:bg-[#D8B76E]/15 whitespace-nowrap"
            >
              Tap For a Reminder
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

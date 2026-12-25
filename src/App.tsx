import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check, ChevronDown, Mail, Music, Share2, VolumeX } from 'lucide-react';
import {
  DEFAULT_FAMILY_CONFIG,
  HERO_TREE_IMAGE,
  HUG_COUNT_STORAGE_KEY,
} from './config/familyConfig';
import { christmasAudio } from './utils/christmasAudio';
import { SnowfallOverlay } from './components/SnowfallOverlay';
import { GoldDivider, HollyCorner } from './components/ChristmasIllustrations';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { GrandchildrenSection } from './components/GrandchildrenSection';
import { MemoriesGallery } from './components/MemoriesGallery';
import { PrayerSection } from './components/PrayerSection';
import { SurprisesSection } from './components/SurprisesSection';
import { FinaleFireworks } from './components/FinaleFireworks';
import { ChristmasStorybook } from './components/ChristmasStorybook';
import {
  AngelCharacter,
  ElfCharacter,
  GrandchildCharacter,
  GrandpaCharacter,
  RudolphCharacter,
} from './components/characters/ChristmasCharacters';

function loadHugCount(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.localStorage.getItem(HUG_COUNT_STORAGE_KEY);
    const num = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(num) && num >= 0 ? num : 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const config = DEFAULT_FAMILY_CONFIG;
  const [hugCount, setHugCount] = useState<number>(loadHugCount);
  const [envelopeOpen, setEnvelopeOpen] = useState<boolean>(false);
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState<boolean>(false);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 3200);
  }, []);

  // Stop audio gracefully on unmount
  useEffect(() => {
    return () => {
      christmasAudio.pause();
    };
  }, []);

  const handleOpenSurprise = async () => {
    setEnvelopeOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    // Start gentle instrumental Christmas music only after user gesture
    const started = await christmasAudio.start();
    if (started) {
      setMusicPlaying(true);
    }
  };

  const handleToggleMusic = async () => {
    if (musicPlaying) {
      christmasAudio.pause();
      setMusicPlaying(false);
    } else {
      const started = await christmasAudio.start();
      setMusicPlaying(started);
      if (!started) {
        showToast('Audio could not start on this device.');
      }
    }
  };

  const handlePlayChime = useCallback(() => {
    if (musicPlaying) {
      christmasAudio.playSparkleChime();
    }
  }, [musicPlaying]);

  const handleSendHug = () => {
    setHugCount((prev) => {
      const updated = prev + 1;
      try {
        window.localStorage.setItem(HUG_COUNT_STORAGE_KEY, String(updated));
      } catch {
        // ignore storage limit
      }
      return updated;
    });
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        showToast('Family card link copied to share!');
      } else {
        throw new Error('Clipboard unavailable');
      }
    } catch {
      showToast('Copy the address from your browser bar to share this card.');
    }
  };

  const handleReplayEnvelope = () => {
    setEnvelopeOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B1E17] text-[#F7F0E2]">
        {/* Persistent gentle snowfall */}
        <SnowfallOverlay count={envelopeOpen ? 28 : 42} subtle={envelopeOpen} />

        {/* Opening Full-Screen Christmas Envelope */}
        <AnimatePresence>
          {!envelopeOpen && (
            <OpeningEnvelope
              title={config.envelopeTitle}
              subtitle={config.envelopeSubtitle}
              onOpen={handleOpenSurprise}
            />
          )}
        </AnimatePresence>

        {/* Main Christmas Card Experience */}
        {envelopeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            {/* Clean 3-Zone Top Bar */}
            <header className="sticky top-0 z-30 border-b border-[#D8B76E]/25 bg-[#081712]/88 backdrop-blur-md">
              <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
                {/* Zone 1: Wordmark */}
                <a
                  href="#top"
                  className="font-display text-xl font-semibold tracking-wide text-[#F4E5BE] whitespace-nowrap shrink-0"
                >
                  For {config.grandfatherName}
                </a>

                {/* Zone 2: Concise single-line section links */}
                <nav
                  aria-label="Christmas card sections"
                  className="hidden items-center gap-6 text-sm font-medium text-[#E7DAC3]/85 md:flex"
                >
                  <a
                    href="#letter"
                    className="transition-colors hover:text-[#F4E5BE] whitespace-nowrap shrink-0"
                  >
                    Letter
                  </a>
                  <a
                    href="#story"
                    className="transition-colors hover:text-[#F4E5BE] whitespace-nowrap shrink-0"
                  >
                    Story
                  </a>
                  <a
                    href="#grandchildren"
                    className="transition-colors hover:text-[#F4E5BE] whitespace-nowrap shrink-0"
                  >
                    Our Love
                  </a>
                  <a
                    href="#memories"
                    className="transition-colors hover:text-[#F4E5BE] whitespace-nowrap shrink-0"
                  >
                    Memories
                  </a>
                  <a
                    href="#surprises"
                    className="transition-colors hover:text-[#F4E5BE] whitespace-nowrap shrink-0"
                  >
                    Surprises
                  </a>
                </nav>

                {/* Zone 3: Single primary action — Music Toggle */}
                <button
                  type="button"
                  onClick={handleToggleMusic}
                  aria-label={musicPlaying ? 'Pause Christmas music' : 'Play Christmas music'}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-[#D8B76E]/55 bg-[#122D23] px-4 py-1.5 text-xs font-medium text-[#F4E5BE] transition-colors hover:bg-[#1A3F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4E5BE] whitespace-nowrap shrink-0"
                >
                  {musicPlaying ? (
                    <>
                      <Music className="h-3.5 w-3.5 text-[#E7CE93]" aria-hidden="true" />
                      <span>Pause Music</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-3.5 w-3.5 text-[#D8B76E]/80" aria-hidden="true" />
                      <span>Play Music</span>
                    </>
                  )}
                </button>
              </div>
            </header>

            <main id="top">
              {/* HERO: Magnificent Decorated Christmas Tree */}
              <section className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#071510] px-5 py-20 sm:px-8">
                {!heroImgFailed && (
                  <img
                    src={HERO_TREE_IMAGE}
                    alt="Magnificent decorated Christmas tree with warm golden fairy lights and burgundy velvet ribbons"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                )}
                {/* Measured contrast scrim for crisp readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#071510]/65 via-[#071510]/55 to-[#0B1E17]"
                />

                {/* Subtle twinkling fairy light overlay highlights */}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {[
                    { left: '48%', top: '26%', delay: '0.2s' },
                    { left: '53%', top: '38%', delay: '1.1s' },
                    { left: '44%', top: '44%', delay: '0.7s' },
                    { left: '57%', top: '52%', delay: '1.9s' },
                    { left: '49%', top: '61%', delay: '0.4s' },
                    { left: '21%', top: '30%', delay: '1.5s' },
                    { left: '78%', top: '34%', delay: '2.2s' },
                  ].map((dot, idx) => (
                    <span
                      key={idx}
                      style={{ left: dot.left, top: dot.top, animationDelay: dot.delay }}
                      className="animate-twinkle absolute h-2 w-2 rounded-full bg-[#FFF2C9] shadow-[0_0_16px_rgba(255,242,201,0.95)]"
                    />
                  ))}
                </div>

                <div className="relative z-10 mx-auto max-w-3xl text-center">
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="font-display text-sm tracking-[0.26em] uppercase text-[#E7CE93]"
                  >
                    Honoring {config.grandfatherFullName}
                  </motion.p>
                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.12 }}
                    className="mt-4 font-display text-4xl font-semibold tracking-wide text-[#FCF8F0] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-6xl lg:text-7xl [text-wrap:balance]"
                  >
                    {config.heroTitle}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                    className="mx-auto mt-5 max-w-xl font-serif text-lg italic leading-relaxed text-[#F4E5BE] drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)] sm:text-xl"
                  >
                    {config.heroSubtitle}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-4"
                  >
                    <a
                      href="#letter"
                      className="gold-foil-bg inline-flex min-h-[48px] items-center gap-2 rounded-full px-8 py-3 font-display text-lg font-bold tracking-wide text-[#2A170B] shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform hover:scale-[1.03] whitespace-nowrap"
                    >
                      <span>Read Our Letter</span>
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#surprises"
                      className="inline-flex min-h-[48px] items-center rounded-full border border-[#E7CE93]/65 bg-[#0B1E17]/55 px-7 py-3 text-sm font-medium text-[#FCF8F0] backdrop-blur-sm transition-colors hover:bg-[#183B2E]/80 whitespace-nowrap"
                    >
                      Open Presents
                    </a>
                  </motion.div>
                </div>

                {/* Little Elves merrily decorating the Hero Christmas tree + hovering Angel */}
                <div className="pointer-events-none absolute right-6 top-10 z-10 hidden lg:block">
                  <AngelCharacter size={110} />
                </div>
                <div className="pointer-events-none absolute bottom-4 left-4 z-10 hidden sm:block lg:left-10">
                  <ElfCharacter size={92} variant="teal" />
                </div>
                <div className="pointer-events-none absolute bottom-4 right-4 z-10 hidden sm:block lg:right-10">
                  <ElfCharacter size={92} variant="burgundy" />
                </div>
              </section>

              {/* Quiet Utility Ribbon below hero */}
              <div className="border-y border-[#D8B76E]/20 bg-[#0A1C15] px-5 py-3.5">
                <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#E7DAC3]/85 sm:text-sm">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 transition-colors hover:text-[#F4E5BE] whitespace-nowrap"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#D8B76E]" aria-hidden="true" />
                    <span>Share Link</span>
                  </button>
                  <span aria-hidden="true" className="text-[#D8B76E]/40">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={handleReplayEnvelope}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 transition-colors hover:text-[#F4E5BE] whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#D8B76E]" aria-hidden="true" />
                    <span>Replay Envelope</span>
                  </button>
                </div>
              </div>

              {/* MAIN HEARTFELT LETTER SECTION */}
              <section
                id="letter"
                className="velvet-surface relative px-5 py-24 sm:px-8 sm:py-32"
              >
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="parchment-surface relative mx-auto max-w-3xl rounded-md px-6 py-12 text-[#211613] shadow-[0_28px_75px_rgba(0,0,0,0.48)] ring-1 ring-[#C29E50]/70 sm:px-14 sm:py-16"
                >
                  {/* Ornate double-hairline inner frame */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-sm border border-[#C29E50]/40 sm:inset-4"
                  />
                  <HollyCorner className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-6" />
                  <HollyCorner className="pointer-events-none absolute right-4 top-4 rotate-90 sm:right-6 sm:top-6" />
                  <HollyCorner className="pointer-events-none absolute bottom-4 left-4 -rotate-90 sm:bottom-6 sm:left-6" />
                  <HollyCorner className="pointer-events-none absolute bottom-4 right-4 rotate-180 sm:bottom-6 sm:right-6" />

                  <div className="relative z-10">
                    <p className="text-center font-display text-xs tracking-[0.26em] uppercase text-[#7F1D2E]">
                      For {config.grandfatherFullName} · Christmas Eve
                    </p>
                    <GoldDivider className="my-5" />

                    <p className="font-script text-4xl text-[#661523] sm:text-5xl">
                      {config.letterSalutation}
                    </p>

                    <div className="mt-6 space-y-5 font-serif text-[1.06rem] leading-[1.85] text-[#281B17] sm:text-[1.12rem]">
                      {config.letterParagraphs.map((para, idx) => (
                        <p
                          key={idx}
                          className={
                            idx === 0
                              ? 'first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-[#661523]'
                              : idx === config.letterParagraphs.length - 1
                                ? 'pt-2 font-display text-2xl font-bold text-[#661523] sm:text-3xl'
                                : idx === 1
                                  ? 'font-medium italic text-[#4A0E18]'
                                  : ''
                          }
                        >
                          {para}
                        </p>
                      ))}
                    </div>

                    <div className="mt-10 flex flex-col gap-6 border-t border-[#D9C6A5] pt-7 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="font-serif text-base italic text-[#402E28]">
                          {config.letterClosing}
                        </p>
                        <p className="mt-3 font-script text-4xl text-[#661523] sm:text-5xl">
                          {config.signatureLine}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-end justify-center gap-1 sm:justify-end">
                        <GrandchildCharacter variant="boy-wave" size={68} />
                        <GrandpaCharacter pose="sit" size={88} hearts />
                        <RudolphCharacter size={72} carryingGift={false} />
                      </div>
                    </div>
                  </div>
                </motion.article>

                {/* Cute grandchildren peeking beside the family letter on wide screens */}
                <div className="pointer-events-none mx-auto mt-6 flex max-w-3xl items-end justify-center gap-3 sm:gap-8">
                  <GrandchildCharacter variant="boy-gift" size={76} />
                  <GrandchildCharacter variant="girl-candy" size={74} />
                  <GrandchildCharacter variant="girl-kiss" size={74} />
                </div>
              </section>

              {/* INTERACTIVE 5-SCENE 2D CHRISTMAS STORY */}
              <ChristmasStorybook onPlayChime={handlePlayChime} />

              {/* A LITTLE LOVE FROM EACH OF US */}
              <GrandchildrenSection
                grandfatherName={config.grandfatherName}
                grandchildren={config.grandchildren}
                onPlayChime={handlePlayChime}
              />

              {/* MEMORIES WE TREASURE GALLERY */}
              <MemoriesGallery memories={config.memories} />

              {/* SPECIAL PRAYER & BLESSING */}
              <PrayerSection
                heading={config.prayerHeading}
                paragraphs={config.prayerParagraphs}
              />

              {/* INTERACTIVE CHRISTMAS SURPRISES */}
              <SurprisesSection
                grandfatherName={config.grandfatherName}
                hiddenWishTitle={config.hiddenWishTitle}
                hiddenWishMessage={config.hiddenWishMessage}
                gifts={config.gifts}
                hugCount={hugCount}
                onSendHug={handleSendHug}
                onPlayChime={handlePlayChime}
              />

              {/* UNFORGETTABLE FINALE WITH GOLDEN FIREWORKS */}
              <FinaleFireworks
                grandfatherName={config.grandfatherName}
                grandfatherFullName={config.grandfatherFullName}
                headline={config.finaleHeadline}
                subline={config.finaleSubline}
                signatureLine={config.signatureLine}
                onShare={handleShare}
                onReplayEnvelope={handleReplayEnvelope}
                onPlayChime={handlePlayChime}
              />
            </main>
          </motion.div>
        )}

        {/* Gentle Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#132E25] px-5 py-2.5 text-sm font-medium text-[#F4E5BE] shadow-2xl ring-1 ring-[#D8B76E]/55 whitespace-nowrap"
            >
              <Check className="h-4 w-4 text-[#E7CE93]" aria-hidden="true" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

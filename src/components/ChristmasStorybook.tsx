import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Pause, Play, Sparkles, Star } from 'lucide-react';
import {
  AngelCharacter,
  ElfCharacter,
  GrandchildCharacter,
  GrandpaCharacter,
  RudolphCharacter,
  SantaCharacter,
  SnowmanCharacter,
} from './characters/ChristmasCharacters';
import { GlowingChristmasTree, GoldDivider } from './ChristmasIllustrations';

interface StoryScene {
  id: number;
  chapter: string;
  title: string;
  caption: string;
  bgClass: string;
}

const SCENES: StoryScene[] = [
  {
    id: 1,
    chapter: 'Scene 1',
    title: 'A Magical Christmas Village',
    caption: 'Snow softly blankets the glowing village as all our Christmas friends gather to wave hello!',
    bgClass: 'from-[#0E2B3D] via-[#17465B] to-[#0E241C]',
  },
  {
    id: 2,
    chapter: 'Scene 2',
    title: "Santa's Special Delivery",
    caption: "Ho, ho, ho! Santa arrives carrying a giant Christmas present tagged especially for Grandpa!",
    bgClass: 'from-[#162742] via-[#1E3B4D] to-[#112A21]',
  },
  {
    id: 3,
    chapter: 'Scene 3',
    title: 'Little Hearts On Their Way',
    caption: 'The grandchildren hurry joyfully toward Grandpa with gifts, candy canes, and big smiles!',
    bgClass: 'from-[#3B1822] via-[#5A212D] to-[#1A2D26]',
  },
  {
    id: 4,
    chapter: 'Scene 4',
    title: 'The Biggest Group Hug',
    caption: 'Grandpa opens his arms wide for the warmest group hug as hearts and stars fill the sky!',
    bgClass: 'from-[#4A1220] via-[#691D2C] to-[#192822]',
  },
  {
    id: 5,
    chapter: 'Scene 5',
    title: 'Merry Christmas, Dearest Grandpa!',
    caption: 'Everyone gathers around the sparkling Christmas tree to celebrate the greatest gift — you!',
    bgClass: 'from-[#0C261F] via-[#174233] to-[#091C16]',
  },
];

function VillageBackdrop() {
  return (
    <svg
      viewBox="0 0 900 380"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {/* Twinkling stars */}
      {[
        [110, 48],
        [230, 32],
        [360, 62],
        [490, 28],
        [620, 56],
        [770, 40],
        [830, 92],
        [64, 118],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={idx % 2 === 0 ? 3.2 : 2.2}
          fill="#FFF2C6"
          className="animate-twinkle"
          style={{ animationDelay: `${idx * 0.45}s` }}
        />
      ))}

      {/* Crescent Moon */}
      <circle cx="790" cy="68" r="24" fill="#F8E7B4" opacity="0.9" />
      <circle cx="780" cy="62" r="20" fill="#13384C" opacity="0.9" />

      {/* Distant snow hills */}
      <path d="M0 245 Q220 175 460 238 Q690 168 900 232 V380 H0 Z" fill="#C7DCE6" opacity="0.22" />

      {/* Cozy storybook cottages */}
      <g transform="translate(86, 198)" opacity="0.85">
        <rect width="74" height="52" rx="3" fill="#4A2D28" />
        <polygon points="-8,4 37,-28 82,4" fill="#F4F8FA" />
        <rect x="14" y="16" width="16" height="16" rx="2" fill="#F8D26E" />
        <rect x="44" y="16" width="16" height="16" rx="2" fill="#F8D26E" />
        <rect x="30" y="28" width="14" height="24" rx="2" fill="#7F1D2E" />
      </g>
      <g transform="translate(722, 192)" opacity="0.85">
        <rect width="84" height="58" rx="3" fill="#3B2926" />
        <polygon points="-8,4 42,-32 92,4" fill="#F4F8FA" />
        <rect x="16" y="18" width="18" height="18" rx="2" fill="#F8D26E" />
        <rect x="52" y="18" width="18" height="18" rx="2" fill="#F8D26E" />
        <rect x="35" y="34" width="15" height="24" rx="2" fill="#186042" />
      </g>

      {/* Pine silhouettes */}
      <path d="M210 250 L236 184 L262 250 Z" fill="#154735" />
      <path d="M640 248 L670 176 L700 248 Z" fill="#154735" />

      {/* Foreground snowy ground */}
      <path d="M0 296 Q240 264 450 288 Q680 262 900 292 V380 H0 Z" fill="#E8F3F7" />
      <path d="M0 318 Q300 290 580 316 Q760 298 900 314 V380 H0 Z" fill="#F8FCFD" />
    </svg>
  );
}

const CONFETTI_DOTS = [
  { left: '10%', color: '#F4D582', delay: 0 },
  { left: '22%', color: '#E1495E', delay: 0.2 },
  { left: '34%', color: '#5CB83C', delay: 0.4 },
  { left: '48%', color: '#F4D582', delay: 0.1 },
  { left: '62%', color: '#5FAAD4', delay: 0.35 },
  { left: '74%', color: '#E1495E', delay: 0.15 },
  { left: '86%', color: '#F4D582', delay: 0.45 },
];

export function ChristmasStorybook({ onPlayChime }: { onPlayChime: () => void }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeScene = SCENES[sceneIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => {
        const next = (prev + 1) % SCENES.length;
        return next;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const goTo = (index: number) => {
    setSceneIdx((index + SCENES.length) % SCENES.length);
    onPlayChime();
  };

  const togglePlay = () => {
    setIsPlaying((prev) => {
      if (!prev) onPlayChime();
      return !prev;
    });
  };

  return (
    <section
      id="story"
      className="relative overflow-hidden border-t border-[#D8B76E]/25 bg-[#091A14] px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-display text-sm tracking-[0.26em] uppercase text-[#D8B76E]">
            Interactive 2D Story
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#FCF8F0] sm:text-5xl [text-wrap:balance]">
            Our Christmas Story For Grandpa
          </h2>
          <GoldDivider className="my-6" />
          <p className="font-serif text-base leading-relaxed text-[#E7DAC3]/85">
            Watch the little Christmas cartoon unfold scene by scene, or tap through at your own
            pace.
          </p>
        </motion.div>

        {/* Storybook Movie Frame */}
        <div className="mt-12 overflow-hidden rounded-2xl bg-[#07140F] p-3 shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-2 ring-[#D8B76E]/55 sm:p-5">
          {/* Animated Stage */}
          <div
            className={`relative min-h-[370px] w-full overflow-hidden rounded-xl bg-gradient-to-b sm:min-h-[430px] ${activeScene.bgClass}`}
          >
            <VillageBackdrop />

            {/* Soft Falling Snow Inside Stage */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 14 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    left: `${(i * 7.5 + 3) % 96}%`,
                    top: '-10px',
                    width: i % 3 === 0 ? '6px' : '4px',
                    height: i % 3 === 0 ? '6px' : '4px',
                    animation: `snowfall-slow ${10 + (i % 5) * 2}s linear ${-i * 1.4}s infinite`,
                  }}
                  className="absolute rounded-full bg-[#FCF8F0]/80"
                />
              ))}
            </div>

            {/* Scene Choreography */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScene.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex min-h-[370px] flex-col items-center justify-end px-4 pb-6 pt-10 sm:min-h-[430px] sm:pb-8"
              >
                {/* SCENE 1: Magical Christmas Village */}
                {sceneIdx === 0 && (
                  <div className="flex w-full flex-col items-center">
                    <div className="mb-1 flex items-center justify-center">
                      <AngelCharacter size={84} />
                    </div>
                    <div className="flex flex-wrap items-end justify-center gap-1 sm:gap-3">
                      <motion.div
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.7 }}
                      >
                        <RudolphCharacter size={96} className="h-auto sm:w-[116px]" />
                      </motion.div>
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.12 }}
                      >
                        <ElfCharacter size={82} variant="teal" />
                      </motion.div>
                      <motion.div
                        initial={{ scale: 0.85, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                      >
                        <SantaCharacter size={122} />
                      </motion.div>
                      <motion.div
                        initial={{ x: 30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.28 }}
                      >
                        <SnowmanCharacter size={98} />
                      </motion.div>
                    </div>
                  </div>
                )}

                {/* SCENE 2: Santa Arrives Carrying Giant Gift for Grandpa */}
                {sceneIdx === 1 && (
                  <div className="flex w-full flex-col items-center">
                    <motion.div
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 rounded-full bg-[#FCF8F0]/95 px-5 py-1.5 font-display text-sm font-bold tracking-wide text-[#661523] shadow-lg ring-1 ring-[#D8B76E]"
                    >
                      A Special Delivery For Pastor Oluseyi Osho!
                    </motion.div>
                    <div className="flex items-end justify-center gap-2 sm:gap-6">
                      <motion.div
                        initial={{ x: -120, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <RudolphCharacter size={122} carryingGift />
                      </motion.div>
                      <motion.div
                        initial={{ x: -90, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <SantaCharacter size={156} holdingGiantGift />
                      </motion.div>
                    </div>
                  </div>
                )}

                {/* SCENE 3: Grandchildren Run Towards Grandpa Carrying Gifts */}
                {sceneIdx === 2 && (
                  <div className="relative flex w-full flex-col items-center">
                    {/* Colourful confetti */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-around">
                      {CONFETTI_DOTS.map((c, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ y: -20, opacity: 0 }}
                          animate={{ y: 120, opacity: [0, 1, 0], rotate: 240 }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            delay: c.delay,
                            ease: 'easeInOut',
                          }}
                          style={{ backgroundColor: c.color }}
                          className="h-3 w-2 rounded-sm"
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap items-end justify-center gap-1 sm:gap-2">
                      <motion.div
                        initial={{ x: -90, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <GrandchildCharacter variant="boy-gift" size={92} />
                      </motion.div>
                      <motion.div
                        initial={{ x: -60, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <GrandchildCharacter variant="girl-candy" size={90} />
                      </motion.div>
                      <motion.div
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <GrandchildCharacter variant="girl-kiss" size={88} />
                      </motion.div>
                      <motion.div
                        initial={{ x: 70, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <GrandpaCharacter pose="hug" size={118} hearts />
                      </motion.div>
                    </div>
                  </div>
                )}

                {/* SCENE 4: Grandpa Receives a Big Group Hug */}
                {sceneIdx === 3 && (
                  <div className="relative flex w-full flex-col items-center">
                    {/* Floating hearts & stars shower */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                      {[
                        { left: '18%', delay: 0 },
                        { left: '34%', delay: 0.35 },
                        { left: '50%', delay: 0.15 },
                        { left: '66%', delay: 0.45 },
                        { left: '82%', delay: 0.25 },
                      ].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ y: 220, opacity: 0, scale: 0.6 }}
                          animate={{ y: 12, opacity: [0, 1, 1, 0], scale: 1.15 }}
                          transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            delay: h.delay,
                            ease: 'easeOut',
                          }}
                          style={{ left: h.left }}
                          className="absolute"
                        >
                          {i % 2 === 0 ? (
                            <Heart className="h-7 w-7 fill-[#E1495E] text-[#F4E5BE]" />
                          ) : (
                            <Star className="h-7 w-7 fill-[#F4D582] text-[#FCF8F0]" />
                          )}
                        </motion.div>
                      ))}
                    </div>

                    <div className="relative flex items-end justify-center">
                      <motion.div
                        initial={{ x: -55 }}
                        animate={{ x: 24 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="z-20 -mr-10"
                      >
                        <GrandchildCharacter variant="boy-gift" size={88} />
                      </motion.div>
                      <motion.div
                        initial={{ scale: 0.94 }}
                        animate={{ scale: [0.94, 1.04, 1] }}
                        transition={{ duration: 0.9 }}
                        className="z-10"
                      >
                        <GrandpaCharacter pose="hug" size={142} hearts />
                      </motion.div>
                      <motion.div
                        initial={{ x: 55 }}
                        animate={{ x: -24 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="z-20 -ml-10"
                      >
                        <GrandchildCharacter variant="girl-candy" size={88} />
                      </motion.div>
                    </div>
                  </div>
                )}

                {/* SCENE 5: Everyone Gathers Around the Tree */}
                {sceneIdx === 4 && (
                  <div className="relative flex w-full flex-col items-center">
                    <motion.div
                      initial={{ y: -16, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.65 }}
                      className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#FCF8F0] px-5 py-2 font-display text-base font-bold tracking-wide text-[#661523] shadow-xl ring-2 ring-[#D8B76E] sm:text-xl"
                    >
                      <Sparkles className="h-4 w-4 text-[#C29E50]" aria-hidden="true" />
                      <span>MERRY CHRISTMAS, PASTOR OLUSEYI OSHO!</span>
                    </motion.div>

                    <div className="flex flex-wrap items-end justify-center gap-1">
                      <ElfCharacter size={64} variant="teal" />
                      <RudolphCharacter size={74} carryingGift={false} />
                      <GrandchildCharacter variant="boy-gift" size={72} />
                      <GlowingChristmasTree className="-mx-2 h-36 w-32 shrink-0 sm:h-44 sm:w-40" />
                      <GrandpaCharacter pose="wave" size={96} hearts />
                      <GrandchildCharacter variant="girl-candy" size={72} />
                      <SantaCharacter size={92} />
                      <SnowmanCharacter size={70} />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Caption & Playback Controls */}
          <div className="mt-4 flex flex-col items-center justify-between gap-4 rounded-xl bg-[#0F261E] px-5 py-4 text-center sm:flex-row sm:text-left">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E7CE93]">
                {activeScene.chapter} of {SCENES.length} · {activeScene.title}
              </p>
              <p className="mt-1 font-serif text-sm italic text-[#F7F0E2]/90 sm:text-base">
                {activeScene.caption}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(sceneIdx - 1)}
                aria-label="Previous scene"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D8B76E]/50 text-[#F4E5BE] hover:bg-[#D8B76E]/15"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                className="gold-foil-bg inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-[#2A170B] shadow hover:brightness-105 whitespace-nowrap"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause Story</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play Story</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => goTo(sceneIdx + 1)}
                aria-label="Next scene"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D8B76E]/50 text-[#F4E5BE] hover:bg-[#D8B76E]/15"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Chapter Dots */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Jump to ${s.chapter}: ${s.title}`}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  idx === sceneIdx ? 'w-8 bg-[#D8B76E]' : 'w-2.5 bg-[#D8B76E]/35 hover:bg-[#D8B76E]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

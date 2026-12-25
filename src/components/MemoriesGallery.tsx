import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';
import type { MemoryPhoto } from '../config/familyConfig';
import { GoldDivider } from './ChristmasIllustrations';
import { SnowmanCharacter } from './characters/ChristmasCharacters';

interface MemoriesGalleryProps {
  memories: MemoryPhoto[];
}

export function MemoriesGallery({ memories }: MemoriesGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [slideshowPlaying, setSlideshowPlaying] = useState(false);
  const [slideshowIndex, setSlideshowIndex] = useState(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const safeSlideshowIndex = memories.length > 0 ? slideshowIndex % memories.length : 0;

  // Slideshow auto-advance
  useEffect(() => {
    if (!slideshowPlaying || memories.length < 2) return;
    const id = window.setInterval(() => {
      setSlideshowIndex((prev) => (prev + 1) % memories.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [slideshowPlaying, memories.length]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, memories.length]);

  const activeLightboxMemory =
    selectedIndex !== null && memories[selectedIndex] ? memories[selectedIndex] : null;

  return (
    <section
      id="memories"
      className="velvet-surface relative border-t border-[#D8B76E]/20 px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading decorated by playful snowmen */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex max-w-4xl items-end justify-center gap-4 text-center sm:gap-8"
        >
          <SnowmanCharacter size={92} className="hidden shrink-0 sm:block" />
          <div className="max-w-xl">
            <p className="font-display text-sm tracking-[0.26em] uppercase text-[#D8B76E]">
              Family Album
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-wide text-[#FCF8F0] sm:text-5xl [text-wrap:balance]">
              Memories We Treasure
            </h2>
            <GoldDivider className="my-6" />
            <p className="font-serif text-base leading-relaxed text-[#E7DAC3]/85">
              Warm scenes of the season — tap any frame to enlarge, or relax and enjoy the Christmas
              slideshow.
            </p>
          </div>
          <SnowmanCharacter size={92} className="hidden shrink-0 -scale-x-100 sm:block" />
        </motion.div>

        {/* Slideshow Toggle */}
        {memories.length > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setSlideshowPlaying((prev) => !prev)}
              className="gold-foil-bg inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-7 py-2.5 text-sm font-semibold text-[#2A170B] shadow-md transition-transform hover:scale-[1.02] whitespace-nowrap shrink-0"
            >
              {slideshowPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause Slideshow</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Play Christmas Slideshow</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Featured Christmas Slideshow View */}
        <AnimatePresence>
          {slideshowPlaying && memories.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
              className="mt-10 overflow-hidden rounded-xl bg-[#071510] p-3 ring-1 ring-[#D8B76E]/50 sm:p-5"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0B1E17]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={memories[safeSlideshowIndex].id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9 }}
                    className="absolute inset-0"
                  >
                    {!failedIds[memories[safeSlideshowIndex].id] ? (
                      <img
                        src={memories[safeSlideshowIndex].imageUrl}
                        alt={memories[safeSlideshowIndex].title}
                        referrerPolicy="no-referrer"
                        className="animate-ken-burns h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#183B2E] text-[#F4E5BE]">
                        <span className="font-display text-2xl">
                          {memories[safeSlideshowIndex].title}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                      <p className="text-xs tracking-[0.22em] uppercase text-[#E7CE93]">
                        {memories[safeSlideshowIndex].year} · {safeSlideshowIndex + 1} of{' '}
                        {memories.length}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#FCF8F0] sm:text-3xl">
                        {memories[safeSlideshowIndex].title}
                      </h3>
                      <p className="mt-1 max-w-xl font-serif text-sm italic text-[#F7F0E2]/85 sm:text-base">
                        {memories[safeSlideshowIndex].caption}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setSlideshowIndex((prev) => (prev - 1 + memories.length) % memories.length)
                  }
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full px-4 text-sm text-[#F4E5BE] hover:bg-[#D8B76E]/15"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <div className="flex items-center gap-2">
                  {memories.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSlideshowIndex(idx)}
                      aria-label={`View moment ${idx + 1}: ${m.title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === safeSlideshowIndex ? 'w-6 bg-[#D8B76E]' : 'w-2 bg-[#D8B76E]/35'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setSlideshowIndex((prev) => (prev + 1) % memories.length)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full px-4 text-sm text-[#F4E5BE] hover:bg-[#D8B76E]/15"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Balanced Framed Photo Grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 ${
            memories.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          }`}
        >
          {memories.map((memory, idx) => (
            <motion.figure
              key={memory.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: Math.min(idx * 0.08, 0.24) }}
              className="parchment-surface flex flex-col rounded-md p-3.5 text-[#211613] shadow-[0_18px_45px_rgba(0,0,0,0.4)] ring-1 ring-[#C29E50]/55"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Enlarge photograph: ${memory.title}`}
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-sm bg-[#183B2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#661523]"
              >
                {!failedIds[memory.id] ? (
                  <img
                    src={memory.imageUrl}
                    alt={memory.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedIds((prev) => ({ ...prev, [memory.id]: true }))}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center text-[#F4E5BE]">
                    <span className="font-display text-lg">{memory.title}</span>
                  </div>
                )}
                <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1E17]/75 text-[#F4E5BE] opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="px-1 pb-1 pt-4">
                <p className="text-xs tracking-wide text-[#6B574C]">{memory.year}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#4A0E18]">
                  {memory.title}
                </h3>
                <p className="mt-1.5 font-serif text-sm italic leading-relaxed text-[#402E28]">
                  {memory.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxMemory && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040D09]/92 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxMemory.title}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photograph viewer"
              className="absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#183B2E] text-[#F4E5BE] ring-1 ring-[#D8B76E]/50 hover:bg-[#22503F]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-lg bg-[#0E241C] p-3 ring-1 ring-[#D8B76E]/55 sm:p-5"
            >
              <div className="relative max-h-[68vh] overflow-hidden rounded bg-black">
                <img
                  src={activeLightboxMemory.imageUrl}
                  alt={activeLightboxMemory.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#D8B76E]">
                    {activeLightboxMemory.year} · Photo {selectedIndex + 1} of {memories.length}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#FCF8F0]">
                    {activeLightboxMemory.title}
                  </h3>
                  <p className="mt-1 font-serif text-sm italic text-[#E7DAC3]/85">
                    {activeLightboxMemory.caption}
                  </p>
                </div>
                {memories.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex - 1 + memories.length) % memories.length)
                      }
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D8B76E]/50 text-[#F4E5BE] hover:bg-[#D8B76E]/15"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % memories.length)}
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D8B76E]/50 text-[#F4E5BE] hover:bg-[#D8B76E]/15"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

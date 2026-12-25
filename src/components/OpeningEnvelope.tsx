import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Volume2 } from 'lucide-react';
import { ENVELOPE_BACKDROP_IMAGE } from '../config/familyConfig';
import { SantaCharacter } from './characters/ChristmasCharacters';

interface OpeningEnvelopeProps {
  title: string;
  subtitle: string;
  onOpen: () => void;
}

interface SparkParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  delay: number;
  duration: number;
}

export function OpeningEnvelope({ title, subtitle, onOpen }: OpeningEnvelopeProps) {
  const [phase, setPhase] = useState<'sealed' | 'opening' | 'fading'>('sealed');
  const [sparks, setSparks] = useState<SparkParticle[]>([]);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const triggeredRef = useRef(false);

  const handleOpen = () => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;

    const palette = ['#F5E6BE', '#E7CE93', '#D8B76E', '#C9A455', '#FCF8F0', '#B52B42'];
    const burst: SparkParticle[] = Array.from({ length: 48 }, (_, i) => {
      const angle = (i / 48) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const dist = 110 + Math.random() * 290;
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 40,
        size: 3 + Math.random() * 5.5,
        color: palette[i % palette.length],
        delay: Math.random() * 0.14,
        duration: 0.9 + Math.random() * 0.65,
      };
    });
    setSparks(burst);
    setPhase('opening');

    // Give the envelope flap & golden sparkle burst time to delight Grandpa
    window.setTimeout(() => setPhase('fading'), 1050);
    window.setTimeout(() => onOpen(), 1650);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === 'fading' ? 0 : 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#071510] px-5 py-10"
    >
      {/* Atmospheric photograph backdrop */}
      {!backdropFailed && (
        <img
          src={ENVELOPE_BACKDROP_IMAGE}
          alt="Warm cozy Christmas living room with glowing fireplace, decorated tree, and falling snow"
          referrerPolicy="no-referrer"
          onError={() => setBackdropFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#071510]/68 via-[#0B1E17]/48 to-[#071510]/82"
      />

      {/* Ambient golden sparkle points */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '14%', top: '18%', delay: '0s' },
          { left: '84%', top: '22%', delay: '1.1s' },
          { left: '24%', top: '76%', delay: '0.6s' },
          { left: '78%', top: '74%', delay: '1.8s' },
          { left: '50%', top: '12%', delay: '2.2s' },
          { left: '8%', top: '52%', delay: '1.5s' },
          { left: '92%', top: '48%', delay: '0.9s' },
        ].map((dot, idx) => (
          <span
            key={idx}
            style={{ left: dot.left, top: dot.top, animationDelay: dot.delay }}
            className="animate-twinkle absolute h-1.5 w-1.5 rounded-full bg-[#F4E5BE] shadow-[0_0_12px_rgba(244,229,190,0.9)]"
          />
        ))}
      </div>

      {/* Main content container */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Cheerful Santa welcoming Grandpa */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="-mb-3 flex flex-col items-center"
        >
          <p className="mb-1.5 font-display text-xs tracking-[0.26em] uppercase text-[#E7CE93]/95 sm:mb-2 sm:text-sm">
            Christmas Keepsake · With Love
          </p>
          <SantaCharacter
            size={92}
            className="h-auto drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)] sm:w-[122px]"
          />
        </motion.div>

        {/* Interactive 3D Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{
            opacity: 1,
            scale: phase === 'opening' || phase === 'fading' ? 1.04 : 1,
            y: phase === 'opening' ? -8 : 0,
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[440px]"
          style={{ perspective: '1200px' }}
        >
          {/* Particle burst anchored at wax seal */}
          {sparks.length > 0 && (
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-40">
              {sparks.map((s) => (
                <motion.span
                  key={s.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{ x: s.x, y: s.y, opacity: 0, scale: 1.15 }}
                  transition={{
                    duration: s.duration,
                    delay: s.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    backgroundColor: s.color,
                    boxShadow: `0 0 10px ${s.color}`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                />
              ))}
            </div>
          )}

          {/* Envelope Outer Shell */}
          <div className="relative aspect-[4/2.75] w-full rounded-md bg-gradient-to-br from-[#5A111E] via-[#6B1626] to-[#460C16] shadow-[0_30px_70px_rgba(0,0,0,0.65)] ring-1 ring-[#D8B76E]/45">
            {/* Inner emerging parchment letter preview */}
            <motion.div
              animate={
                phase === 'opening' || phase === 'fading'
                  ? { y: '-42%', opacity: 1, scale: 0.96 }
                  : { y: '0%', opacity: 0.92, scale: 0.92 }
              }
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="parchment-surface absolute inset-x-4 bottom-3 top-4 z-10 flex flex-col items-center justify-center rounded-sm border border-[#C29E50]/60 px-6 text-center shadow-inner"
            >
              <span className="font-script text-3xl text-[#661523]">Merry Christmas</span>
              <span className="mt-1 font-display text-xs tracking-[0.2em] uppercase text-[#6B574C]">
                Pastor Oluseyi Osho
              </span>
            </motion.div>

            {/* Bottom & side envelope triangular flaps (SVG for crisp gold hairlines) */}
            <svg
              viewBox="0 0 440 302"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-md"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Left fold */}
              <polygon points="0,0 225,158 0,302" fill="#5D1220" stroke="#D8B76E" strokeWidth="0.7" strokeOpacity="0.35" />
              {/* Right fold */}
              <polygon points="440,0 215,158 440,302" fill="#540F1C" stroke="#D8B76E" strokeWidth="0.7" strokeOpacity="0.35" />
              {/* Bottom fold */}
              <polygon points="0,302 220,142 440,302" fill="#691625" stroke="#D8B76E" strokeWidth="1" strokeOpacity="0.55" />
            </svg>

            {/* Top envelope flap that flips open in 3D */}
            <motion.div
              animate={
                phase === 'opening' || phase === 'fading'
                  ? { rotateX: 175 }
                  : { rotateX: 0 }
              }
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%] w-full"
            >
              <svg
                viewBox="0 0 440 168"
                className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <polygon
                  points="0,0 440,0 220,164"
                  fill="#781B2B"
                  stroke="#E7CE93"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                />
                <polygon
                  points="22,8 418,8 220,150"
                  fill="none"
                  stroke="#D8B76E"
                  strokeWidth="0.7"
                  strokeOpacity="0.35"
                />
              </svg>
            </motion.div>

            {/* Embossed golden wax seal */}
            <motion.button
              type="button"
              onClick={handleOpen}
              aria-label="Break golden seal and open Christmas surprise"
              animate={
                phase === 'opening' || phase === 'fading'
                  ? { scale: 1.35, opacity: 0, y: -18 }
                  : { scale: [1, 1.04, 1], opacity: 1, y: 0 }
              }
              transition={
                phase === 'sealed'
                  ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
              }
              className="gold-foil-bg absolute left-1/2 top-[53%] z-40 flex h-[74px] w-[74px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-[#F5E6BE]/80 shadow-[0_8px_28px_rgba(0,0,0,0.55),0_0_24px_rgba(231,206,147,0.45)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E5BE]"
            >
              <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#78591E]/50">
                <Heart className="h-6 w-6 fill-[#661523] text-[#661523]" strokeWidth={1.6} />
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Envelope inscription */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10 max-w-md"
        >
          <h1 className="font-display text-3xl font-semibold tracking-wide text-[#FCF8F0] sm:text-4xl [text-wrap:balance]">
            {title}
          </h1>
          <p className="mt-3 font-serif text-base italic leading-relaxed text-[#E7CE93]/90 sm:text-lg">
            {subtitle}
          </p>
        </motion.div>

        {/* Primary CTA Button */}
        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={phase !== 'sealed'}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.35 }}
          className="gold-foil-bg mt-8 inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 py-3.5 font-display text-lg font-bold tracking-wider uppercase text-[#2B180B] shadow-[0_12px_35px_rgba(216,183,110,0.35)] transition-shadow hover:shadow-[0_16px_45px_rgba(216,183,110,0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4E5BE] disabled:opacity-80"
        >
          <span>Open Your Christmas Surprise</span>
          <Heart className="h-5 w-5 fill-[#7F1D2E] text-[#7F1D2E]" />
        </motion.button>

        {/* Gentle note about music */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.8 }}
          className="mt-5 inline-flex items-center gap-2 text-xs text-[#E7CE93]/70"
        >
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Plays gentle Christmas music once opened · You may pause anytime</span>
        </motion.p>
      </div>
    </motion.div>
  );
}

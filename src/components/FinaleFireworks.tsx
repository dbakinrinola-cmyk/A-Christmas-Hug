import { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart, Mail, Share2, Sparkles } from 'lucide-react';
import { GlowingChristmasTree, GoldDivider } from './ChristmasIllustrations';
import {
  AngelCharacter,
  ElfCharacter,
  GrandchildCharacter,
  GrandpaCharacter,
  RudolphCharacter,
  SantaCharacter,
  SnowmanCharacter,
} from './characters/ChristmasCharacters';

interface FinaleFireworksProps {
  grandfatherName: string;
  grandfatherFullName: string;
  headline: string;
  subline: string;
  signatureLine: string;
  onShare: () => void;
  onReplayEnvelope: () => void;
  onPlayChime: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  radius: number;
  color: string;
}

const FIREWORK_COLORS = ['#F7E6B7', '#E7CE93', '#D8B76E', '#FCF8F0', '#C9566B'];

export function FinaleFireworks({
  grandfatherName,
  grandfatherFullName,
  headline,
  subline,
  signatureLine,
  onShare,
  onReplayEnvelope,
  onPlayChime,
}: FinaleFireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const reducedMotionRef = useRef(false);

  const spawnBurst = useCallback((cx?: number, cy?: number) => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotionRef.current) return;
    const width = canvas.width;
    const height = canvas.height;
    const x = cx ?? width * (0.18 + Math.random() * 0.64);
    const y = cy ?? height * (0.14 + Math.random() * 0.4);
    const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
    const count = 42;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.16;
      const speed = 1.2 + Math.random() * 3.1;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.009 + Math.random() * 0.011,
        radius: 1.5 + Math.random() * 2.1,
        color,
      });
    }
  }, []);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const next: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025; // gentle golden willow gravity
        p.vx *= 0.992;
        p.alpha -= p.decay;

        if (p.alpha > 0.02) {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          next.push(p);
        }
      }
      particlesRef.current = next;
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    // Gentle periodic golden fireworks
    const burstTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        spawnBurst();
      }
    }, 2400);

    // Initial celebratory duo
    const initTimer = window.setTimeout(() => {
      spawnBurst();
      window.setTimeout(() => spawnBurst(), 420);
    }, 500);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
      window.clearInterval(burstTimer);
      window.clearTimeout(initTimer);
    };
  }, [spawnBurst]);

  const handleLaunchCelebration = () => {
    onPlayChime();
    spawnBurst();
    window.setTimeout(() => spawnBurst(), 200);
    window.setTimeout(() => spawnBurst(), 440);
  };

  return (
    <footer
      id="finale"
      className="relative overflow-hidden border-t border-[#D8B76E]/30 bg-gradient-to-b from-[#06130E] via-[#0B1E17] to-[#050E0B] px-5 pb-16 pt-28 text-center sm:px-8 sm:pt-36"
    >
      {/* Golden fireworks canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Ambient twinkling floating stars & hearts */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: '12%', top: '20%', delay: '0s' },
          { left: '86%', top: '16%', delay: '1.1s' },
          { left: '22%', top: '65%', delay: '0.7s' },
          { left: '78%', top: '62%', delay: '1.8s' },
          { left: '50%', top: '10%', delay: '2.1s' },
        ].map((s, idx) => (
          <motion.div
            key={idx}
            animate={{ y: [-6, 8, -6], opacity: [0.3, 0.85, 0.3] }}
            transition={{ duration: 4.5 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: s.left, top: s.top }}
            className="absolute"
          >
            <Heart className="h-4 w-4 fill-[#D8B76E]/45 text-[#F4E5BE]/60" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Hovering Angel above the glowing tree */}
        <div className="mb-1 flex justify-center">
          <AngelCharacter size={94} className="drop-shadow-[0_0_24px_rgba(244,229,190,0.35)]" />
        </div>

        {/* All characters celebrating together around the decorated Christmas tree */}
        <div className="mb-8 flex flex-wrap items-end justify-center gap-0.5 sm:flex-nowrap sm:gap-1">
          <ElfCharacter size={66} variant="burgundy" className="hidden md:block" />
          <RudolphCharacter size={82} carryingGift={false} />
          <GrandchildCharacter variant="boy-gift" size={76} />
          <GrandchildCharacter variant="girl-candy" size={74} className="hidden sm:block" />
          <GlowingChristmasTree className="-mx-2 h-40 w-36 shrink-0 drop-shadow-[0_0_24px_rgba(231,206,147,0.25)] sm:h-48 sm:w-44" />
          <GrandpaCharacter pose="hug" size={108} hearts />
          <GrandchildCharacter variant="girl-kiss" size={74} className="hidden sm:block" />
          <SantaCharacter size={98} />
          <ElfCharacter size={66} variant="teal" className="hidden md:block" />
          <SnowmanCharacter size={76} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
        >
          <h2 className="font-display text-4xl font-semibold tracking-wide text-[#FCF8F0] sm:text-5xl lg:text-6xl [text-wrap:balance]">
            {headline}{' '}
            <Heart
              className="mb-1 inline-block h-8 w-8 fill-[#A8243A] text-[#F4E5BE] sm:h-10 sm:w-10"
              aria-hidden="true"
            />
          </h2>

          <p className="mt-4 font-display text-2xl font-semibold tracking-[0.14em] uppercase text-[#E7CE93] sm:text-3xl">
            {grandfatherFullName}
          </p>

          <p className="mx-auto mt-5 max-w-xl font-serif text-lg italic leading-relaxed text-[#E7DAC3]/90 sm:text-xl">
            {subline}
          </p>

          <GoldDivider className="my-8" />

          <p className="font-display text-2xl font-semibold tracking-[0.14em] uppercase text-[#E7CE93] sm:text-3xl">
            Merry Christmas, {grandfatherName}!
          </p>
          <p className="mt-5 font-serif text-base text-[#F7F0E2]/80">With love, always,</p>
          <p className="mt-2 font-script text-4xl text-[#F4E5BE] sm:text-5xl">{signatureLine}</p>
        </motion.div>

        {/* Closing Actions */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={handleLaunchCelebration}
            className="gold-foil-bg inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-[#2A170B] shadow-lg transition-transform hover:scale-[1.03] whitespace-nowrap shrink-0"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Launch More Fireworks</span>
          </button>

          <button
            type="button"
            onClick={onShare}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#D8B76E]/55 px-6 py-2.5 text-sm font-medium text-[#F4E5BE] transition-colors hover:bg-[#D8B76E]/12 whitespace-nowrap shrink-0"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
            <span>Copy Family Link</span>
          </button>

          <button
            type="button"
            onClick={onReplayEnvelope}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#D8B76E]/35 px-6 py-2.5 text-sm font-medium text-[#E7DAC3] transition-colors hover:bg-[#D8B76E]/10 whitespace-nowrap shrink-0"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Replay Envelope</span>
          </button>
        </div>

        <p className="mt-14 text-xs tracking-wider text-[#D8B76E]/55">
          Made with love as an heirloom Christmas keepsake · Saved locally on this device
        </p>
      </div>
    </footer>
  );
}

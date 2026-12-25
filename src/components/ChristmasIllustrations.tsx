import { motion } from 'framer-motion';
import type { IllustrationKind } from '../config/familyConfig';

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#D8B76E]/70" />
      <svg width="20" height="20" viewBox="0 0 24 24" className="text-[#D8B76E] shrink-0">
        <path
          d="M12 2L14.2 9.2L21.5 12L14.2 14.8L12 22L9.8 14.8L2.5 12L9.8 9.2L12 2Z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
      <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#D8B76E]/70" />
    </div>
  );
}

export function HollyCorner({ className = '' }: { className?: string }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 2H26" stroke="#C29E50" strokeWidth="1" opacity="0.65" />
      <path d="M2 2V26" stroke="#C29E50" strokeWidth="1" opacity="0.65" />
      <path d="M7 7H19" stroke="#C29E50" strokeWidth="0.75" opacity="0.45" />
      <path d="M7 7V19" stroke="#C29E50" strokeWidth="0.75" opacity="0.45" />
      <circle cx="7" cy="7" r="2" fill="#8C1F31" opacity="0.85" />
    </svg>
  );
}

export function GrandchildIllustration({
  kind,
  size = 56,
}: {
  kind: IllustrationKind;
  size?: number;
}) {
  if (kind === 'bell') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        animate={{ rotate: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '32px 10px' }}
        aria-hidden="true"
      >
        <path d="M32 8C24 8 18 16 18 28L12 42H52L46 28C46 16 40 8 32 8Z" fill="#D8B76E" />
        <path d="M24 14C22 18 21 24 20 30L16 39H23L26 24C26 19 27 15 28 13Z" fill="#F4E5BE" opacity="0.55" />
        <ellipse cx="32" cy="43" rx="20" ry="4" fill="#A6833A" />
        <circle cx="32" cy="49" r="5" fill="#E7CE93" />
        <path d="M22 10L32 16L42 10C39 4 35 6 32 9C29 6 25 4 22 10Z" fill="#8C1F31" />
        <circle cx="32" cy="13" r="3" fill="#B52B42" />
      </motion.svg>
    );
  }

  if (kind === 'candle') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <motion.ellipse
          cx="32"
          cy="17"
          rx="14"
          ry="13"
          fill="#E7CE93"
          animate={{ opacity: [0.16, 0.34, 0.16], scale: [0.92, 1.08, 0.92] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '32px 17px' }}
        />
        <motion.path
          d="M32 8C36 14 37 18 32 23C27 18 28 14 32 8Z"
          fill="#F5C76B"
          animate={{ scaleY: [1, 1.09, 0.96, 1] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '32px 23px' }}
        />
        <rect x="24" y="25" width="16" height="25" rx="2" fill="#F7F0E2" />
        <path d="M24 27C28 29 30 33 32 30C34 27 37 29 40 27V33C36 31 33 36 30 32C28 29 25 32 24 31Z" fill="#ECE0C9" />
        <path d="M16 50H48L44 55H20L16 50Z" fill="#C29E50" />
        <circle cx="22" cy="51" r="3" fill="#8C1F31" />
        <circle cx="42" cy="51" r="3" fill="#8C1F31" />
      </svg>
    );
  }

  if (kind === 'wreath') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '32px 32px' }}
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="19" stroke="#22503F" strokeWidth="11" />
        <circle cx="32" cy="32" r="19" stroke="#316E57" strokeWidth="5" strokeDasharray="6 6" />
        <circle cx="16" cy="24" r="2.8" fill="#B52B42" />
        <circle cx="48" cy="24" r="2.8" fill="#B52B42" />
        <circle cx="20" cy="46" r="2.8" fill="#B52B42" />
        <circle cx="44" cy="46" r="2.8" fill="#B52B42" />
        <circle cx="32" cy="13" r="2.4" fill="#E7CE93" />
        <circle cx="32" cy="51" r="2.4" fill="#E7CE93" />
        <path d="M22 49L32 43L42 49L38 59L32 52L26 59L22 49Z" fill="#8C1F31" />
        <circle cx="32" cy="45" r="3.5" fill="#D8B76E" />
      </motion.svg>
    );
  }

  if (kind === 'mitten') {
    return (
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '32px 12px' }}
        aria-hidden="true"
      >
        <path
          d="M22 24C22 14 27 10 34 10C41 10 46 15 46 24V42H22V24Z"
          fill="#8C1F31"
        />
        <path
          d="M22 30L15 26C12 24 10 27 12 31L22 41V30Z"
          fill="#7F1D2E"
        />
        <rect x="20" y="42" width="28" height="10" rx="4" fill="#F7F0E2" />
        <path d="M27 25L33 25M30 22L30 28" stroke="#E7CE93" strokeWidth="2" strokeLinecap="round" />
        <circle cx="39" cy="20" r="2" fill="#E7CE93" />
      </motion.svg>
    );
  }

  if (kind === 'globe') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="29" r="20" fill="#183B2E" stroke="#D8B76E" strokeWidth="2" />
        <path d="M22 39L32 20L42 39H22Z" fill="#22503F" />
        <circle cx="32" cy="18" r="2.2" fill="#E7CE93" />
        <motion.circle
          cx="23"
          cy="24"
          r="1.6"
          fill="#FCF8F0"
          animate={{ y: [0, 8, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3.1, repeat: Infinity }}
        />
        <motion.circle
          cx="41"
          cy="21"
          r="1.4"
          fill="#FCF8F0"
          animate={{ y: [0, 11, 0], opacity: [0.3, 0.95, 0.3] }}
          transition={{ duration: 3.8, repeat: Infinity, delay: 0.6 }}
        />
        <path d="M18 47H46L43 55H21L18 47Z" fill="#661523" />
        <rect x="17" y="44" width="30" height="4" rx="2" fill="#D8B76E" />
      </svg>
    );
  }

  // Default: sparkling Christmas star
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      animate={{ scale: [0.95, 1.07, 0.95], rotate: [-3, 3, -3] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '32px 32px' }}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="22" fill="#D8B76E" opacity="0.14" />
      <path
        d="M32 6L38 24L57 24L42 35L47 54L32 42L17 54L22 35L7 24L26 24L32 6Z"
        fill="#D8B76E"
      />
      <path
        d="M32 14L35.5 26L48 26L38 33.5L41.5 46L32 38L22.5 46L26 33.5L16 26L28.5 26L32 14Z"
        fill="#F4E5BE"
        opacity="0.7"
      />
    </motion.svg>
  );
}

export function GlowingChristmasTree({ className = '' }: { className?: string }) {
  const lights = [
    { cx: 100, cy: 52, delay: '0s', r: 3.2 },
    { cx: 88, cy: 76, delay: '0.7s', r: 3 },
    { cx: 112, cy: 84, delay: '1.3s', r: 3.4 },
    { cx: 74, cy: 112, delay: '0.4s', r: 3.2 },
    { cx: 102, cy: 118, delay: '1.8s', r: 3.5 },
    { cx: 126, cy: 108, delay: '1.0s', r: 3 },
    { cx: 64, cy: 148, delay: '1.5s', r: 3.6 },
    { cx: 92, cy: 142, delay: '0.2s', r: 3 },
    { cx: 116, cy: 150, delay: '2.1s', r: 3.4 },
    { cx: 138, cy: 144, delay: '0.9s', r: 3.2 },
    { cx: 58, cy: 176, delay: '0.6s', r: 3.3 },
    { cx: 86, cy: 174, delay: '1.9s', r: 3.4 },
    { cx: 122, cy: 178, delay: '0.3s', r: 3.2 },
    { cx: 146, cy: 174, delay: '1.2s', r: 3.5 },
  ];

  return (
    <svg viewBox="0 0 200 220" className={className} fill="none" aria-hidden="true">
      {/* Star glow */}
      <circle cx="100" cy="24" r="18" fill="#E7CE93" opacity="0.24" className="animate-twinkle" />
      {/* Tree trunk */}
      <rect x="88" y="186" width="24" height="22" rx="3" fill="#4A2E1B" />
      {/* Gift silhouettes underneath */}
      <rect x="52" y="191" width="28" height="19" rx="2" fill="#7F1D2E" />
      <rect x="64" y="191" width="4" height="19" fill="#D8B76E" />
      <rect x="122" y="188" width="24" height="22" rx="2" fill="#D8B76E" />
      <rect x="132" y="188" width="4" height="22" fill="#661523" />
      {/* Foliage tiers */}
      <path d="M100 32L66 86H134L100 32Z" fill="#184735" />
      <path d="M100 62L52 132H148L100 62Z" fill="#143D2D" />
      <path d="M100 98L38 188H162L100 98Z" fill="#0F3325" />
      {/* Garland gold threads */}
      <path d="M76 74Q100 90 124 72" stroke="#D8B76E" strokeWidth="1.5" opacity="0.65" fill="none" />
      <path d="M62 118Q100 138 138 116" stroke="#D8B76E" strokeWidth="1.6" opacity="0.65" fill="none" />
      <path d="M46 164Q100 186 154 162" stroke="#D8B76E" strokeWidth="1.8" opacity="0.65" fill="none" />
      {/* Burgundy ornaments */}
      <circle cx="94" cy="96" r="4.5" fill="#992639" />
      <circle cx="118" cy="128" r="4.8" fill="#992639" />
      <circle cx="76" cy="158" r="5" fill="#992639" />
      <circle cx="132" cy="162" r="4.5" fill="#992639" />
      {/* Animated golden lights */}
      {lights.map((l, idx) => (
        <circle
          key={idx}
          cx={l.cx}
          cy={l.cy}
          r={l.r}
          fill="#F8E7B4"
          className="animate-twinkle"
          style={{ animationDelay: l.delay }}
        />
      ))}
      {/* Star topper */}
      <path
        d="M100 10L104.5 21L116 21L106.5 28L110 39L100 32L90 39L93.5 28L84 21L95.5 21L100 10Z"
        fill="#E7CE93"
      />
    </svg>
  );
}

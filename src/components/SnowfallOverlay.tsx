import { useMemo } from 'react';

interface Flake {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: boolean;
  warm: boolean;
}

export function SnowfallOverlay({ count = 34, subtle = false }: { count?: number; subtle?: boolean }) {
  const flakes = useMemo<Flake[]>(() => {
    // Deterministic pseudo-random distribution so snowflakes stay serene & balanced
    const seeded = (seed: number) => {
      const x = Math.sin(seed * 9301 + 49297) * 233280;
      return x - Math.floor(x);
    };
    return Array.from({ length: count }, (_, i) => {
      const r1 = seeded(i + 1);
      const r2 = seeded(i + 41);
      const r3 = seeded(i + 83);
      const r4 = seeded(i + 127);
      const r5 = seeded(i + 173);
      return {
        id: i,
        left: `${(r1 * 100).toFixed(2)}%`,
        size: 2.5 + r2 * 4.5,
        duration: 13 + r3 * 16,
        delay: -r4 * 24,
        opacity: subtle ? 0.16 + r5 * 0.25 : 0.25 + r5 * 0.45,
        drift: i % 2 === 0,
        warm: i % 7 === 0,
      };
    });
  }, [count, subtle]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden motion-reduce:hidden"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            backgroundColor: flake.warm ? '#F2DBA0' : '#FCF8F0',
            boxShadow: flake.warm
              ? '0 0 8px rgba(232, 198, 120, 0.7)'
              : '0 0 6px rgba(255, 250, 240, 0.45)',
            animation: `${flake.drift ? 'snowfall-drift' : 'snowfall-slow'} ${flake.duration}s linear ${flake.delay}s infinite`,
          }}
          className="absolute -top-4 rounded-full will-change-transform"
        />
      ))}
    </div>
  );
}

/**
 * Original 2D storybook vector Christmas characters designed with consistent
 * warm rounded outlines, soft shading, rosy cheeks, blinking eyes, and joyful
 * motion. Optimized as lightweight inline SVG React components so they stay
 * razor-sharp and silky smooth on Android phones and low-end devices.
 */

const OUTLINE = '#4A2C22';

export interface CharacterProps {
  className?: string;
  size?: number;
  hearts?: boolean;
}

function CharacterHearts({ x = 110, y = 24 }: { x?: number; y?: number }) {
  return (
    <g aria-hidden="true">
      <path
        className="char-heart-float"
        style={{ animationDelay: '0s' }}
        d={`M${x} ${y} c-3 -4 -8 -1 -8 3 c0 4 8 8 8 8 c0 0 8 -4 8 -8 c0 -4 -5 -7 -8 -3z`}
        fill="#E1495E"
        stroke={OUTLINE}
        strokeWidth="1.2"
      />
      <path
        className="char-heart-float"
        style={{ animationDelay: '1.1s' }}
        d={`M${x - 18} ${y + 14} c-2.2 -3 -6 -0.8 -6 2.2 c0 3 6 6 6 6 c0 0 6 -3 6 -6 c0 -3 -3.8 -5.2 -6 -2.2z`}
        fill="#F4B6C0"
        stroke={OUTLINE}
        strokeWidth="1"
      />
    </g>
  );
}

/**
 * GRANDPA — Warm elderly grandfather with white hair, round spectacles,
 * loving rosy smile, and cozy burgundy-and-gold fair-isle Christmas sweater.
 */
export function GrandpaCharacter({
  className = '',
  size = 150,
  pose = 'wave',
  hearts = false,
}: CharacterProps & { pose?: 'wave' | 'sit' | 'hug' }) {
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 150 172"
      fill="none"
      className={`select-none ${pose === 'sit' ? '' : 'char-bob-slow'} ${className}`}
      role="img"
      aria-label="Smiling Grandpa wearing a cozy Christmas sweater"
    >
      {/* Ground shadow */}
      <ellipse cx="75" cy="162" rx="44" ry="7" fill="#06120D" opacity="0.28" />

      {/* Sitting armchair backdrop when pose='sit' */}
      {pose === 'sit' && (
        <g>
          <rect x="20" y="72" width="110" height="72" rx="20" fill="#7F1D2E" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="12" y="106" width="22" height="36" rx="10" fill="#942437" stroke={OUTLINE} strokeWidth="2.8" />
          <rect x="116" y="106" width="22" height="36" rx="10" fill="#942437" stroke={OUTLINE} strokeWidth="2.8" />
        </g>
      )}

      {/* Shoes / slippers */}
      <ellipse cx="58" cy="156" rx="14" ry="8" fill="#633D2E" stroke={OUTLINE} strokeWidth="2.6" />
      <ellipse cx="92" cy="156" rx="14" ry="8" fill="#633D2E" stroke={OUTLINE} strokeWidth="2.6" />

      {/* Trousers */}
      <rect x="48" y="128" width="22" height="28" rx="9" fill="#3B4E47" stroke={OUTLINE} strokeWidth="2.6" />
      <rect x="80" y="128" width="22" height="28" rx="9" fill="#3B4E47" stroke={OUTLINE} strokeWidth="2.6" />

      {/* Left arm (waves when pose='wave', opens wide when pose='hug') */}
      <g className={pose === 'wave' ? 'char-wave' : ''}>
        {pose === 'hug' ? (
          <path
            d="M44 96 C26 98, 16 108, 18 118 C20 124, 30 122, 46 112"
            fill="#8C1F31"
            stroke={OUTLINE}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M46 95 C30 92, 22 78, 22 64"
            stroke="#8C1F31"
            strokeWidth="17"
            strokeLinecap="round"
          />
        )}
        {pose !== 'hug' && (
          <path
            d="M46 95 C30 92, 22 78, 22 64"
            stroke={OUTLINE}
            strokeWidth="2.6"
            strokeLinecap="round"
            opacity="0.2"
          />
        )}
        <circle
          cx={pose === 'hug' ? 19 : 22}
          cy={pose === 'hug' ? 115 : 62}
          r="9"
          fill="#F4CBA8"
          stroke={OUTLINE}
          strokeWidth="2.4"
        />
      </g>

      {/* Right arm */}
      <g className={pose === 'hug' ? 'char-wave-alt' : ''}>
        {pose === 'hug' ? (
          <path
            d="M106 96 C124 98, 134 108, 132 118 C130 124, 120 122, 104 112"
            fill="#8C1F31"
            stroke={OUTLINE}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M104 95 C118 100, 122 114, 118 126"
            stroke="#8C1F31"
            strokeWidth="17"
            strokeLinecap="round"
          />
        )}
        <circle
          cx={pose === 'hug' ? 131 : 117}
          cy={pose === 'hug' ? 115 : 126}
          r="9"
          fill="#F4CBA8"
          stroke={OUTLINE}
          strokeWidth="2.4"
        />
      </g>

      {/* Cozy burgundy & gold Christmas sweater torso */}
      <path
        d="M42 94 C42 82, 54 78, 75 78 C96 78, 108 82, 108 94 L110 132 C110 139, 98 142, 75 142 C52 142, 40 139, 40 132 Z"
        fill="#8C1F31"
        stroke={OUTLINE}
        strokeWidth="2.8"
      />
      {/* Cream fair-isle sweater band */}
      <path d="M41 106 Q75 113 109 106 L109 119 Q75 126 41 119 Z" fill="#F7F0E2" />
      {/* Gold diamond & pine motif on sweater */}
      <path d="M54 113 L59 108 L64 113 L59 118 Z" fill="#D8B76E" />
      <path d="M70 114 L75 109 L80 114 L75 119 Z" fill="#1F6247" />
      <path d="M86 113 L91 108 L96 113 L91 118 Z" fill="#D8B76E" />
      {/* Cream collar */}
      <path d="M58 80 Q75 91 92 80" fill="#F7F0E2" stroke={OUTLINE} strokeWidth="2.2" />

      {/* Head */}
      <circle cx="75" cy="52" r="30" fill="#F7D3B5" stroke={OUTLINE} strokeWidth="2.8" />
      {/* Ears */}
      <circle cx="44" cy="54" r="6.5" fill="#F4CBA8" stroke={OUTLINE} strokeWidth="2.4" />
      <circle cx="106" cy="54" r="6.5" fill="#F4CBA8" stroke={OUTLINE} strokeWidth="2.4" />

      {/* White hair puffs */}
      <path
        d="M44 46 C40 24, 58 14, 75 16 C92 14, 110 24, 106 46 C100 32, 90 27, 75 28 C60 27, 50 32, 44 46 Z"
        fill="#F4F1EC"
        stroke={OUTLINE}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="47" cy="40" r="8" fill="#F4F1EC" stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="103" cy="40" r="8" fill="#F4F1EC" stroke={OUTLINE} strokeWidth="2.2" />

      {/* Kind bushy white eyebrows */}
      <path d="M57 42 Q63 38 69 41" stroke="#EAE4DC" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M81 41 Q87 38 93 42" stroke="#EAE4DC" strokeWidth="4.2" strokeLinecap="round" />

      {/* Blinking warm eyes */}
      <g className="char-blink">
        <circle cx="63" cy="51" r="3.6" fill={OUTLINE} />
        <circle cx="64.2" cy="49.8" r="1.2" fill="#FFFFFF" />
        <circle cx="87" cy="51" r="3.6" fill={OUTLINE} />
        <circle cx="88.2" cy="49.8" r="1.2" fill="#FFFFFF" />
      </g>

      {/* Gold round spectacles */}
      <circle cx="63" cy="51" r="9.5" stroke="#C29E50" strokeWidth="2.2" fill="none" />
      <circle cx="87" cy="51" r="9.5" stroke="#C29E50" strokeWidth="2.2" fill="none" />
      <path d="M72.5 51 Q75 49 77.5 51" stroke="#C29E50" strokeWidth="2.2" />

      {/* Rosy cheeks */}
      <ellipse cx="53" cy="60" rx="5.5" ry="3.2" fill="#EB8B8E" opacity="0.55" />
      <ellipse cx="97" cy="60" rx="5.5" ry="3.2" fill="#EB8B8E" opacity="0.55" />

      {/* Gentle white mustache & joyful smile */}
      <path
        d="M60 66 Q67 60 75 65 Q83 60 90 66 Q83 70 75 68 Q67 70 60 66 Z"
        fill="#F4F1EC"
        stroke={OUTLINE}
        strokeWidth="1.8"
      />
      <path
        d="M67 70 Q75 78 83 70"
        fill="#C94A57"
        stroke={OUTLINE}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {hearts && <CharacterHearts x={118} y={24} />}
    </svg>
  );
}

/**
 * GRANDCHILD — Four adorable storybook kids in colourful Christmas outfits.
 */
export function GrandchildCharacter({
  variant = 'boy-gift',
  className = '',
  size = 118,
  hearts = false,
}: CharacterProps & { variant?: 'boy-gift' | 'girl-candy' | 'boy-wave' | 'girl-kiss' }) {
  const configs = {
    'boy-gift': {
      outfit: '#4B83A8',
      trim: '#E7F3FA',
      hair: '#6B4226',
      skin: '#F5CCA8',
      hat: false,
      prop: 'gift' as const,
      label: 'Smiling boy in Christmas pajamas holding a green gift',
    },
    'girl-candy': {
      outfit: '#2C8A7B',
      trim: '#D8F3EE',
      hair: '#7A482B',
      skin: '#D9A27B',
      hat: true,
      prop: 'candy' as const,
      label: 'Cheerful girl in Santa hat holding a candy cane',
    },
    'boy-wave': {
      outfit: '#1E6B4D',
      trim: '#F4E5BE',
      hair: '#2E1F1B',
      skin: '#B77A52',
      hat: false,
      prop: 'wave' as const,
      label: 'Joyful boy in emerald sweater waving warmly',
    },
    'girl-kiss': {
      outfit: '#A8263C',
      trim: '#FCF4E8',
      hair: '#4A2C1D',
      skin: '#E6B38C',
      hat: false,
      prop: 'kiss' as const,
      label: 'Sweet girl in burgundy dress blowing a Christmas kiss',
    },
  };

  const c = configs[variant];

  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 130 150"
      fill="none"
      className={`select-none char-bob ${className}`}
      role="img"
      aria-label={c.label}
    >
      <ellipse cx="65" cy="142" rx="33" ry="6" fill="#06120D" opacity="0.25" />

      {/* Little shoes */}
      <ellipse cx="52" cy="136" rx="11" ry="6.5" fill={OUTLINE} />
      <ellipse cx="78" cy="136" rx="11" ry="6.5" fill={OUTLINE} />

      {/* Legs */}
      <rect x="44" y="114" width="16" height="22" rx="7" fill={c.outfit} stroke={OUTLINE} strokeWidth="2.4" />
      <rect x="70" y="114" width="16" height="22" rx="7" fill={c.outfit} stroke={OUTLINE} strokeWidth="2.4" />

      {/* Arms */}
      <g className={c.prop === 'wave' ? 'char-wave' : ''}>
        <path
          d={c.prop === 'wave' ? 'M40 88 C24 80, 18 68, 22 58' : 'M42 90 C30 96, 30 108, 40 112'}
          stroke={c.outfit}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <circle
          cx={c.prop === 'wave' ? 22 : 40}
          cy={c.prop === 'wave' ? 56 : 111}
          r="7.5"
          fill={c.skin}
          stroke={OUTLINE}
          strokeWidth="2.2"
        />
      </g>
      <g className={c.prop === 'kiss' ? 'char-wave-alt' : ''}>
        <path
          d={c.prop === 'kiss' ? 'M90 88 C102 82, 102 72, 92 68' : 'M88 90 C100 96, 100 108, 88 112'}
          stroke={c.outfit}
          strokeWidth="13"
          strokeLinecap="round"
        />
        <circle
          cx={c.prop === 'kiss' ? 91 : 88}
          cy={c.prop === 'kiss' ? 68 : 111}
          r="7.5"
          fill={c.skin}
          stroke={OUTLINE}
          strokeWidth="2.2"
        />
      </g>

      {/* Body outfit */}
      <path
        d="M38 88 C38 78, 48 75, 65 75 C82 75, 92 78, 92 88 L96 118 C96 123, 82 126, 65 126 C48 126, 34 123, 34 118 Z"
        fill={c.outfit}
        stroke={OUTLINE}
        strokeWidth="2.6"
      />
      {/* Cute festive dots/snowflakes pattern on outfit */}
      <circle cx="52" cy="96" r="2.6" fill={c.trim} opacity="0.8" />
      <circle cx="77" cy="95" r="2.6" fill={c.trim} opacity="0.8" />
      <circle cx="65" cy="108" r="2.8" fill="#E7CE93" />
      <path d="M50 78 Q65 86 80 78" fill={c.trim} stroke={OUTLINE} strokeWidth="2" />

      {/* Prop: Green gift box */}
      {c.prop === 'gift' && (
        <g transform="translate(46, 94)">
          <rect width="38" height="30" rx="4" fill="#1F7A4D" stroke={OUTLINE} strokeWidth="2.4" />
          <rect x="15" width="8" height="30" fill="#D93245" />
          <rect y="11" width="38" height="7" fill="#D93245" />
          <path d="M19 0 C12 -10, 5 -4, 15 0 M19 0 C26 -10, 33 -4, 23 0" fill="#D93245" stroke={OUTLINE} strokeWidth="1.8" />
        </g>
      )}

      {/* Prop: Candy cane */}
      {c.prop === 'candy' && (
        <g transform="translate(76, 68) rotate(12)">
          <path
            d="M10 18 C10 6, 26 6, 26 18 L26 62"
            stroke="#FCF8F0"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M10 18 C10 6, 26 6, 26 18 L26 62"
            stroke="#D93245"
            strokeWidth="10"
            strokeDasharray="7 8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M10 18 C10 6, 26 6, 26 18 L26 62"
            stroke={OUTLINE}
            strokeWidth="1.6"
            opacity="0.35"
            fill="none"
          />
        </g>
      )}

      {/* Hair back for girls */}
      {(variant === 'girl-candy' || variant === 'girl-kiss') && (
        <path
          d="M32 50 C26 70, 34 86, 46 84 L84 84 C96 86, 104 70, 98 50 Z"
          fill={c.hair}
          stroke={OUTLINE}
          strokeWidth="2.4"
        />
      )}

      {/* Head */}
      <circle cx="65" cy="50" r="28" fill={c.skin} stroke={OUTLINE} strokeWidth="2.6" />
      <circle cx="36" cy="52" r="5.5" fill={c.skin} stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="94" cy="52" r="5.5" fill={c.skin} stroke={OUTLINE} strokeWidth="2.2" />

      {/* Hair bangs */}
      <path
        d="M37 46 C35 22, 55 15, 65 18 C79 14, 95 24, 93 46 C86 33, 76 28, 65 34 C56 29, 44 33, 37 46 Z"
        fill={c.hair}
        stroke={OUTLINE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Cute Santa hat for girl-candy */}
      {c.hat && (
        <g>
          <path
            d="M36 32 C42 6, 78 4, 98 28 L88 32 L36 32 Z"
            fill="#C92A3E"
            stroke={OUTLINE}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect x="34" y="27" width="58" height="11" rx="5.5" fill="#FCF8F0" stroke={OUTLINE} strokeWidth="2.2" />
          <circle cx="99" cy="30" r="7" fill="#FCF8F0" stroke={OUTLINE} strokeWidth="2.2" />
        </g>
      )}

      {/* Blinking bright eyes */}
      <g className="char-blink">
        <circle cx="54" cy="51" r="4.5" fill={OUTLINE} />
        <circle cx="55.6" cy="49.2" r="1.6" fill="#FFFFFF" />
        <circle cx="76" cy="51" r="4.5" fill={OUTLINE} />
        <circle cx="77.6" cy="49.2" r="1.6" fill="#FFFFFF" />
      </g>

      {/* Rosy cheeks */}
      <ellipse cx="45" cy="59" rx="5" ry="3" fill="#EC8B93" opacity="0.55" />
      <ellipse cx="85" cy="59" rx="5" ry="3" fill="#EC8B93" opacity="0.55" />

      {/* Big happy grin or sweet kiss */}
      {c.prop === 'kiss' ? (
        <circle cx="65" cy="63" r="4" fill="#D94B5E" stroke={OUTLINE} strokeWidth="1.6" />
      ) : (
        <path
          d="M55 61 Q65 73 75 61 Z"
          fill="#C93B4E"
          stroke={OUTLINE}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      )}

      {(hearts || c.prop === 'kiss') && <CharacterHearts x={102} y={28} />}
    </svg>
  );
}

/**
 * SANTA CLAUS — Cheerful Santa with big fluffy white beard, waving gloved hand,
 * bright red suit with white fur trim, and optional giant gift box for Grandpa.
 */
export function SantaCharacter({
  className = '',
  size = 155,
  holdingGiantGift = false,
}: CharacterProps & { holdingGiantGift?: boolean }) {
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 160 184"
      fill="none"
      className={`select-none char-bob-slow ${className}`}
      role="img"
      aria-label="Cheerful waving Santa Claus in red Christmas suit"
    >
      <ellipse cx="80" cy="172" rx="48" ry="8" fill="#06120D" opacity="0.28" />

      {/* Boots */}
      <ellipse cx="60" cy="166" rx="16" ry="9" fill="#5B1B1D" stroke={OUTLINE} strokeWidth="2.6" />
      <ellipse cx="100" cy="166" rx="16" ry="9" fill="#5B1B1D" stroke={OUTLINE} strokeWidth="2.6" />

      {/* Waving left arm */}
      <g className="char-wave">
        <path
          d="M44 104 C24 96, 18 78, 22 64"
          stroke="#D12D3F"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <circle cx="22" cy="60" r="10.5" fill="#7B1D26" stroke={OUTLINE} strokeWidth="2.4" />
        <ellipse cx="28" cy="70" rx="11" ry="6" fill="#FCF8F0" stroke={OUTLINE} strokeWidth="2.2" />
      </g>

      {/* Right arm */}
      <path
        d="M116 104 C132 110, 136 124, 128 134"
        stroke="#D12D3F"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <circle cx="126" cy="134" r="10" fill="#7B1D26" stroke={OUTLINE} strokeWidth="2.4" />

      {/* Round red coat */}
      <path
        d="M38 98 C38 82, 54 78, 80 78 C106 78, 122 82, 122 98 L126 148 C126 156, 106 160, 80 160 C54 160, 34 156, 34 148 Z"
        fill="#D12D3F"
        stroke={OUTLINE}
        strokeWidth="2.8"
      />
      {/* Fur bottom & vertical trim */}
      <rect x="33" y="144" width="94" height="14" rx="7" fill="#FCF8F0" stroke={OUTLINE} strokeWidth="2.4" />
      {/* Gold buckle belt */}
      <rect x="36" y="124" width="88" height="12" rx="4" fill="#3B231E" />
      <rect x="68" y="120" width="24" height="20" rx="4" fill="#E7CE93" stroke={OUTLINE} strokeWidth="2.4" />
      <rect x="74" y="126" width="12" height="8" rx="1.5" fill="#3B231E" />

      {/* Head */}
      <circle cx="80" cy="54" r="30" fill="#F8D2B5" stroke={OUTLINE} strokeWidth="2.6" />

      {/* Santa Hat */}
      <path
        d="M48 44 C54 8, 106 6, 122 44 L48 44 Z"
        fill="#D12D3F"
        stroke={OUTLINE}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="46" y="36" width="68" height="14" rx="7" fill="#FCF8F0" stroke={OUTLINE} strokeWidth="2.4" />
      <circle cx="122" cy="44" r="9" fill="#FCF8F0" stroke={OUTLINE} strokeWidth="2.4" />

      {/* Blinking merry blue eyes */}
      <g className="char-blink">
        <circle cx="68" cy="54" r="4" fill="#2A4D75" />
        <circle cx="69.5" cy="52.6" r="1.4" fill="#FFFFFF" />
        <circle cx="92" cy="54" r="4" fill="#2A4D75" />
        <circle cx="93.5" cy="52.6" r="1.4" fill="#FFFFFF" />
      </g>

      {/* Rosy nose & cheeks */}
      <ellipse cx="58" cy="63" rx="5.5" ry="3.2" fill="#EB8B8E" opacity="0.55" />
      <ellipse cx="102" cy="63" rx="5.5" ry="3.2" fill="#EB8B8E" opacity="0.55" />
      <ellipse cx="80" cy="60" rx="6" ry="4.5" fill="#E98F83" stroke={OUTLINE} strokeWidth="1.8" />

      {/* Fluffy white beard */}
      <path
        d="M46 62 C44 90, 58 112, 80 112 C102 112, 116 90, 114 62 C106 68, 98 66, 94 74 C88 68, 72 68, 66 74 C62 66, 54 68, 46 62 Z"
        fill="#FCF8F0"
        stroke={OUTLINE}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Mustache */}
      <path
        d="M57 67 Q68 58 80 66 Q92 58 103 67 Q92 75 80 71 Q68 75 57 67 Z"
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth="2"
      />
      {/* Laughing mouth */}
      <path d="M72 75 Q80 85 88 75 Z" fill="#A82436" stroke={OUTLINE} strokeWidth="1.8" />

      {/* Optional Giant Gift for Grandpa */}
      {holdingGiantGift && (
        <g transform="translate(88, 108)">
          <rect width="62" height="54" rx="5" fill="#186042" stroke={OUTLINE} strokeWidth="2.6" />
          <rect x="26" width="10" height="54" fill="#E7CE93" />
          <rect y="20" width="62" height="10" fill="#E7CE93" />
          <path d="M31 0 C18 -14, 8 -5, 25 0 M31 0 C44 -14, 54 -5, 37 0" fill="#E7CE93" stroke={OUTLINE} strokeWidth="2" />
          <rect x="8" y="6" width="44" height="15" rx="3" fill="#FCF8F0" stroke="#C29E50" strokeWidth="1.5" />
          <text x="30" y="17" textAnchor="middle" fill="#661523" fontSize="8.5" fontWeight="700" fontFamily="serif">
            Grandpa
          </text>
        </g>
      )}
    </svg>
  );
}

/**
 * RUDOLPH — Adorable reindeer with pulsing glowing red nose, gold bell collar,
 * and optional little gift tucked on his back.
 */
export function RudolphCharacter({
  className = '',
  size = 132,
  carryingGift = true,
}: CharacterProps & { carryingGift?: boolean }) {
  return (
    <svg
      width={size}
      height={size * 1.05}
      viewBox="0 0 144 150"
      fill="none"
      className={`select-none char-bob ${className}`}
      role="img"
      aria-label="Adorable Rudolph the reindeer with a glowing red nose"
    >
      <ellipse cx="72" cy="140" rx="44" ry="7" fill="#06120D" opacity="0.25" />

      {/* Little gift on back */}
      {carryingGift && (
        <g transform="translate(32, 62) rotate(-8)">
          <rect width="26" height="24" rx="3" fill="#C92A3E" stroke={OUTLINE} strokeWidth="2.2" />
          <rect x="10" width="6" height="24" fill="#E7CE93" />
          <rect y="9" width="26" height="6" fill="#E7CE93" />
        </g>
      )}

      {/* Legs */}
      <rect x="34" y="106" width="12" height="28" rx="5" fill="#9E6239" stroke={OUTLINE} strokeWidth="2.4" />
      <rect x="52" y="108" width="12" height="26" rx="5" fill="#B57347" stroke={OUTLINE} strokeWidth="2.4" />
      <rect x="76" y="108" width="12" height="26" rx="5" fill="#9E6239" stroke={OUTLINE} strokeWidth="2.4" />
      <rect x="92" y="104" width="12" height="30" rx="5" fill="#B57347" stroke={OUTLINE} strokeWidth="2.4" />
      <rect x="33" y="128" width="14" height="7" rx="3" fill={OUTLINE} />
      <rect x="51" y="128" width="14" height="7" rx="3" fill={OUTLINE} />
      <rect x="75" y="128" width="14" height="7" rx="3" fill={OUTLINE} />
      <rect x="91" y="128" width="14" height="7" rx="3" fill={OUTLINE} />

      {/* Tail */}
      <ellipse cx="26" cy="88" rx="8" ry="6" fill="#F2DCC4" stroke={OUTLINE} strokeWidth="2" />

      {/* Body */}
      <ellipse cx="64" cy="96" rx="38" ry="22" fill="#B57347" stroke={OUTLINE} strokeWidth="2.6" />
      <ellipse cx="64" cy="105" rx="26" ry="11" fill="#E8C7A5" />

      {/* Neck & Collar with golden bell */}
      <path d="M84 82 L106 82 L104 102 L82 98 Z" fill="#B57347" stroke={OUTLINE} strokeWidth="2.4" />
      <path d="M80 86 Q95 94 110 86" stroke="#C92A3E" strokeWidth="7" strokeLinecap="round" />
      <circle cx="100" cy="96" r="6" fill="#E7CE93" stroke={OUTLINE} strokeWidth="2" />

      {/* Antlers */}
      <path d="M90 36 L82 14 M86 24 L76 20 M88 28 L94 20" stroke="#5A3422" strokeWidth="5" strokeLinecap="round" />
      <path d="M108 36 L116 14 M112 24 L122 20 M110 28 L104 20" stroke="#5A3422" strokeWidth="5" strokeLinecap="round" />

      {/* Ears */}
      <ellipse cx="82" cy="40" rx="10" ry="6" transform="rotate(-24 82 40)" fill="#B57347" stroke={OUTLINE} strokeWidth="2.2" />

      {/* Head */}
      <ellipse cx="104" cy="54" rx="26" ry="21" fill="#B57347" stroke={OUTLINE} strokeWidth="2.6" />
      <ellipse cx="116" cy="60" rx="13" ry="11" fill="#E8C7A5" />

      {/* Blinking eye */}
      <g className="char-blink">
        <circle cx="100" cy="50" r="3.6" fill={OUTLINE} />
        <circle cx="101.2" cy="48.8" r="1.3" fill="#FFFFFF" />
      </g>
      <path d="M102 64 Q109 69 115 64" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Glowing red nose */}
      <circle cx="128" cy="56" r="16" fill="#FF4B5C" opacity="0.45" className="char-nose-glow" />
      <circle cx="128" cy="56" r="8" fill="#E62E42" stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="125.5" cy="53.5" r="2.3" fill="#FFD2D7" />
    </svg>
  );
}

/**
 * SNOWMAN — Playful smiling snowman with green knit scarf, jaunty top hat,
 * miniature present on head, and waving twig arms.
 */
export function SnowmanCharacter({ className = '', size = 128 }: CharacterProps) {
  return (
    <svg
      width={size}
      height={size * 1.18}
      viewBox="0 0 132 156"
      fill="none"
      className={`select-none char-bob-slow ${className}`}
      role="img"
      aria-label="Playful snowman wearing a green scarf and top hat"
    >
      <ellipse cx="66" cy="147" rx="38" ry="6" fill="#06120D" opacity="0.22" />

      {/* Waving twig arms */}
      <g className="char-wave">
        <path d="M36 90 L12 68 M20 76 L14 60 M24 80 L8 80" stroke="#6E4427" strokeWidth="4.2" strokeLinecap="round" />
      </g>
      <g className="char-wave-alt">
        <path d="M96 90 L120 68 M112 76 L118 60 M108 80 L124 80" stroke="#6E4427" strokeWidth="4.2" strokeLinecap="round" />
      </g>

      {/* Snowball body */}
      <circle cx="66" cy="118" r="30" fill="#FBFDFD" stroke="#B7D2DC" strokeWidth="2.6" />
      <circle cx="66" cy="82" r="22" fill="#FBFDFD" stroke="#B7D2DC" strokeWidth="2.6" />
      <circle cx="66" cy="48" r="19" fill="#FBFDFD" stroke="#B7D2DC" strokeWidth="2.6" />

      {/* Buttons */}
      <circle cx="66" cy="82" r="3.4" fill="#661523" />
      <circle cx="66" cy="108" r="3.4" fill="#661523" />
      <circle cx="66" cy="122" r="3.4" fill="#661523" />

      {/* Bright green knitted scarf */}
      <path d="M46 62 Q66 72 86 62 L88 72 Q66 80 44 72 Z" fill="#5CB83C" stroke="#2D6A1F" strokeWidth="2.2" />
      <path d="M76 68 L84 92 L72 95 L68 72 Z" fill="#5CB83C" stroke="#2D6A1F" strokeWidth="2.2" />

      {/* Happy face */}
      <g className="char-blink">
        <circle cx="58" cy="45" r="2.8" fill={OUTLINE} />
        <circle cx="74" cy="45" r="2.8" fill={OUTLINE} />
      </g>
      <ellipse cx="52" cy="52" rx="4" ry="2.4" fill="#F2B1BA" opacity="0.6" />
      <ellipse cx="80" cy="52" rx="4" ry="2.4" fill="#F2B1BA" opacity="0.6" />
      {/* Carrot nose */}
      <path d="M66 49 L81 51 L66 55 Z" fill="#F2852E" stroke="#B55615" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M58 56 Q66 64 74 56" stroke={OUTLINE} strokeWidth="2.4" strokeLinecap="round" fill="none" />

      {/* Jaunty top hat */}
      <g transform="rotate(14 66 28)">
        <rect x="46" y="25" width="40" height="7" rx="3.5" fill="#4E2A22" stroke={OUTLINE} strokeWidth="2" />
        <rect x="52" y="6" width="28" height="21" rx="3" fill="#5B3128" stroke={OUTLINE} strokeWidth="2" />
        <rect x="52" y="20" width="28" height="5" fill="#C92A3E" />
      </g>
    </svg>
  );
}

/**
 * CHRISTMAS ELF — Cheerful pointy-eared elf carrying a wrapped present.
 */
export function ElfCharacter({
  className = '',
  size = 104,
  variant = 'teal',
}: CharacterProps & { variant?: 'teal' | 'burgundy' }) {
  const tunic = variant === 'teal' ? '#1B8D84' : '#8C1F31';
  const accent = variant === 'teal' ? '#E7CE93' : '#2C8A6E';

  return (
    <svg
      width={size}
      height={size * 1.18}
      viewBox="0 0 116 138"
      fill="none"
      className={`select-none char-bob-fast ${className}`}
      role="img"
      aria-label="Cheerful Christmas elf carrying a gift"
    >
      <ellipse cx="58" cy="130" rx="28" ry="5" fill="#06120D" opacity="0.24" />

      {/* Curled shoes */}
      <path d="M40 120 Q34 128 48 128 L54 122 Z" fill={tunic} stroke={OUTLINE} strokeWidth="2.2" />
      <path d="M76 120 Q82 128 68 128 L62 122 Z" fill={tunic} stroke={OUTLINE} strokeWidth="2.2" />

      {/* Legs */}
      <rect x="43" y="102" width="12" height="20" rx="5" fill="#E7CE93" stroke={OUTLINE} strokeWidth="2.2" />
      <rect x="61" y="102" width="12" height="20" rx="5" fill="#E7CE93" stroke={OUTLINE} strokeWidth="2.2" />

      {/* Tunic */}
      <path
        d="M36 78 C36 68, 44 65, 58 65 C72 65, 80 68, 80 78 L84 106 L72 100 L58 108 L44 100 L32 106 Z"
        fill={tunic}
        stroke={OUTLINE}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M44 68 L58 80 L72 68" fill={accent} stroke={OUTLINE} strokeWidth="2" />

      {/* Pointy ears */}
      <path d="M30 46 L18 40 L28 54 Z" fill="#F8D2B5" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M86 46 L98 40 L88 54 Z" fill="#F8D2B5" stroke={OUTLINE} strokeWidth="2.2" strokeLinejoin="round" />

      {/* Head */}
      <circle cx="58" cy="46" r="24" fill="#F8D2B5" stroke={OUTLINE} strokeWidth="2.4" />

      {/* Hat */}
      <path d="M32 36 C42 8, 76 8, 94 24 L82 36 Z" fill={tunic} stroke={OUTLINE} strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="31" y="30" width="54" height="10" rx="5" fill="#FCF8F0" stroke={OUTLINE} strokeWidth="2.2" />
      <circle cx="94" cy="24" r="6" fill="#E7CE93" stroke={OUTLINE} strokeWidth="2" />

      {/* Merry eyes & grin */}
      <g className="char-blink">
        <path d="M45 46 Q49 41 53 46" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        <path d="M63 46 Q67 41 71 46" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </g>
      <ellipse cx="42" cy="53" rx="4.2" ry="2.6" fill="#EB8B8E" opacity="0.55" />
      <ellipse cx="74" cy="53" rx="4.2" ry="2.6" fill="#EB8B8E" opacity="0.55" />
      <path d="M49 54 Q58 64 67 54 Z" fill="#C93B4E" stroke={OUTLINE} strokeWidth="2" />

      {/* Gift box held in front */}
      <g transform="translate(38, 76)">
        <rect width="40" height="30" rx="4" fill="#5CB83C" stroke={OUTLINE} strokeWidth="2.4" />
        <rect x="16" width="8" height="30" fill="#D93245" />
        <rect y="11" width="40" height="7" fill="#D93245" />
        <path d="M20 0 C13 -9, 7 -3, 16 0 M20 0 C27 -9, 33 -3, 24 0" fill="#D93245" stroke={OUTLINE} strokeWidth="1.8" />
      </g>
    </svg>
  );
}

/**
 * CHRISTMAS ANGEL — Graceful cartoon angel with softly flapping glowing wings,
 * golden halo, ivory-and-gold gown, and starlight wand.
 */
export function AngelCharacter({ className = '', size = 128 }: CharacterProps) {
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 150 172"
      fill="none"
      className={`select-none char-hover ${className}`}
      role="img"
      aria-label="Friendly Christmas angel with softly glowing wings"
    >
      {/* Warm golden aura */}
      <circle cx="75" cy="78" r="56" fill="#F4E5BE" opacity="0.14" className="char-nose-glow" />

      {/* Animated wings */}
      <g className="char-wing-left">
        <path
          d="M66 86 C34 52, 8 64, 18 96 C26 118, 52 114, 68 104 Z"
          fill="#FCF8F0"
          stroke="#D8B76E"
          strokeWidth="2.6"
        />
        <path d="M28 84 Q44 82 58 92" stroke="#E7CE93" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </g>
      <g className="char-wing-right">
        <path
          d="M84 86 C116 52, 142 64, 132 96 C124 118, 98 114, 82 104 Z"
          fill="#FCF8F0"
          stroke="#D8B76E"
          strokeWidth="2.6"
        />
        <path d="M122 84 Q106 82 92 92" stroke="#E7CE93" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      </g>

      {/* Halo */}
      <ellipse cx="75" cy="20" rx="20" ry="6" stroke="#F4D582" strokeWidth="4.5" fill="none" />

      {/* Ivory & gold robe */}
      <path
        d="M54 84 C54 74, 96 74, 96 84 L112 146 Q75 156 38 146 Z"
        fill="#FCF8F0"
        stroke="#C29E50"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M52 100 Q75 108 98 100" stroke="#D8B76E" strokeWidth="5" strokeLinecap="round" />
      <path d="M44 136 Q75 144 106 136" stroke="#E7CE93" strokeWidth="4" strokeLinecap="round" />

      {/* Hair */}
      <path
        d="M46 56 C44 80, 52 90, 62 86 L88 86 C98 90, 106 80, 104 56 Z"
        fill="#C9924A"
        stroke={OUTLINE}
        strokeWidth="2.2"
      />

      {/* Head */}
      <circle cx="75" cy="54" r="24" fill="#F8D6BC" stroke={OUTLINE} strokeWidth="2.4" />
      <path
        d="M50 52 C52 26, 98 26, 100 52 C92 38, 82 36, 75 42 C68 36, 58 38, 50 52 Z"
        fill="#D9A357"
        stroke={OUTLINE}
        strokeWidth="2.2"
      />

      {/* Peaceful happy eyes & rosy cheeks */}
      <g className="char-blink">
        <circle cx="65" cy="56" r="3.4" fill={OUTLINE} />
        <circle cx="66.2" cy="54.8" r="1.2" fill="#FFFFFF" />
        <circle cx="85" cy="56" r="3.4" fill={OUTLINE} />
        <circle cx="86.2" cy="54.8" r="1.2" fill="#FFFFFF" />
      </g>
      <ellipse cx="57" cy="63" rx="4.5" ry="2.6" fill="#F09BA5" opacity="0.5" />
      <ellipse cx="93" cy="63" rx="4.5" ry="2.6" fill="#F09BA5" opacity="0.5" />
      <path d="M68 65 Q75 72 82 65" stroke={OUTLINE} strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Star wand */}
      <line x1="100" y1="98" x2="122" y2="70" stroke="#C29E50" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M124 56 L127 65 L136 65 L129 70 L131 79 L124 73 L117 79 L119 70 L112 65 L121 65 Z"
        fill="#F4D582"
        stroke="#A67E2C"
        strokeWidth="1.5"
      />
    </svg>
  );
}

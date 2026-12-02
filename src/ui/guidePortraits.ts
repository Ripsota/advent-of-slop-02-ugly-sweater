import type { MovieThemeId } from '../types';

const PORTRAITS: Record<MovieThemeId, string> = {
  'home-alone': `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="46" fill="#214d36" stroke="#f6ecd6" stroke-width="3"/>
      <!-- Winter beanie -->
      <path d="M22 40 C22 18, 74 18, 74 40 Z" fill="#c82d2d"/>
      <circle cx="48" cy="18" r="7" fill="#f6ecd6"/>
      <rect x="20" y="34" width="56" height="10" rx="5" fill="#f6ecd6"/>
      <path d="M24 39 H72" stroke="#185432" stroke-width="2" stroke-dasharray="4 4"/>
      <!-- Ears & Face -->
      <circle cx="24" cy="54" r="6" fill="#f5cba7"/>
      <circle cx="72" cy="54" r="6" fill="#f5cba7"/>
      <ellipse cx="48" cy="56" rx="22" ry="23" fill="#f5cba7"/>
      <!-- Blonde bangs -->
      <path d="M27 44 Q38 36 48 43 Q58 36 69 44 Q58 46 48 44 Q38 46 27 44 Z" fill="#f4d03f"/>
      <!-- Eyes wide in shock -->
      <circle cx="39" cy="52" r="4" fill="#1b2631"/>
      <circle cx="57" cy="52" r="4" fill="#1b2631"/>
      <circle cx="40" cy="50.5" r="1.4" fill="#fff"/>
      <circle cx="58" cy="50.5" r="1.4" fill="#fff"/>
      <!-- Classic Scream Mouth -->
      <ellipse cx="48" cy="67" rx="5.5" ry="7.5" fill="#5e1717"/>
      <!-- Hands on cheeks -->
      <ellipse cx="27" cy="64" rx="6" ry="9" transform="rotate(-12 27 64)" fill="#f0b98d" stroke="#d4966a" stroke-width="1.2"/>
      <ellipse cx="69" cy="64" rx="6" ry="9" transform="rotate(12 69 64)" fill="#f0b98d" stroke="#d4966a" stroke-width="1.2"/>
    </svg>
  `,
  'die-hard': `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="46" fill="#1b2f45" stroke="#f6ecd6" stroke-width="3"/>
      <!-- Undershirt shoulders -->
      <path d="M18 90 C22 72, 74 72, 78 90 Z" fill="#e5e8ec"/>
      <path d="M36 74 L48 86 L60 74 Z" fill="#e8b892"/>
      <!-- Face -->
      <rect x="40" y="64" width="16" height="14" rx="5" fill="#e8b892"/>
      <ellipse cx="48" cy="49" rx="20" ry="23" fill="#f0c49e"/>
      <!-- Hairline -->
      <path d="M29 41 C28 24, 68 24, 67 41 C61 32, 35 32, 29 41 Z" fill="#5d4037"/>
      <!-- Cheek bandage + smudge -->
      <rect x="54" y="53" width="10" height="4.5" rx="1.5" transform="rotate(-10 54 53)" fill="#f8f2e4" stroke="#c8b79f" stroke-width="0.8"/>
      <path d="M33 55 L39 58" stroke="#6d4c41" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      <!-- Eyes + raised brow -->
      <path d="M33 43 Q39 40 44 43" stroke="#3e2723" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M52 44 Q57 42 63 43" stroke="#3e2723" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="39" cy="48" r="3" fill="#1b2631"/>
      <circle cx="57" cy="48" r="3" fill="#1b2631"/>
      <!-- Smirk -->
      <path d="M40 60 Q49 64 58 58" stroke="#6d3b2e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Tiny Walkie -->
      <rect x="16" y="56" width="10" height="22" rx="2" fill="#2c3e50" stroke="#95a5a6" stroke-width="1"/>
      <line x1="19" y1="44" x2="19" y2="56" stroke="#bdc3c7" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  grinch: `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="46" fill="#7a1b22" stroke="#f6ecd6" stroke-width="3"/>
      <!-- Green furry head -->
      <ellipse cx="48" cy="56" rx="24" ry="23" fill="#76d73c"/>
      <path d="M24 55 Q19 52 24 47 Q20 42 27 38" fill="#76d73c"/>
      <path d="M72 55 Q77 52 72 47 Q76 42 69 38" fill="#76d73c"/>
      <!-- Bootleg Santa Hat -->
      <path d="M26 39 C28 16, 64 12, 74 34 L62 39 Z" fill="#c0392b"/>
      <circle cx="75" cy="36" r="6" fill="#f6ecd6"/>
      <rect x="23" y="34" width="48" height="10" rx="5" fill="#f6ecd6"/>
      <!-- Grinch furrowed brows & yellow eyes -->
      <path d="M31 46 L44 51" stroke="#1e6b2d" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M65 46 L52 51" stroke="#1e6b2d" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="39" cy="53" rx="5" ry="4" fill="#f4d03f"/>
      <ellipse cx="57" cy="53" rx="5" ry="4" fill="#f4d03f"/>
      <circle cx="39" cy="53" r="2.2" fill="#c0392b"/>
      <circle cx="57" cy="53" r="2.2" fill="#c0392b"/>
      <!-- Nose & Wicked Smirk -->
      <ellipse cx="48" cy="59" rx="3" ry="2" fill="#1e6b2d"/>
      <path d="M33 64 Q48 75 64 62" stroke="#1e6b2d" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M33 62 L35 66 M62 60 L64 64" stroke="#1e6b2d" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  'the-holiday': `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="46" fill="#6b2b36" stroke="#f6ecd6" stroke-width="3"/>
      <!-- Blonde wavy hair back -->
      <path d="M22 68 C18 32, 34 18, 48 18 C62 18, 78 32, 74 68 Z" fill="#f2d16b"/>
      <!-- Cozy scarf -->
      <path d="M22 86 C26 68, 70 68, 74 86 Z" fill="#d9cbb3"/>
      <rect x="30" y="67" width="36" height="12" rx="6" fill="#ece0c8" stroke="#b8a58b" stroke-width="1"/>
      <!-- Face -->
      <ellipse cx="48" cy="49" rx="18" ry="21" fill="#f7cfb0"/>
      <!-- Hair swoop -->
      <path d="M29 44 C30 24, 64 22, 66 42 C56 30, 38 30, 29 44 Z" fill="#f7dc7e"/>
      <!-- Expressive eyes & brow -->
      <path d="M34 42 Q39 39 44 42" stroke="#9e7b2f" stroke-width="2" fill="none"/>
      <path d="M52 41 Q57 38 62 41" stroke="#9e7b2f" stroke-width="2" fill="none"/>
      <circle cx="39" cy="47" r="3" fill="#2e5978"/>
      <circle cx="57" cy="47" r="3" fill="#2e5978"/>
      <!-- Confident smirk + tiny wine glass -->
      <path d="M41 58 Q48 63 56 57" stroke="#b54949" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M70 57 H80 L78 67 Q75 70 72 67 Z" fill="#8b1e2e" stroke="#fff" stroke-width="1.4"/>
      <line x1="75" y1="69" x2="75" y2="80" stroke="#fff" stroke-width="1.6"/>
    </svg>
  `,
  'love-actually': `
    <svg viewBox="0 0 96 96" aria-hidden="true">
      <circle cx="48" cy="48" r="46" fill="#4f1d59" stroke="#f6ecd6" stroke-width="3"/>
      <!-- Glam jacket collar -->
      <path d="M18 90 C22 70, 74 70, 78 90 Z" fill="#8e285b"/>
      <path d="M36 73 L48 88 L60 73 Z" fill="#f6ecd6"/>
      <!-- Silver rockstar hair -->
      <path d="M23 54 C20 22, 76 22, 73 54 C68 35, 28 35, 23 54 Z" fill="#d5dbdb"/>
      <!-- Face -->
      <ellipse cx="48" cy="50" rx="18" ry="21" fill="#f3c4a2"/>
      <path d="M28 38 Q48 25 68 38 Q55 32 48 36 Q40 32 28 38 Z" fill="#e5e8e8"/>
      <!-- Tinted rockstar sunglasses -->
      <rect x="31" y="43" width="15" height="10" rx="3" fill="#d94f70" stroke="#f4d03f" stroke-width="1.6"/>
      <rect x="50" y="43" width="15" height="10" rx="3" fill="#d94f70" stroke="#f4d03f" stroke-width="1.6"/>
      <line x1="46" y1="47" x2="50" y2="47" stroke="#f4d03f" stroke-width="1.6"/>
      <!-- Cheeky grin -->
      <path d="M39 60 Q48 67 57 59" stroke="#7d322e" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Gold mic -->
      <circle cx="72" cy="64" r="5" fill="#f4d03f" stroke="#b7950b" stroke-width="1.2"/>
      <line x1="74" y1="69" x2="79" y2="83" stroke="#2c3e50" stroke-width="3" stroke-linecap="round"/>
    </svg>
  `,
};

export function getGuidePortraitSvg(themeId: MovieThemeId): string {
  return PORTRAITS[themeId];
}

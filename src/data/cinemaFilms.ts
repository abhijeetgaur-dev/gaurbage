export const IMDB_LIST_URL = 'https://www.imdb.com/list/ls545868190/';

export function scopeFilmSvg(svg: string, prefix: string): string {
  return svg
    .replace(/id="([^"]+)"/g, `id="${prefix}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`);
}

export type FilmId =
  | 'drive-my-car'
  | 'taxi-driver'
  | 'space-odyssey'
  | 'interstellar'
  | 'chungking-express'
  | 'senna'
  | 'blade-runner-2049'
  | 'north-by-northwest'
  | 'mad-max'
  | 'isle-of-dogs'
  | 'the-matrix'
  | 'the-shining'
  | 'fight-club'
  | 'oldboy'
  | 'dr-strangelove';

export type CameoStyle =
  | 'diagonal-down'
  | 'diagonal-up'
  | 'rain-drift'
  | 'horizon-sprint'
  | 'hop-cross'
  | 'ricochet';

export interface FilmEasterEgg {
  id: FilmId;
  title: string;
  year: string;
  director: string;
  note: string;
  resumeLabel: string;
  ariaLabel: string;
  accentDark: string;
  accentLight: string;
  cameoStyle: CameoStyle;
  svg: string;
}

export const cinemaFilms: FilmEasterEgg[] = [
  {
    id: 'drive-my-car',
    title: 'Drive My Car',
    year: '2021',
    director: 'Ryusuke Hamaguchi',
    note: "That little red Saab 900 Turbo is a nod to one of my favorite films. Quiet, unhurried, and worth every minute if you haven't seen it.",
    resumeLabel: 'resume drive',
    ariaLabel: 'Red Saab 900 Turbo from Drive My Car. Click to open film note.',
    accentDark: '#d14d41',
    accentLight: '#bc3d32',
    cameoStyle: 'diagonal-up',
    svg: `<svg class="film-svg" data-sprite="drive-my-car" viewBox="0 0 92 24" width="74" height="19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="saab-beam" x1="60" y1="14" x2="92" y2="15" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#f2e4c4" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#f2e4c4" stop-opacity="0" />
        </linearGradient>
      </defs>
      <polygon class="car-beam" points="60,12.5 91,9.5 91,19.5 60,16.5" fill="url(#saab-beam)" />
      <ellipse cx="31" cy="20.5" rx="28" ry="1.8" fill="currentColor" opacity="0.2" />
      <path class="saab-body" d="M5 17.5 L3.8 14.4 L4.5 11.4 L10.2 10.6 L19.2 5.4 C21.2 4.3 23.6 4.0 26.2 4.0 L35.8 4.0 C38.2 4.0 39.8 4.8 41.6 6.8 L46.2 10.4 L57.8 11.3 C59.4 11.5 60.4 12.6 60.4 14.1 L60.1 17.5 Z" />
      <path d="M5.4 11.1 L10.4 10.5 L10.4 11.7 L4.9 12.0 Z" fill="#1b1e22" />
      <path class="car-glass" d="M14.2 10.2 L21.0 6.1 C22.1 5.5 23.6 5.3 25.4 5.3 L35.3 5.3 C37.2 5.3 38.4 5.9 39.8 7.4 L43.4 10.2 Z" />
      <line x1="27.2" y1="5.2" x2="26.4" y2="10.3" stroke="currentColor" stroke-width="1.2" class="saab-pillar" />
      <line x1="19.8" y1="6.4" x2="18.2" y2="10.3" stroke="currentColor" stroke-width="1.1" class="saab-pillar" />
      <rect x="3.8" y="15.9" width="56.6" height="1.7" rx="0.7" fill="#1b1e22" />
      <rect x="58.6" y="12.3" width="2.0" height="2.6" rx="0.5" fill="#f3e6c8" />
      <rect class="car-taillight" x="3.7" y="12.2" width="2.1" height="2.6" rx="0.5" fill="#f07167" />
      <circle cx="15.5" cy="17.8" r="4.1" fill="#121417" />
      <circle cx="15.5" cy="17.8" r="2.1" fill="#5e6268" />
      <circle cx="15.5" cy="17.8" r="0.8" fill="#1b1e22" />
      <circle cx="48.5" cy="17.8" r="4.1" fill="#121417" />
      <circle cx="48.5" cy="17.8" r="2.1" fill="#5e6268" />
      <circle cx="48.5" cy="17.8" r="0.8" fill="#1b1e22" />
    </svg>`,
  },
  {
    id: 'taxi-driver',
    title: 'Taxi Driver',
    year: '1976',
    director: 'Martin Scorsese',
    note: "A late-night New York Checker cab cruising the margin. One of the sharpest character studies ever put on film; definitely watch it.",
    resumeLabel: 'keep cruising',
    ariaLabel: 'Yellow Checker Cab from Taxi Driver. Click to open film note.',
    accentDark: '#e3b35c',
    accentLight: '#b37a14',
    cameoStyle: 'horizon-sprint',
    svg: `<svg class="film-svg" data-sprite="taxi-driver" viewBox="0 0 92 26" width="74" height="21" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="cab-beam" x1="61" y1="16" x2="92" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#f6e6b8" stop-opacity="0.36" />
          <stop offset="100%" stop-color="#f6e6b8" stop-opacity="0" />
        </linearGradient>
      </defs>
      <polygon class="car-beam" points="61,14.2 91,11.2 91,21.2 61,18.2" fill="url(#cab-beam)" />
      <ellipse cx="32" cy="22.4" rx="28" ry="1.8" fill="currentColor" opacity="0.2" />
      <rect x="27" y="3.0" width="9.5" height="3.2" rx="1" fill="#f7e4a3" stroke="#1b1e22" stroke-width="0.9" />
      <path class="cab-body" d="M4.2 19.3 L4.0 13.4 C4.0 12.6 4.7 12.1 5.6 12.1 L15.4 11.9 L20.2 6.2 C21.0 5.4 22.0 5.2 23.4 5.2 L40.2 5.2 C41.6 5.2 42.6 5.6 43.4 6.5 L47.6 11.9 L59.4 12.4 C60.5 12.5 61.2 13.3 61.2 14.4 L61.0 19.3 Z" />
      <path class="car-glass" d="M18.2 11.7 L21.7 6.8 L41.5 6.8 L44.9 11.7 Z" />
      <line x1="31.2" y1="6.6" x2="31.2" y2="11.8" stroke="currentColor" stroke-width="1.3" class="cab-pillar" />
      <rect x="14" y="13.8" width="3.2" height="1.6" fill="#181a1d" />
      <rect x="17.2" y="13.8" width="3.2" height="1.6" fill="#ecebe6" />
      <rect x="20.4" y="13.8" width="3.2" height="1.6" fill="#181a1d" />
      <rect x="23.6" y="13.8" width="3.2" height="1.6" fill="#ecebe6" />
      <rect x="26.8" y="13.8" width="3.2" height="1.6" fill="#181a1d" />
      <rect x="30.0" y="13.8" width="3.2" height="1.6" fill="#ecebe6" />
      <rect x="33.2" y="13.8" width="3.2" height="1.6" fill="#181a1d" />
      <rect x="36.4" y="13.8" width="3.2" height="1.6" fill="#ecebe6" />
      <rect x="39.6" y="13.8" width="3.2" height="1.6" fill="#181a1d" />
      <rect x="42.8" y="13.8" width="3.2" height="1.6" fill="#ecebe6" />
      <rect x="2.8" y="17.3" width="4.4" height="2.2" rx="0.8" fill="#8b9096" />
      <rect x="57.6" y="17.3" width="4.6" height="2.2" rx="0.8" fill="#8b9096" />
      <rect x="59.4" y="13.7" width="2.0" height="2.6" rx="0.5" fill="#fff2cc" />
      <rect class="car-taillight" x="3.9" y="13.6" width="2.0" height="2.7" rx="0.5" fill="#f07167" />
      <circle cx="15.8" cy="19.6" r="4.1" fill="#121417" />
      <circle cx="15.8" cy="19.6" r="2.1" fill="#9ea3a8" />
      <circle cx="49.2" cy="19.6" r="4.1" fill="#121417" />
      <circle cx="49.2" cy="19.6" r="2.1" fill="#9ea3a8" />
    </svg>`,
  },
  {
    id: 'space-odyssey',
    title: '2001: A Space Odyssey',
    year: '1968',
    director: 'Stanley Kubrick',
    note: "Discovery One drifting silently past (with HAL keeping watch). Still my #1 favorite film; nothing else feels quite like it.",
    resumeLabel: 'resume drift',
    ariaLabel: 'Discovery One spacecraft from 2001: A Space Odyssey. Click to open film note.',
    accentDark: '#d94b41',
    accentLight: '#b8372e',
    cameoStyle: 'diagonal-up',
    svg: `<svg class="film-svg" data-sprite="space-odyssey" viewBox="0 0 98 24" width="82" height="20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon class="discovery-hull" points="4,8.5 14,9.8 14,14.2 4,15.5" />
      <rect class="discovery-hull" x="14" y="9.2" width="11" height="5.6" rx="1" />
      <line x1="25" y1="12" x2="76" y2="12" stroke-width="2.1" class="discovery-spine" />
      <rect class="discovery-hull" x="31" y="10.2" width="4.5" height="3.6" rx="0.5" />
      <rect class="discovery-hull" x="40" y="10.2" width="4.5" height="3.6" rx="0.5" />
      <rect class="discovery-hull" x="49" y="10.2" width="4.5" height="3.6" rx="0.5" />
      <rect class="discovery-hull" x="58" y="10.2" width="4.5" height="3.6" rx="0.5" />
      <line x1="51" y1="10.2" x2="51" y2="5.4" stroke-width="1.2" class="discovery-spine" />
      <path d="M47.8 5.2 Q51 2.6 54.2 5.2" stroke-width="1.4" fill="none" class="discovery-spine" />
      <circle cx="83.5" cy="12" r="8.2" class="discovery-hull" />
      <path d="M77.4 8.8 C80.5 6.8 86.2 6.8 89.2 8.8" stroke="#16181c" stroke-width="1.1" opacity="0.55" fill="none" />
      <rect x="85.8" y="10.4" width="4.6" height="3.2" rx="1.2" fill="#141619" />
      <circle class="hal-eye" cx="88.1" cy="12" r="1.15" fill="#e5483e" />
    </svg>`,
  },
  {
    id: 'interstellar',
    title: 'Interstellar',
    year: '2014',
    director: 'Christopher Nolan',
    note: "That's TARS strutting and rolling across the top (humor setting: 75%). Big-hearted sci-fi that still hits just as hard on a rewatch.",
    resumeLabel: 'keep walking',
    ariaLabel: 'TARS robot from Interstellar. Click to open film note.',
    accentDark: '#cfa766',
    accentLight: '#9e7532',
    cameoStyle: 'diagonal-up',
    svg: `<svg class="film-svg tars-svg" data-sprite="interstellar" viewBox="0 0 36 28" width="30" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="tars-leg-a">
        <rect x="6" y="4" width="5.2" height="20.5" rx="1.1" class="tars-slab-dim" />
        <line x1="6.4" y1="13" x2="10.8" y2="13" stroke="#181a1d" stroke-width="0.9" />
      </g>
      <rect x="12.2" y="3.2" width="5.4" height="20.6" rx="1.1" class="tars-slab" />
      <rect x="18.6" y="3.2" width="5.4" height="20.6" rx="1.1" class="tars-slab" />
      <rect x="13.4" y="6.8" width="9.4" height="2.4" rx="0.6" fill="#16181b" />
      <rect x="14.4" y="7.5" width="4.6" height="1.0" rx="0.4" fill="#93c993" />
      <g class="tars-leg-b">
        <rect x="25" y="4" width="5.2" height="20.5" rx="1.1" class="tars-slab-hi" />
        <line x1="25.4" y1="13" x2="29.8" y2="13" stroke="#181a1d" stroke-width="0.9" />
      </g>
    </svg>`,
  },
  {
    id: 'chungking-express',
    title: 'Chungking Express',
    year: '1994',
    director: 'Wong Kar-wai',
    note: "Faye's little toy airliner swooping across the screen. Pure late-night Hong Kong warmth and energy; a genuine gem if you haven't seen it.",
    resumeLabel: 'keep flying',
    ariaLabel: 'Toy airliner from Chungking Express. Click to open film note.',
    accentDark: '#d99846',
    accentLight: '#a96b1c',
    cameoStyle: 'diagonal-down',
    svg: `<svg class="film-svg" data-sprite="chungking-express" viewBox="0 0 76 26" width="64" height="22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path class="plane-accent" d="M8.5 13.5 L4.0 4.5 L11.5 4.5 L18.5 12.2 Z" />
      <path class="plane-body" d="M7.5 14.5 C7.5 12.2 10.5 11.4 15.5 11.4 L55.5 11.4 C62.5 11.4 68.5 13.2 70.5 15.2 C68.2 17.1 62.5 17.9 55.5 17.9 L15.5 17.9 C10.5 17.9 7.5 16.8 7.5 14.5 Z" />
      <path class="plane-wing" d="M30 15.4 L43.5 15.4 L33.5 22.8 L24.5 22.8 Z" />
      <line x1="15" y1="14.7" x2="57" y2="14.7" stroke-width="1.4" class="plane-stripe" />
      <path d="M58.5 12.6 L64.5 13.6 L63.5 14.9 L58.5 14.4 Z" fill="#181b1f" />
      <circle cx="24" cy="13.3" r="0.8" fill="#181b1f" />
      <circle cx="28" cy="13.3" r="0.8" fill="#181b1f" />
      <circle cx="32" cy="13.3" r="0.8" fill="#181b1f" />
      <circle cx="36" cy="13.3" r="0.8" fill="#181b1f" />
      <circle cx="40" cy="13.3" r="0.8" fill="#181b1f" />
      <circle cx="44" cy="13.3" r="0.8" fill="#181b1f" />
      <circle cx="48" cy="13.3" r="0.8" fill="#181b1f" />
    </svg>`,
  },
  {
    id: 'senna',
    title: 'Senna',
    year: '2010',
    director: 'Asif Kapadia',
    note: "Ayrton Senna's red-and-white McLaren MP4/4 (yellow helmet and all). Even if you don't follow Formula 1, this documentary grips you from frame one.",
    resumeLabel: 'back on track',
    ariaLabel: 'McLaren MP4/4 F1 car from Senna. Click to open film note.',
    accentDark: '#e04f43',
    accentLight: '#c1382c',
    cameoStyle: 'horizon-sprint',
    svg: `<svg class="film-svg" data-sprite="senna" viewBox="0 0 88 22" width="76" height="19" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="43" cy="19.5" rx="34" ry="1.6" fill="currentColor" opacity="0.2" />
      <!-- Rear wing -->
      <path class="f1-red" d="M5 6 L14 6 L12.5 11.5 L6.5 11.5 Z" />
      <rect x="8" y="11" width="2.4" height="4.5" fill="#1b1e22" />
      <!-- Engine cover & sidepod (iconic white & red livery) -->
      <path class="f1-white" d="M10 15.5 L15 9.2 L38 9.2 L44 11.5 L72 13.6 L76 15.8 L10 16.5 Z" />
      <path class="f1-red" d="M15 9.2 L31 9.2 L36 16.2 L12 16.4 Z" />
      <path class="f1-red" d="M59 12.6 L74 13.8 L76 15.8 L60 15.9 Z" />
      <!-- Front wing -->
      <path class="f1-white" d="M72 14.2 L84 15.0 L83 17.2 L71 16.8 Z" />
      <!-- Cockpit & Senna's iconic yellow helmet -->
      <path d="M36 11.6 L48 11.6 L46 14.2 L37 14.2 Z" fill="#16181b" />
      <circle cx="42" cy="10.4" r="3.1" fill="#ecc34b" />
      <rect x="42.2" y="9.2" width="2.8" height="1.4" rx="0.5" fill="#16181b" />
      <line x1="39.4" y1="11.4" x2="44.8" y2="11.4" stroke="#2f7a4a" stroke-width="0.9" />
      <!-- Slick F1 tires -->
      <circle cx="19" cy="16.2" r="4.6" fill="#121417" />
      <circle cx="19" cy="16.2" r="2.1" fill="#4f5359" />
      <circle cx="64" cy="16.5" r="4.2" fill="#121417" />
      <circle cx="64" cy="16.5" r="1.9" fill="#4f5359" />
    </svg>`,
  },
  {
    id: 'blade-runner-2049',
    title: 'Blade Runner 2049',
    year: '2017',
    director: 'Denis Villeneuve',
    note: "K's Peugeot Spinner banking through dusty orange skies. One of the best looking and sounding sci-fi films ever made; watch it loud.",
    resumeLabel: 'resume patrol',
    ariaLabel: "K's Spinner from Blade Runner 2049. Click to open film note.",
    accentDark: '#d98245',
    accentLight: '#b35f24',
    cameoStyle: 'diagonal-down',
    svg: `<svg class="film-svg" data-sprite="blade-runner-2049" viewBox="0 0 86 24" width="72" height="20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="spinner-glow" x1="16" y1="19" x2="4" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e39652" stop-opacity="0.7" />
          <stop offset="100%" stop-color="#e39652" stop-opacity="0" />
        </linearGradient>
      </defs>
      <!-- Subtle thruster wash -->
      <polygon class="spinner-thruster" points="16,15.5 4,13.5 4,19.5 16,18.2" fill="url(#spinner-glow)" />
      <!-- Angular brutalist Spinner chassis -->
      <path class="spinner-hull" d="M13 17.5 L15 10.5 L28 6.8 L48 6.8 L60 11.2 L78 13.4 L80 16.4 L70 18.2 L16 18.2 Z" />
      <!-- Steep wedge canopy -->
      <path class="spinner-glass" d="M27 11.2 L32 8.0 L47 8.0 L56 11.5 Z" />
      <!-- Front hovering wheel pods -->
      <rect x="61" y="14.5" width="13" height="4.8" rx="1.6" class="spinner-pod" />
      <rect x="17" y="14.8" width="12" height="4.5" rx="1.5" class="spinner-pod" />
      <!-- Dusty Las Vegas orange trim & lights -->
      <rect x="28" y="12.6" width="26" height="1.5" rx="0.5" class="spinner-accent" />
      <rect x="76.5" y="13.8" width="3.2" height="1.8" rx="0.5" fill="#f3d6a4" />
      <rect x="13" y="13.5" width="2.2" height="2.6" rx="0.5" fill="#d96b45" />
    </svg>`,
  },
  {
    id: 'north-by-northwest',
    title: 'North by Northwest',
    year: '1959',
    director: 'Alfred Hitchcock',
    note: "That vintage crop-duster biplane from the cornfield sequence. Still one of the tightest, most entertaining thrillers ever shot.",
    resumeLabel: 'pull up',
    ariaLabel: 'Crop-duster biplane from North by Northwest. Click to open film note.',
    accentDark: '#d4a64e',
    accentLight: '#a67a22',
    cameoStyle: 'diagonal-down',
    svg: `<svg class="film-svg" data-sprite="north-by-northwest" viewBox="0 0 80 28" width="68" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Tail fin -->
      <path class="biplane-body" d="M8 14 L5 6.5 L12 6.5 L17 13 Z" />
      <!-- Fuselage -->
      <path class="biplane-body" d="M7 14.5 L64 11.8 L67 14.5 L64 17.6 L8 16.6 Z" />
      <!-- Upper & lower biplane wings + struts -->
      <rect x="33" y="5.5" width="24" height="2.8" rx="1.2" class="biplane-wing" />
      <rect x="35" y="17.2" width="20" height="2.6" rx="1.1" class="biplane-wing" />
      <line x1="39" y1="8.3" x2="39" y2="17.2" stroke="#1b1e22" stroke-width="1.2" />
      <line x1="50" y1="8.3" x2="50" y2="17.2" stroke="#1b1e22" stroke-width="1.2" />
      <!-- Open cockpit -->
      <path d="M26 13.5 C27 11 31 11 32 13.5 Z" fill="#1b1e22" />
      <!-- Landing gear -->
      <line x1="48" y1="19.5" x2="52" y2="23.5" stroke="#5f6368" stroke-width="1.2" />
      <circle cx="52.5" cy="24" r="2.4" fill="#141619" />
      <!-- Spinning nose propeller -->
      <rect x="66.5" y="12.6" width="2.4" height="3.8" rx="0.8" fill="#4f5359" />
      <line class="biplane-prop" x1="70.5" y1="6.5" x2="70.5" y2="22.5" stroke-width="1.8" stroke-linecap="round" />
    </svg>`,
  },
  {
    id: 'mad-max',
    title: 'Mad Max: Fury Road',
    year: '2015',
    director: 'George Miller',
    note: "Furiosa's War Rig charging across the wasteland. Pure kinetic visual storytelling for two straight hours; an absolute masterpiece.",
    resumeLabel: 'witness me',
    ariaLabel: 'The War Rig from Mad Max: Fury Road. Click to open film note.',
    accentDark: '#cf743d',
    accentLight: '#a9521e',
    cameoStyle: 'horizon-sprint',
    svg: `<svg class="film-svg" data-sprite="mad-max" viewBox="0 0 96 28" width="80" height="23" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="48" cy="24.5" rx="41" ry="1.8" fill="currentColor" opacity="0.22" />
      <!-- Armored tanker trailer -->
      <rect x="4" y="10.5" width="44" height="10.2" rx="3.2" class="rig-tank" />
      <line x1="15" y1="10.5" x2="15" y2="20.7" stroke="#181a1d" stroke-width="1.3" />
      <line x1="33" y1="10.5" x2="33" y2="20.7" stroke="#181a1d" stroke-width="1.3" />
      <!-- Rear turret cupola -->
      <rect x="8" y="6.8" width="9" height="4" rx="1" class="rig-cab" />
      <!-- Hitch -->
      <rect x="47" y="16.5" width="6" height="2.4" fill="#2a2d32" />
      <!-- Smokestacks behind cab -->
      <rect x="52.5" y="3.5" width="2.2" height="12" rx="0.6" fill="#5e6268" />
      <rect x="55.8" y="4.8" width="2.0" height="11" rx="0.6" fill="#4f5359" />
      <!-- Cab + long armored nose + spiked plow -->
      <path class="rig-cab" d="M52 20.8 L52 9.5 L66 9.5 L69 12.8 L84 13.5 L86 20.8 Z" />
      <rect x="58" y="11.2" width="7.5" height="3.6" rx="0.6" fill="#16181b" />
      <polygon points="86,15 93,21.5 85,21.5" fill="#4f5359" />
      <rect x="83.5" y="14.4" width="2.2" height="2.4" rx="0.5" fill="#f3d6a4" />
      <!-- Heavy desert tires -->
      <circle cx="14" cy="21.4" r="4.2" fill="#121417" />
      <circle cx="14" cy="21.4" r="1.8" fill="#5e6268" />
      <circle cx="37" cy="21.4" r="4.2" fill="#121417" />
      <circle cx="37" cy="21.4" r="1.8" fill="#5e6268" />
      <circle cx="59" cy="21.4" r="4.4" fill="#121417" />
      <circle cx="59" cy="21.4" r="1.9" fill="#5e6268" />
      <circle cx="77" cy="21.4" r="4.4" fill="#121417" />
      <circle cx="77" cy="21.4" r="1.9" fill="#5e6268" />
    </svg>`,
  },
  {
    id: 'isle-of-dogs',
    title: 'Isle of Dogs',
    year: '2018',
    director: 'Wes Anderson',
    note: "Chief trotting along (I'm a sucker for Wes Anderson's stop-motion craft). Dry humor, incredible animation, and way more heart than you expect.",
    resumeLabel: 'keep trotting',
    ariaLabel: 'Chief the dog from Isle of Dogs. Click to open film note.',
    accentDark: '#d98b5f',
    accentLight: '#b06338',
    cameoStyle: 'hop-cross',
    svg: `<svg class="film-svg" data-sprite="isle-of-dogs" viewBox="0 0 46 28" width="40" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Tail -->
      <path class="dog-stroke dog-tail" d="M9 12.5 Q4.5 9.2 5.8 6.2" stroke-width="2.3" stroke-linecap="round" />
      <!-- Far legs (each pivoting from its own hip/shoulder) -->
      <rect x="10.8" y="16" width="3.1" height="9.2" rx="1.4" class="dog-dim dog-leg-bl" />
      <rect x="26.4" y="16" width="3.1" height="9.2" rx="1.4" class="dog-dim dog-leg-fl" />
      <!-- Body -->
      <rect x="8.5" y="10.5" width="23" height="8.4" rx="4.2" class="dog-body" />
      <!-- Near legs (authentic diagonal quadruped trot) -->
      <rect x="13.6" y="16" width="3.1" height="9.2" rx="1.4" class="dog-body dog-leg-br" />
      <rect x="29.0" y="16" width="3.1" height="9.2" rx="1.4" class="dog-body dog-leg-fr" />
      <!-- Head, snout & perky ears -->
      <path class="dog-body" d="M29 12 L31.5 6.5 L39.5 7.5 L42.5 11.2 L41.5 14 L34 15 Z" />
      <polygon points="31.5,7 30,2.5 34.8,6.2" class="dog-dim" />
      <polygon points="34.2,6.8 35.5,2.5 37.5,6.8" class="dog-body" />
      <!-- Tiny red Trash Island ear tag -->
      <rect x="33.8" y="4.8" width="2.2" height="1.5" rx="0.4" fill="#d14d41" />
      <!-- Eye & nose -->
      <circle cx="37.2" cy="9.6" r="0.9" fill="#16181b" />
      <circle cx="42.1" cy="11.2" r="1.1" fill="#16181b" />
    </svg>`,
  },
  {
    id: 'the-matrix',
    title: 'The Matrix',
    year: '1999',
    director: 'Lana & Lilly Wachowski',
    note: "Follow the white rabbit. Still the cleanest blend of cyberpunk world-building, action choreography, and philosophy ever made.",
    resumeLabel: 'follow it',
    ariaLabel: 'The White Rabbit from The Matrix. Click to open film note.',
    accentDark: '#ecebe6',
    accentLight: '#2f7a4a',
    cameoStyle: 'hop-cross',
    svg: `<svg class="film-svg" data-sprite="the-matrix" viewBox="0 0 38 28" width="32" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Cotton tail -->
      <circle cx="7.5" cy="19.5" r="2.6" class="rabbit-body" />
      <!-- Compact crouched body -->
      <ellipse cx="16.5" cy="18.5" rx="8.8" ry="5.6" class="rabbit-body" />
      <!-- Back hind foot -->
      <ellipse cx="12.5" cy="23.4" rx="4.5" ry="2.0" class="rabbit-dim" />
      <!-- Front paws -->
      <ellipse cx="23.8" cy="23.2" rx="2.6" ry="1.8" class="rabbit-body" />
      <!-- Head -->
      <circle cx="25.5" cy="14.2" r="4.6" class="rabbit-body" />
      <!-- Tall alert ears -->
      <ellipse cx="23.0" cy="6.8" rx="1.9" ry="5.4" transform="rotate(-14 23 6.8)" class="rabbit-dim" />
      <ellipse cx="26.2" cy="6.4" rx="1.9" ry="5.4" transform="rotate(-4 26.2 6.4)" class="rabbit-body" />
      <!-- Subtle Matrix-green eye glint -->
      <circle cx="27.4" cy="13.5" r="0.95" fill="#93c993" />
    </svg>`,
  },
  {
    id: 'the-shining',
    title: 'The Shining',
    year: '1980',
    director: 'Stanley Kubrick',
    note: "Danny's Big Wheel cruising the Overlook corridors. Nobody builds slow, hypnotic dread quite like Kubrick.",
    resumeLabel: 'keep pedaling',
    ariaLabel: "Danny's tricycle from The Shining. Click to open film note.",
    accentDark: '#c9544d',
    accentLight: '#a93a34',
    cameoStyle: 'hop-cross',
    svg: `<svg class="film-svg" data-sprite="the-shining" viewBox="0 0 48 28" width="42" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Oversized Big-Wheel front tire -->
      <circle cx="36.5" cy="17.8" r="7.2" stroke="#16181b" stroke-width="3.2" fill="none" />
      <circle cx="36.5" cy="17.8" r="2.2" class="trike-accent" />
      <!-- Smaller rear wheel -->
      <circle cx="11.5" cy="21.0" r="4.0" fill="#16181b" />
      <circle cx="11.5" cy="21.0" r="1.6" fill="#7c8086" />
      <!-- Low-slung frame & seat -->
      <path d="M11 20 L21 15 L31 12.5 L36.5 17.8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="trike-frame" />
      <path d="M14 14.5 L21.5 14.5 L20 18.5 L12.5 18.5 Z" class="trike-seat" />
      <!-- High handlebars -->
      <line x1="36.5" y1="17.8" x2="31.5" y2="6.2" stroke-width="2.2" stroke-linecap="round" class="trike-frame" />
      <line x1="27.5" y1="6.4" x2="34.5" y2="5.6" stroke="#16181b" stroke-width="2.2" stroke-linecap="round" />
    </svg>`,
  },
  {
    id: 'fight-club',
    title: 'Fight Club',
    year: '1999',
    director: 'David Fincher',
    note: "A slippery pink bar of soap gliding across the grid. (First rule says I shouldn't even be writing this note.)",
    resumeLabel: 'keep sliding',
    ariaLabel: 'Pink bar of soap from Fight Club. Click to open film note.',
    accentDark: '#d48394',
    accentLight: '#b35569',
    cameoStyle: 'ricochet',
    svg: `<svg class="film-svg" data-sprite="fight-club" viewBox="0 0 42 24" width="36" height="20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="4" y="4.5" width="34" height="15" rx="5.5" class="soap-body" />
      <rect x="7.5" y="7.5" width="27" height="9" rx="3.2" stroke="rgba(255,255,255,0.28)" stroke-width="1.1" fill="none" />
      <line x1="12.5" y1="12" x2="29.5" y2="12" stroke="rgba(17,18,20,0.28)" stroke-width="1.6" stroke-linecap="round" />
    </svg>`,
  },
  {
    id: 'oldboy',
    title: 'Oldboy',
    year: '2003',
    director: 'Park Chan-wook',
    note: "Oh Dae-su's purple umbrella drifting through the rain. Park Chan-wook's framing and momentum are unmatched; go in blind if you haven't seen it.",
    resumeLabel: 'keep drifting',
    ariaLabel: 'Purple umbrella from Oldboy. Click to open film note.',
    accentDark: '#9b72b0',
    accentLight: '#764d8c',
    cameoStyle: 'rain-drift',
    svg: `<svg class="film-svg" data-sprite="oldboy" viewBox="0 0 36 30" width="31" height="26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Umbrella dome canopy -->
      <path class="umbrella-canopy" d="M4 15.5 C4 7.5 10.5 3.5 18 3.5 C25.5 3.5 32 7.5 32 15.5 Q27.5 13.4 23 15.5 Q18 13.4 13 15.5 Q8.5 13.4 4 15.5 Z" />
      <path d="M18 3.5 C15 8 13.5 11.5 13 15.5 M18 3.5 C21 8 22.5 11.5 23 15.5" stroke="rgba(17,18,20,0.3)" stroke-width="1" fill="none" />
      <!-- Tip & shaft + curved handle -->
      <line x1="18" y1="1.8" x2="18" y2="23.5" stroke-width="1.6" stroke-linecap="round" class="umbrella-shaft" />
      <path d="M18 23.5 C18 26.8 13.5 26.8 13.5 24" stroke-width="1.7" stroke-linecap="round" fill="none" class="umbrella-shaft" />
    </svg>`,
  },
  {
    id: 'dr-strangelove',
    title: 'Dr. Strangelove',
    year: '1964',
    director: 'Stanley Kubrick',
    note: "Major Kong's hat riding the bomb. Possibly the sharpest political satire ever put on screen, and still ridiculously funny sixty years later.",
    resumeLabel: 'ride on',
    ariaLabel: 'Bomb with cowboy hat from Dr. Strangelove. Click to open film note.',
    accentDark: '#c9a870',
    accentLight: '#96743c',
    cameoStyle: 'diagonal-down',
    svg: `<svg class="film-svg" data-sprite="dr-strangelove" viewBox="0 0 64 30" width="54" height="25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Tail fins -->
      <polygon class="bomb-fin" points="6,11 16,13 16,23 6,25" />
      <rect x="4" y="16.8" width="12" height="2.4" fill="#181a1d" />
      <!-- Bomb fuselage -->
      <path class="bomb-body" d="M14 13.5 L42 13.5 C51 13.5 58 15.5 60 18 C58 20.5 51 22.5 42 22.5 L14 22.5 Z" />
      <line x1="44" y1="13.7" x2="44" y2="22.3" stroke="#e3b35c" stroke-width="1.6" />
      <!-- Tiny Major Kong cowboy hat perched cleanly on top -->
      <path class="hat-body" d="M23 11.2 C25 6.8 28 5.8 30.5 7.4 C33 5.8 36 6.8 38 11.2 Z" />
      <path class="hat-brim" d="M19.5 11.0 Q30.5 13.6 41.5 11.0" stroke-width="2.1" stroke-linecap="round" fill="none" />
    </svg>`,
  },
];

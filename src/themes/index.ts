import type { MovieTheme, MovieThemeId } from '../types';
import { THEME_PATTERNS } from './patterns';

export const MOVIE_THEMES: MovieTheme[] = [
  {
    id: 'home-alone',
    title: 'Home Alone',
    year: 1990,
    tagline: 'Booby-trapped knitwear for unsupervised holiday geniuses',
    badgeColor: '#c82d2d',
    palettes: [
      {
        id: 'mccallister-red',
        name: 'McCallister Cranberry',
        base: '#9b1c22',
        trim: '#185432',
        stripe: '#f3e5c8',
        accent: '#e6b437',
        light: '#d93829',
      },
      {
        id: 'wet-bandit-pine',
        name: 'Booby-Trap Pine',
        base: '#194a30',
        trim: '#9b1c22',
        stripe: '#f5e8cc',
        accent: '#f08c2b',
        light: '#2e7d4f',
      },
      {
        id: 'plaza-gold',
        name: 'Plaza Suite Gold',
        base: '#2b314a',
        trim: '#b8252b',
        stripe: '#f7d87c',
        accent: '#ffffff',
        light: '#5a6388',
      },
    ],
    patterns: THEME_PATTERNS['home-alone'],
    decorations: [
      {
        id: 'paint-can',
        name: 'Swinging Paint Can',
        tagline: 'Sternum-seeking crimson bucket',
        icon: '🪣',
        defaultScale: 1.0,
        quip: 'Classic. Put two of those near the collar so nobody leans in for an awkward holiday hug.',
      },
      {
        id: 'hot-doorknob',
        name: 'Red-Hot Doorknob',
        tagline: 'Glowing M-branded brass',
        icon: '🔥',
        defaultScale: 0.95,
        quip: 'Careful, it is 800 degrees. Harry still has the "M" monogrammed on his palm.',
      },
      {
        id: 'tarantula',
        name: "Buzz's Tarantula",
        tagline: 'Fuzzy arachnid shoulder patch',
        icon: '🕷️',
        defaultScale: 0.95,
        quip: 'Put it right on the shoulder. Wait for the Marv-level high-pitched shriek.',
      },
      {
        id: 'micro-machines',
        name: 'Micro Machines',
        tagline: 'Slip-hazard toy car cluster',
        icon: '🏎️',
        defaultScale: 0.95,
        quip: 'Scatter those across the belly. Guaranteed comic wipeout on the living room rug.',
      },
      {
        id: 'cheese-pizza',
        name: 'Lovely Cheese Pizza',
        tagline: "Little Nero's hot slice",
        icon: '🍕',
        defaultScale: 1.0,
        quip: 'Finally, a snack you do not have to share with Buzz or Uncle Frank.',
      },
      {
        id: 'aftershave',
        name: 'Stinging Aftershave',
        tagline: 'Instant scream bottle',
        icon: '🧴',
        defaultScale: 0.95,
        quip: 'Smells like 1990 pine needles and poor impulse control. AAAAAAAAAAAAAAAAAAH!',
      },
    ],
    guide: {
      characterName: 'Kevin McCallister',
      roleTitle: 'Home Defense & Knitwear Strategist',
      intro:
        'Alright, listen up! My whole family flew to Paris again, so I am running the sweater battle plan. Follow my steps and make the Wet Bandits cry.',
      instructions: {
        needPattern:
          'Step 1: Pick a Character Knit Pattern on the left to weave across your chest or sleeves. My screaming face is obviously tactical.',
        needDecoration:
          'Step 2: Click a Home Alone Decoration on the right to drop booby traps onto the sweater, then drag them into ambush position.',
        readyToShine:
          'Step 3: Flip on Blinking Lights & Pom-Poms below, drag traps to fine-tune, or hit Download PNG before Buzz wakes up.',
      },
      onLightsOn:
        '400 volts of festive wiring on pure acrylic! Nothing says "stay off my lawn" like a fire-hazard jumper.',
      onLightsOff:
        'Lights out. Good idea—stealth mode while we wait for Harry and Marv.',
      onPomPomsOn:
        'Pom-poms deployed! Looks soft, hides three Micro Machines underneath.',
      onTinselOn:
        'Silver tinsel! Wait—is that tripwire? Even better.',
      onRandomize:
        'Look what you did, you little jerk... honestly, it is a masterpiece of tactical tackiness.',
      onExport:
        'Sweater blueprint saved! Stick it on the fridge next to the battle map.',
      roasts: [
        'Guys, I am eating junk and watching rubbish, and somehow THIS sweater is still the wildest thing in the house.',
        'Uncle Frank took one look at this cardigan and called it "cheap." That means we are winning.',
        'If Buzz sees this sweater, he is gonna feed it to his tarantula. Add more traps!',
        'Keep the change, ya filthy animal—and add one more swinging paint can on the left sleeve.',
        'I made my family disappear, and with these clashing yarn colors, your fashion sense just went with them.',
      ],
    },
  },
  {
    id: 'die-hard',
    title: 'Die Hard',
    year: 1988,
    tagline: 'Yippee-ki-yay knitwear for Nakatomi holiday parties',
    badgeColor: '#254a73',
    palettes: [
      {
        id: 'nakatomi-slate',
        name: 'Nakatomi Night',
        base: '#1f334a',
        trim: '#b8292f',
        stripe: '#e8edf2',
        accent: '#f0a629',
        light: '#355478',
      },
      {
        id: 'ho-ho-ho-red',
        name: 'Machine-Gun Red',
        base: '#8c1d23',
        trim: '#253445',
        stripe: '#f0ece1',
        accent: '#f5b83d',
        light: '#be343b',
      },
      {
        id: 'duct-tape-grey',
        name: 'Air-Duct Steel',
        base: '#475461',
        trim: '#8f2424',
        stripe: '#f7f4eb',
        accent: '#e89c31',
        light: '#697887',
      },
    ],
    patterns: THEME_PATTERNS['die-hard'],
    decorations: [
      {
        id: 'zippo-lighter',
        name: 'Zippo Lighter',
        tagline: 'Air-vent illumination',
        icon: '🔥',
        defaultScale: 0.95,
        quip: 'Careful holding an open flame near synthetic holiday fleece, pal.',
      },
      {
        id: 'walkie-talkie',
        name: 'Motorola Walkie',
        tagline: 'Channel 9 banter device',
        icon: '📻',
        defaultScale: 1.0,
        quip: 'Now you can trash-talk Hans Gruber straight from your ribcage.',
      },
      {
        id: 'duct-tape',
        name: 'Packing Tape Roll',
        tagline: 'Emergency shoulder holster',
        icon: '🧻',
        defaultScale: 0.95,
        quip: 'Best holiday gift wrap in Nakatomi Plaza. Holds an ugly sweater together too.',
      },
      {
        id: 'ho-ho-tag',
        name: 'HO-HO-HO Tag',
        tagline: 'Elevator greeting sign',
        icon: '🎅',
        defaultScale: 1.05,
        quip: 'Slap that right on the front so HR knows this IS a Christmas movie.',
      },
      {
        id: 'twinkie-pack',
        name: 'Twinkie Stash',
        tagline: 'Ingredients: sugar, water, joy',
        icon: '🥐',
        defaultScale: 0.95,
        quip: 'Al says they last a thousand years, just like this wool itch.',
      },
      {
        id: 'broken-glass',
        name: 'Nakatomi Glass',
        tagline: 'Sparkling floor hazard',
        icon: '💎',
        defaultScale: 0.9,
        quip: 'Put it near the hem so everyone remembers my poor barefoot toes.',
      },
    ],
    guide: {
      characterName: 'John McClane',
      roleTitle: 'Reluctant Office Party Stylist',
      intro:
        'Welcome to the party, pal. Yes, Die Hard is a Christmas movie, and yes, we are knitting a sweater about it. Follow my lead and keep your shoes on.',
      instructions: {
        needPattern:
          'Step 1: Pick a Character Knit Pattern from the left panel—air vent crawl, Hans dropping, whatever helps you survive the party.',
        needDecoration:
          'Step 2: Drop Nakatomi gear from the right panel onto the sweater. Drag patches wherever they hurt least.',
        readyToShine:
          'Step 3: Toggle Blinking Lights, Pom-Poms, or Tinsel below—or hit Download PNG before Argyle pulls the limo around.',
      },
      onLightsOn:
        'Great. Now Karl can spot my ugly sweater from three floors up. Worth it.',
      onLightsOff:
        'Smart. Cut the power to the building, keep the cardigan stealthy.',
      onPomPomsOn:
        'Fuzzy pom-poms? Sure, nothing intimidates international jewel thieves like yarn balls.',
      onTinselOn:
        'Tinsel! Looks just like Detonator C-4 wiring if you squint.',
      onRandomize:
        'Yippee-ki-yay! That sweater looks like an exploded Christmas tree in a skyscraper stairwell.',
      onExport:
        'Saved! Send that straight to Holly—she will totally forgive me for missing the flight.',
      roasts: [
        'Come out to the coast, they said. Wear a tasteful holiday sweater, they said.',
        'Do I really look like a guy who wears pom-poms? Do not answer that, Al.',
        'Hans had a bespoke Savile Row suit. You have THIS. Honestly, you win.',
        'Nine million terrorists in the world and I gotta knit a sweater with one who puts Twinkies on the collar.',
        'If this counts as business casual at Nakatomi, Ellis is gonna be furious.',
      ],
    },
  },
  {
    id: 'grinch',
    title: 'The Grinch',
    year: 2000,
    tagline: 'Mean, green, three-sizes-too-small holiday couture',
    badgeColor: '#2d8a3e',
    palettes: [
      {
        id: 'whoville-acid',
        name: 'Mean One Acid Green',
        base: '#2b7a38',
        trim: '#b8252b',
        stripe: '#f7f0d4',
        accent: '#9be034',
        light: '#47a64d',
      },
      {
        id: 'crumpit-santa',
        name: 'Bootleg Santa Crimson',
        base: '#a31f24',
        trim: '#f2ece1',
        stripe: '#70cc37',
        accent: '#f5d247',
        light: '#d1363c',
      },
      {
        id: 'cave-midnight',
        name: 'Mount Crumpit Cave',
        base: '#242f3d',
        trim: '#5bb833',
        stripe: '#e8e2cf',
        accent: '#e64242',
        light: '#3e5269',
      },
    ],
    patterns: THEME_PATTERNS.grinch,
    decorations: [
      {
        id: 'single-antler',
        name: "Max's Antler",
        tagline: 'Red-ribboned branch horn',
        icon: '🦌',
        defaultScale: 1.0,
        quip: 'One antler is plenty. Two would be blatant reindeer copyright.',
      },
      {
        id: 'stolen-tree',
        name: 'Chimney-Stuffed Tree',
        tagline: 'Upside-down Whoville fir',
        icon: '🎄',
        defaultScale: 1.0,
        quip: 'Shove it right up the collar! Leave not even a crumb for a mouse.',
      },
      {
        id: 'heart-meter',
        name: 'Heart Size Gauge',
        tagline: 'Caution: 3x enlargement',
        icon: '💚',
        defaultScale: 0.95,
        quip: 'Keep that needle in the red zone—if I start feeling warm and fuzzy, I am suing.',
      },
      {
        id: 'roast-beast',
        name: 'Roast Beast Platter',
        tagline: 'Confiscated banquet centerpiece',
        icon: '🍖',
        defaultScale: 0.95,
        quip: 'If I cannot eat it alone in my cave, I am gluing it directly onto my sweater.',
      },
      {
        id: 'stink-ornament',
        name: 'Stink Stank Stunk',
        tagline: 'Lime-green glitter bauble',
        icon: '🟢',
        defaultScale: 0.95,
        quip: 'Three words that describe both my mood and your color palette.',
      },
      {
        id: 'who-pudding',
        name: 'Who-Hash Can',
        tagline: 'Questionable canned feast',
        icon: '🥫',
        defaultScale: 0.95,
        quip: 'Tastes like fermented peppermint and regret. Pairs well with wool.',
      },
    ],
    guide: {
      characterName: 'The Grinch',
      roleTitle: 'Chief Holiday Saboteur & Knit Critic',
      intro:
        'Ugh, fine. You dragged me down from Mount Crumpit for THIS? Look, if we have to make an ugly sweater, let us make it truly offensive to Whoville.',
      instructions: {
        needPattern:
          'Step 1: Add a Character Knit Pattern from the left—my radiant green mug, obviously, or Max if you must.',
        needDecoration:
          'Step 2: Toss stolen Whoville decorations onto the sweater from the right panel, then drag them crooked.',
        readyToShine:
          'Step 3: Turn on the blinking noise-lights or pom-poms below if you want to blind the Whos, then Download PNG.',
      },
      onLightsOn:
        'Noise, noise, NOISE—and now it blinks in 400 lumens?! My retinas are filing a complaint.',
      onLightsOff:
        'Sweet, merciful darkness. Finally.',
      onPomPomsOn:
        'Fluffy little pom-poms? What is next, caroling?! Actually, fine, they match my fur.',
      onTinselOn:
        'I hate tinsel. I despise tinsel. Put three more rows on the sleeves.',
      onRandomize:
        'It is hideous. It is garish. It is an affront to holiday cheer. I think my heart just grew a millimeter.',
      onExport:
        'Download complete. Now wear it to Whoville and ruin Mayor Maywho’s brunch.',
      roasts: [
        '6:30, dinner with me—I cannot cancel that again, especially not while wearing THIS.',
        'I would not touch this sweater with a thirty-nine-and-a-half foot knitting needle!',
        'Am I just eating glass wool because I am bored? Yes. Add another ornament.',
        'Cindy Lou Who thinks it is "charming." Quick, add more lime green!',
        'Hate, hate, hate. Double hate. LOATHE entirely. ...Okay, maybe keep the Max patch.',
      ],
    },
  },
  {
    id: 'the-holiday',
    title: 'The Holiday',
    year: 2006,
    tagline: 'Cozy Surrey cottagecore meets dramatic LA wine-night chaos',
    badgeColor: '#9c424c',
    palettes: [
      {
        id: 'rosehill-cream',
        name: 'Rosehill Oatmeal',
        base: '#7a2e3a',
        trim: '#dfd3be',
        stripe: '#2d5744',
        accent: '#e8b654',
        light: '#a14352',
      },
      {
        id: 'surrey-moss',
        name: 'Surrey Tweed Moss',
        base: '#335243',
        trim: '#b8424d',
        stripe: '#f5ebd8',
        accent: '#d9a441',
        light: '#4d7561',
      },
      {
        id: 'beverly-sky',
        name: 'Beverly Hills Navy',
        base: '#253959',
        trim: '#c95f66',
        stripe: '#f7f1e5',
        accent: '#f0c45d',
        light: '#3c5782',
      },
    ],
    patterns: THEME_PATTERNS['the-holiday'],
    decorations: [
      {
        id: 'napkin-patch',
        name: 'Mr. Napkin Head',
        tagline: 'Jude Law cloth-and-shades icon',
        icon: '🕶️',
        defaultScale: 1.0,
        quip: 'Instant ten out of ten. Literally the peak of British cinema.',
      },
      {
        id: 'cottage-key',
        name: 'Rosehill Key',
        tagline: 'Brass key + snowy ribbon',
        icon: '🗝️',
        defaultScale: 0.95,
        quip: 'Warning: this key unlocks a cottage with steep stairs and zero central heating.',
      },
      {
        id: 'wine-glass',
        name: 'Solo Pinot Glass',
        tagline: 'Healthy coping mechanism',
        icon: '🍷',
        defaultScale: 0.95,
        quip: 'One glass for each hour spent crying over a movie trailer deadline.',
      },
      {
        id: 'pasta-bowl',
        name: 'Comfort Fettuccine',
        tagline: 'Carb-loaded sweater fuel',
        icon: '🍝',
        defaultScale: 0.95,
        quip: 'Pair directly with an oversized cardigan and zero regrets.',
      },
      {
        id: 'film-reel',
        name: 'Trailer Edit Reel',
        tagline: 'Dramatic movie-voiceover kit',
        icon: '🎞️',
        defaultScale: 0.95,
        quip: '"IN A WORLD where someone glued a film reel to wool..."',
      },
      {
        id: 'golden-statue',
        name: 'Gumption Trophy',
        tagline: "Arthur Abbott's seal of approval",
        icon: '🏆',
        defaultScale: 1.0,
        quip: 'Remember, you are the leading lady of your own terribly knitted sweater.',
      },
    ],
    guide: {
      characterName: 'Amanda Woods',
      roleTitle: 'Trailer Editor & Reluctant Cottagecore Convert',
      intro:
        'Okay, hi—I just impulse-booked a house swap to England, I cannot cry, and I have 48 hours to cut this sweater trailer. Let us make it iconic.',
      instructions: {
        needPattern:
          'Step 1: Pick a Character Knit Pattern on the left. Start with Mr. Napkin Head or Rosehill Cottage to set the montage.',
        needDecoration:
          'Step 2: Add Movie Decorations from the right panel—wine, pasta, cottage keys—and drag them onto the sweater.',
        readyToShine:
          'Step 3: Toggle fairy lights and pom-poms for peak Surrey coziness, then Download PNG before Graham knocks on the door!',
      },
      onLightsOn:
        'Ooh, fairy lights! Very Nancy Meyers kitchen lighting. My skin looks incredible in this glow.',
      onLightsOff:
        'Moody dark mode. Cue the poignant Hans Zimmer piano score.',
      onPomPomsOn:
        'Pom-poms! Honestly, they feel like the visual equivalent of a warm cashmere hug.',
      onTinselOn:
        'A little Hollywood sparkle over English wool! Contrast is everything in editing.',
      onRandomize:
        'IN A WORLD... of wildly clashing yarn, one woman dared to combine Mr. Napkin Head with fettuccine.',
      onExport:
        'Exported! Looks better than any movie poster I cut this year.',
      roasts: [
        'I have not cried since 1992, unless you count looking at how cute this Mr. Napkin Head patch is.',
        'I brought four cashmere coats to Surrey and somehow you dressed me in THIS. I respect the audacity.',
        'Severe, deeply flawed, slightly tipsy on Pinot—wait, am I describing me or this sweater?',
        'If Iris saw this in my Los Angeles closet, she would politely smile and book a flight home.',
        'Needs more gumption! And maybe another glass of red wine on the right sleeve.',
      ],
    },
  },
  {
    id: 'love-actually',
    title: 'Love Actually',
    year: 2003,
    tagline: 'Cue cards, airport tears, and aging-rockstar knitwear',
    badgeColor: '#a82247',
    palettes: [
      {
        id: 'heathrow-crimson',
        name: 'Heathrow Velvet',
        base: '#8f1b3c',
        trim: '#1f2838',
        stripe: '#f9f1e6',
        accent: '#f2c144',
        light: '#b82e54',
      },
      {
        id: 'downing-street',
        name: '10 Downing Navy',
        base: '#1f2b47',
        trim: '#b8253f',
        stripe: '#f4efe6',
        accent: '#e8b948',
        light: '#374b75',
      },
      {
        id: 'billy-glam',
        name: 'Billy Mack Plum',
        base: '#54235e',
        trim: '#d4354f',
        stripe: '#faeacc',
        accent: '#f5d04c',
        light: '#783685',
      },
    ],
    patterns: THEME_PATTERNS['love-actually'],
    decorations: [
      {
        id: 'cue-card-prop',
        name: 'Giant Cue Card',
        tagline: 'Click on sweater to cycle text!',
        icon: '🪧',
        defaultScale: 1.05,
        quip: 'Ah, silent romance by Sharpie marker. Click the card on the sweater to flip through messages!',
      },
      {
        id: 'gold-cd',
        name: 'Christmas #1 Single',
        tagline: 'Billy Mack platinum disc',
        icon: '💿',
        defaultScale: 0.95,
        quip: 'Buy my single! And if this sweater hits #1, I am wearing ONLY the pom-poms on telly.',
      },
      {
        id: 'lobster-pin',
        name: 'Nativity Lobster',
        tagline: 'Biblically accurate crustacean',
        icon: '🦞',
        defaultScale: 0.95,
        quip: 'There was more than one lobster present at the birth of Jesus, darling. Put three on.',
      },
      {
        id: 'cinnamon-box',
        name: 'Cinnamon Gift Box',
        tagline: '15-minute Rowan wrap job',
        icon: '🎁',
        defaultScale: 0.95,
        quip: 'Wait—did you dip that gift box in dried lavender and cinnamon sticks? Worth every agonizing minute.',
      },
      {
        id: 'arrivals-heart',
        name: 'Heathrow Arrivals',
        tagline: 'Love is actually all around',
        icon: '✈️',
        defaultScale: 0.95,
        quip: 'Cue the acoustic guitar and people hugging strangers at Terminal 3!',
      },
      {
        id: 'sparkle-mic',
        name: 'Glam Microphone',
        tagline: 'I feel it in my fingers...',
        icon: '🎤',
        defaultScale: 0.95,
        quip: 'Singing "Christmas Is All Around" directly into your sternum. Pure rock and roll.',
      },
    ],
    guide: {
      characterName: 'Billy Mack',
      roleTitle: 'Washed-Up Rockstar & Brutal Style Guru',
      intro:
        'Right, listen up, you gorgeous little disaster. We are crafting a festive jumper so shamelessly tacky it will beat Blue to Christmas Number One.',
      instructions: {
        needPattern:
          'Step 1: Choose a Character Knit Pattern on the left. Put my handsome mug or a Nativity lobster across the chest!',
        needDecoration:
          'Step 2: Drop Love Actually Decorations from the right panel onto your jumper. Tip: click a placed Cue Card to flip its message!',
        readyToShine:
          'Step 3: Crank up the Blinking Lights & Pom-Poms below, rearrange your chaos, then Download PNG!',
      },
      onLightsOn:
        'I feel it in my fingers, I feel it in my toes—220 volts of static shock is all around me!',
      onLightsOff:
        'Turning off the stage lights? What is this, an acoustic ballad?',
      onPomPomsOn:
        'Big fuzzy pom-poms! Joe hates them, which means I love them unconditionally.',
      onTinselOn:
        'More glitter! More tinsel! Make it look like Elton John sneezed on a reindeer!',
      onRandomize:
        'Solid-gold rubbish, darling! I would wear that to Elton John’s Christmas party—and nothing else!',
      onExport:
        'Saved! Now go stand outside someone’s flat with a boombox and show it off.',
      roasts: [
        'Hiya kids. Here is an important message from your Uncle Billy: do not buy drugs. Become a pop star, and knit ugly jumpers for free!',
        'Let us be honest, this sweater is complete tripe—and yet, somehow, I cannot stop staring at it.',
        'Joe says this design has "nine disconnected subplots and zero restraint." Exactly like the film, baby!',
        'Ant or Dec? Neither. Put another red lobster on the left shoulder!',
        'Tell the Prime Minister to stop dancing on the stairs and admire this absolute knitwear crime.',
      ],
    },
  },
];

export function getThemeById(id: MovieThemeId | null): MovieTheme | null {
  if (!id) return null;
  return MOVIE_THEMES.find((t) => t.id === id) ?? null;
}

import type { CharacterPattern, MovieThemeId } from '../types';

export const THEME_PATTERNS: Record<MovieThemeId, CharacterPattern[]> = {
  'home-alone': [
    {
      id: 'kevin-scream',
      name: 'Kevin Scream',
      subtitle: 'Hands-on-cheeks classic',
      colors: {
        '1': '#f5cba7', // skin
        '2': '#f4d03f', // blonde hair
        '3': '#1b2631', // eyes/mouth
        '4': '#c0392b', // red sweater
      },
      grid: [
        '....222222....',
        '...22222222...',
        '...21111112...',
        '...11311311...',
        '...11111111...',
        '..1113333111..',
        '..1113333111..',
        '..1111331111..',
        '...11111111...',
        '...44444444...',
        '..4444444444..',
        '..4444444444..',
      ],
      quip: 'Ah yes, my iconic "forgot the toothbrush" face. Guaranteed to repel burglars and relatives.',
    },
    {
      id: 'wet-bandits',
      name: 'Wet Bandits',
      subtitle: 'Harry & Marv knit duo',
      colors: {
        '1': '#f0c4a0', // skin
        '2': '#2c3e50', // Harry beanie
        '3': '#7f8c8d', // Marv wild hair
        '4': '#1b2631', // coats/eyes
      },
      grid: [
        '..2222..3333..',
        '.222222.33333.',
        '.211112.31113.',
        '.141141.14141.',
        '.111111.11111.',
        '.114411.14441.',
        '..1111...111..',
        '.444444.44444.',
        '.442244.44344.',
        '.444444.44444.',
        '.444444.44444.',
        '..4..4...4..4.',
      ],
      quip: 'Look at those two clowns. Knit them tight so they do not flood your sleeves.',
    },
    {
      id: 'little-neros',
      name: "Little Nero's",
      subtitle: 'Cheesy pizza & delivery car',
      colors: {
        '1': '#e74c3c', // red car/pepperoni
        '2': '#f7dc6f', // cheese
        '3': '#d4ac0d', // crust
        '4': '#ecf0f1', // box/lights
      },
      grid: [
        '.....3333.....',
        '....322223....',
        '...32122123...',
        '..3222122223..',
        '.333333333333.',
        '..............',
        '...11111111...',
        '..1144444411..',
        '.111111111111.',
        '.411111111114.',
        '..44......44..',
        '..............',
      ],
      quip: 'A lovely cheese pizza, just for me. Leave the change on the collar, ya filthy animal.',
    },
    {
      id: 'pigeon-lady',
      name: 'Central Park Doves',
      subtitle: 'Turtledoves & park snow',
      colors: {
        '1': '#ecf0f1', // dove white
        '2': '#bdc3c7', // wing shadow
        '3': '#f39c12', // beak
        '4': '#2e86c1', // winter sky accent
      },
      grid: [
        '....4....4....',
        '..11..........',
        '.1113......11.',
        '..1111....1113',
        '...1221..1111.',
        '..11222111221.',
        '..11111112221.',
        '...1111..1111.',
        '....11....11..',
        '..3..3....3.3.',
        '....4....4....',
        '..............',
      ],
      quip: 'Two turtle doves for friendship. Way warmer than sleeping in Carnegie Hall.',
    },
    {
      id: 'fuller-pepsi',
      name: "Fuller's Pepsi",
      subtitle: 'Glasses & midnight soda',
      colors: {
        '1': '#f5cba7', // face
        '2': '#1b2631', // glasses/hair
        '3': '#2980b9', // pepsi blue
        '4': '#e74c3c', // pepsi red/white
      },
      grid: [
        '...222222.....',
        '..21111112....',
        '..22211222.333',
        '..21211212.444',
        '..11111111.333',
        '...112211..434',
        '....1111...333',
        '..3333333..333',
        '..3344333..333',
        '..3333333.....',
        '..............',
        '..............',
      ],
      quip: 'Go easy on the Pepsi patterns, Fuller. Nobody wants an emergency dry-cleaning bill.',
    },
  ],

  'die-hard': [
    {
      id: 'air-vent',
      name: 'Air Vent Crawl',
      subtitle: 'McClane + Zippo in the duct',
      colors: {
        '1': '#95a5a6', // metal duct
        '2': '#f5cba7', // skin
        '3': '#ecf0f1', // tank top
        '4': '#f39c12', // lighter flame
      },
      grid: [
        '11111111111111',
        '1............1',
        '1......4.....1',
        '1..22.44.....1',
        '1.2222.2.....1',
        '1.3333322....1',
        '1.33333......1',
        '1..11111.....1',
        '11111111111111',
        '..............',
        '...4......4...',
        '..............',
      ],
      quip: 'Come out to the coast, knit a sweater, have a few laughs. Tight squeeze on the chest band.',
    },
    {
      id: 'hans-falling',
      name: 'Hans Gruber Drop',
      subtitle: 'Slow-motion plaza plummet',
      colors: {
        '1': '#34495e', // suit
        '2': '#f5cba7', // face/hands
        '3': '#9b59b6', // tie/flair
        '4': '#f1c40f', // watch/window sparks
      },
      grid: [
        '4............4',
        '..2........2..',
        '...1......1...',
        '....1.22.1....',
        '....113311....',
        '.....1111.....',
        '....11..11....',
        '...11....11...',
        '..2........2..',
        '......4.......',
        '..4........4..',
        '..............',
      ],
      quip: 'Happy trails, Hans. Put him upside down if you really want to ruin the board meeting.',
    },
    {
      id: 'barefoot-prints',
      name: 'Barefoot Glass Trail',
      subtitle: 'Bloody footprints & shards',
      colors: {
        '1': '#c0392b', // crimson footprint
        '2': '#aed6f1', // glass shard
        '3': '#ecf0f1', // sparkle
        '4': '#7f8c8d', // floor line
      },
      grid: [
        '..11......2...',
        '.1111....232..',
        '.1111.....2...',
        '..11...11.....',
        '..11..1111....',
        '......1111....',
        '.2.....11.....',
        '232....11...2.',
        '.2.........232',
        '44444444444444',
        '..............',
        '..............',
      ],
      quip: 'Who needs wool socks when you can knit broken glass straight into your ribcage?',
    },
    {
      id: 'al-twinkies',
      name: 'Sgt. Al & Twinkies',
      subtitle: 'LAPD badge & snack stash',
      colors: {
        '1': '#2e4053', // police uniform
        '2': '#8d5524', // Al skin
        '3': '#f4d03f', // twinkie gold
        '4': '#ecf0f1', // cream filling / badge
      },
      grid: [
        '...111111.....',
        '..11144111....',
        '...222222.....',
        '..24222242....',
        '..22244222....',
        '...222222.....',
        '..11141111....',
        '..11111111.333',
        '..11111111.343',
        '...........333',
        '..............',
        '..............',
      ],
      quip: 'Al says they are for his pregnant wife. Sure they are, pal. Knit two rows.',
    },
    {
      id: 'nakatomi-tower',
      name: 'Nakatomi Tower',
      subtitle: 'Skyscraper + chopper lights',
      colors: {
        '1': '#5d6d7e', // tower steel
        '2': '#f9e79f', // lit office windows
        '3': '#e74c3c', // roof explosion
        '4': '#f39c12', // fire glow
      },
      grid: [
        '.....343......',
        '....34343.....',
        '....11111.....',
        '...1212121....',
        '...1111111....',
        '...1214121....',
        '...1111111....',
        '...1212121....',
        '...1111111....',
        '..112111211...',
        '..111111111...',
        '..111111111...',
      ],
      quip: 'Nothing says "festive office party" like a burning 35-story skyscraper across your torso.',
    },
  ],

  grinch: [
    {
      id: 'grinch-smirk',
      name: 'The Grinch Smirk',
      subtitle: 'Mean green & yellow eyes',
      colors: {
        '1': '#76d73c', // grinch green
        '2': '#239b56', // dark green tuft
        '3': '#f4d03f', // yellow eyes
        '4': '#c0392b', // Santa hat/tongue
      },
      grid: [
        '.....4444.....',
        '....444444....',
        '...22222222...',
        '...11111111...',
        '..1233113321..',
        '..1133113311..',
        '..1111221111..',
        '..1211111121..',
        '...12222221...',
        '....111111....',
        '...44444444...',
        '..............',
      ],
      quip: 'Look at that jawline. Truly the only face worthy of cheap acrylic yarn.',
    },
    {
      id: 'max-antler',
      name: 'Max the Reindeer',
      subtitle: 'Loyal pup + single antler',
      colors: {
        '1': '#a06a3b', // brown fur
        '2': '#c0392b', // red ribbon/nose
        '3': '#d4ac0d', // wooden antler
        '4': '#1b2631', // eyes/ears
      },
      grid: [
        '.....3..3.....',
        '......33......',
        '.....3.3......',
        '.....222......',
        '....11111.....',
        '...4141414....',
        '...4111114....',
        '....11211.....',
        '...1111111....',
        '...1111111....',
        '...11...11....',
        '..............',
      ],
      quip: 'Max looks miserable. Good. Misery builds character and sweater density.',
    },
    {
      id: 'cindy-lou',
      name: 'Cindy Lou Who',
      subtitle: 'Towering hair & pink bow',
      colors: {
        '1': '#f5cba7', // skin
        '2': '#f9e79f', // blonde updo
        '3': '#ff6f91', // bow/dress
        '4': '#1b2631', // eyes
      },
      grid: [
        '......33......',
        '.....3223.....',
        '.....2222.....',
        '....222222....',
        '...22111122...',
        '...11411411...',
        '...11111111...',
        '....113311....',
        '...33333333...',
        '..3333333333..',
        '....11..11....',
        '..............',
      ],
      quip: 'Ugh, Cindy Lou Who?! Keep her far away from my stolen roast beast!',
    },
    {
      id: 'growing-heart',
      name: 'Three-Sizes Heart',
      subtitle: 'Heart meter from tiny to HUGE',
      colors: {
        '1': '#e74c3c', // red heart
        '2': '#ff8fa3', // highlight
        '3': '#f4d03f', // burst rays
        '4': '#76d73c', // grinch green outline
      },
      grid: [
        '......3.......',
        '..3..11.11..3.',
        '....1211111...',
        '...121111111..',
        '3..111111111.3',
        '...111111111..',
        '....1111111...',
        '.....11111....',
        '..3...111...3.',
        '.......1......',
        '..............',
        '..............',
      ],
      quip: 'Whoa, whoa, dial back the cardiac optimism! Two sizes too small was plenty!',
    },
    {
      id: 'mount-crumpit',
      name: 'Mount Crumpit Sleigh',
      subtitle: 'Overstuffed sack of loot',
      colors: {
        '1': '#c0392b', // red sleigh
        '2': '#27ae60', // stolen tree/wreath
        '3': '#d4ac0d', // runners/bells
        '4': '#ecf0f1', // snow
      },
      grid: [
        '....22........',
        '...2222.111...',
        '..2222211311..',
        '...111111111..',
        '..1111111111..',
        '..11111111111.',
        '..33333333333.',
        '....3.....3...',
        '.333333333333.',
        '44444444444444',
        '..............',
        '..............',
      ],
      quip: 'Now THAT is a respectable haul of confiscated tinsel and noise-makers.',
    },
  ],

  'the-holiday': [
    {
      id: 'napkin-head',
      name: 'Mr. Napkin Head',
      subtitle: 'Graham in napkin + shades',
      colors: {
        '1': '#fdfefe', // white napkin
        '2': '#1b2631', // sunglasses
        '3': '#f5cba7', // chin/smile
        '4': '#d98880', // cozy rose background
      },
      grid: [
        '....111111....',
        '...11111111...',
        '..1111111111..',
        '..1222112221..',
        '..1222222221..',
        '..1111111111..',
        '..11.3333.11..',
        '..1..3443..1..',
        '.....3333.....',
        '....444444....',
        '...44444444...',
        '..............',
      ],
      quip: 'Mr. Napkin Head! Honestly, Jude Law with cloth on his face is still better dressed than most of LA.',
    },
    {
      id: 'rosehill-cottage',
      name: 'Rosehill Cottage',
      subtitle: 'Snowy English stone hideaway',
      colors: {
        '1': '#ecf0f1', // snow roof
        '2': '#d5c4a1', // stone cottage
        '3': '#f39c12', // warm glowing windows
        '4': '#c0392b', // chimney/door
      },
      grid: [
        '........44....',
        '....111144....',
        '...11111111...',
        '..1111111111..',
        '.111111111111.',
        '..2233223322..',
        '..2233223322..',
        '..2222442222..',
        '..2222442222..',
        '.111111111111.',
        '..............',
        '..............',
      ],
      quip: 'Cute! Just warning you, there is zero Wi-Fi and the bathtub takes forty minutes to fill.',
    },
    {
      id: 'graham-glasses',
      name: 'Surrey Bookshop',
      subtitle: 'Tortoise glasses & knitwear',
      colors: {
        '1': '#6e2c00', // tortoise frames
        '2': '#aed6f1', // lens glint
        '3': '#7b241c', // book cover
        '4': '#f9e79f', // book pages
      },
      grid: [
        '..............',
        '.11111..11111.',
        '11221111112211',
        '112111..112111',
        '.1111....1111.',
        '..............',
        '...33333333...',
        '...34444443...',
        '...34444443...',
        '...33333333...',
        '..............',
        '..............',
      ],
      quip: 'Very literary. Put this on and suddenly a handsome British publisher wants to cry in your kitchen.',
    },
    {
      id: 'arthur-gumption',
      name: "Arthur's Oscar",
      subtitle: 'Golden Hollywood gumption',
      colors: {
        '1': '#f4d03f', // gold statue
        '2': '#d4ac0d', // gold shadow
        '3': '#1b2631', // tuxedo / base
        '4': '#e74c3c', // red carpet
      },
      grid: [
        '.....111......',
        '....11211.....',
        '.....111......',
        '....11111.....',
        '...1112111....',
        '....11211.....',
        '.....111......',
        '.....121......',
        '....33333.....',
        '...3333333....',
        '..4444444444..',
        '..............',
      ],
      quip: 'Arthur Abbott says you have gumption, kid. Though this knit pattern deserves Best Supporting Chaos.',
    },
    {
      id: 'wine-fettuccine',
      name: 'Solo Carb Night',
      subtitle: 'Red wine & pasta bowl',
      colors: {
        '1': '#7b241c', // wine
        '2': '#ecf0f1', // glass/bowl
        '3': '#f7dc6f', // pasta
        '4': '#27ae60', // herb garnish
      },
      grid: [
        '.2222.........',
        '.2112....4....',
        '.2112...333...',
        '..22...33333..',
        '...2..2222222.',
        '...2...22222..',
        '..222...222...',
        '..............',
        '....1....1....',
        '..............',
        '..............',
        '..............',
      ],
      quip: 'Dinner for one in a mansion with heated floors? That is honestly the best scene in the movie.',
    },
  ],

  'love-actually': [
    {
      id: 'cue-cards',
      name: 'Cue Cards at Door',
      subtitle: 'Beanie, boombox & giant card',
      colors: {
        '1': '#ecf0f1', // cue card white
        '2': '#1b2631', // marker/beanie
        '3': '#f5cba7', // face
        '4': '#e74c3c', // heart
      },
      grid: [
        '..222.........',
        '.22222........',
        '.33333..111111',
        '.32323..114411',
        '..333...144441',
        '.22222..114411',
        '.22222..111111',
        '.22222..112211',
        '.22222..111111',
        '..2.2.........',
        '..............',
        '..............',
      ],
      quip: 'Ah, silent-night posterboard stalking. Bold fashion choice, darling.',
    },
    {
      id: 'pm-dance',
      name: 'PM Staircase Boogie',
      subtitle: 'Hugh Grant busting moves',
      colors: {
        '1': '#1b2631', // dark suit
        '2': '#f5cba7', // face/hands
        '3': '#c0392b', // red tie/carpet
        '4': '#f9e79f', // spotlight
      },
      grid: [
        '.....111......',
        '....12221.....',
        '.....222......',
        '..2.11311..2..',
        '...11131111...',
        '....11111.....',
        '....11.11.....',
        '...11...11....',
        '..11.....11...',
        '.333333333333.',
        '..............',
        '..............',
      ],
      quip: 'Jump! For my love! Honestly, the Prime Minister dances better than my backing band.',
    },
    {
      id: 'billy-mack',
      name: 'Billy Mack Mic',
      subtitle: 'Christmas Is All Around',
      colors: {
        '1': '#d5dbdb', // rockstar hair
        '2': '#f5cba7', // face
        '3': '#8e44ad', // glam velvet suit
        '4': '#f4d03f', // gold mic
      },
      grid: [
        '...111111.....',
        '..11111111....',
        '..12222221....',
        '...212212...4.',
        '...222222..44.',
        '....2332...1..',
        '..3333333..1..',
        '.333344333.1..',
        '.333333333.1..',
        '..333..333....',
        '..............',
        '..............',
      ],
      quip: 'Now we are talking! Put my handsome face right across the chest, you gorgeous creature!',
    },
    {
      id: 'octopus-kid',
      name: 'Octopus Costume',
      subtitle: '8-legged Nativity wildcard',
      colors: {
        '1': '#5b2c6f', // purple octopus
        '2': '#a569bd', // spots
        '3': '#f5cba7', // kid face
        '4': '#1b2631', // eyes
      },
      grid: [
        '....111111....',
        '...11211211...',
        '..1113333111..',
        '..1134334311..',
        '..1113333111..',
        '...11111111...',
        '.1..11..11..1.',
        '11.11.11.11.11',
        '1..1..11..1..1',
        '..............',
        '..............',
        '..............',
      ],
      quip: 'Eight tentacles at Bethlehem. Historically dubious, aesthetically magnificent.',
    },
    {
      id: 'lobster-kid',
      name: 'Nativity Lobster',
      subtitle: 'First/second/third lobster',
      colors: {
        '1': '#e74c3c', // lobster red
        '2': '#c0392b', // claws
        '3': '#f5cba7', // kid face
        '4': '#f4d03f', // star of Bethlehem
      },
      grid: [
        '.22........22.',
        '222..1111..222',
        '.2..133331..2.',
        '...13433431...',
        '....133331....',
        '....111111....',
        '...11111111...',
        '....111111....',
        '...11.11.11...',
        '..22..11..22..',
        '......4.......',
        '..............',
      ],
      quip: 'Yes! There was more than one lobster present at the birth of Jesus, and now there are twelve on your jumper.',
    },
  ],
};

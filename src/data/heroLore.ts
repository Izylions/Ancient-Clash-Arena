export interface HeroLoreEntry {
  realm: string;
  quote: string;
  bio: string;
  backdropTint: string;
  accentGlow: string;
}

export const HERO_LORE: Record<string, HeroLoreEntry> = {
  melee_creep: {
    realm: 'Radiant Safe Lane',
    quote: '"Hold the lane formation! Not one step back from the tower!"',
    bio: 'Sworn footmen sculpted from living Radiant stonewood, marching endlessly down the lane to absorb the first fury of every clash.',
    backdropTint: 'linear-gradient(160deg, rgba(6,78,59,0.72), rgba(7,11,20,0.92))',
    accentGlow: '#10B981',
  },
  ranged_creep: {
    realm: 'Radiant Arcane Vanguard',
    quote: '"Keep distance, steady the sigil, and loose on my mark."',
    bio: 'Hooded lane acolytes channeling raw Radiant crystal bolts from behind the shield wall, wearing down heavy frontliners before champions converge.',
    backdropTint: 'linear-gradient(160deg, rgba(12,74,110,0.72), rgba(7,11,20,0.92))',
    accentGlow: '#38BDF8',
  },
  siege_cart: {
    realm: 'Ironwood Workshop',
    quote: '"Load the pitch-stones — nothing stands before armored siege craft."',
    bio: 'Reinforced timber-and-iron ballistae rolled toward ancient towers, lobbing flaming boulder shells that scatter clusters of defenders.',
    backdropTint: 'linear-gradient(160deg, rgba(120,53,15,0.72), rgba(7,11,20,0.92))',
    accentGlow: '#F59E0B',
  },
  alpha_wolf: {
    realm: 'Wildwood Jungle Packs',
    quote: '"Hear the pack howl — every wound only sharpens the hunt."',
    bio: 'Savage crimson-maned apex beasts patrolling moonlit thickets, inspiring younger wolves with ferocious Pack Howl momentum.',
    backdropTint: 'linear-gradient(160deg, rgba(127,29,29,0.72), rgba(7,11,20,0.92))',
    accentGlow: '#F43F5E',
  },
  centaur_brute: {
    realm: 'Large Camp Steppes',
    quote: '"When steel hooves strike earth, timid mortals kneel."',
    bio: 'Heavy-limbed neutral enforcers guarding deep forest clearings whose thunderous War Stomp cracks stone and stuns ambushing squads.',
    backdropTint: 'linear-gradient(160deg, rgba(6,78,59,0.72), rgba(15,23,42,0.92))',
    accentGlow: '#34D399',
  },
  ancient_golem: {
    realm: 'Ancient Granite Sanctuary',
    quote: '"Mountains do not flinch at passing storms."',
    bio: 'Heirloom monoliths animated by primeval ley-lines, protecting allies beneath towering Granite Bulwarks of unbroken basalt.',
    backdropTint: 'linear-gradient(160deg, rgba(51,65,85,0.78), rgba(7,11,20,0.94))',
    accentGlow: '#94A3B8',
  },
  ogre_magi: {
    realm: 'Mount Pyrotheos',
    quote: '"Two heads are better than one — especially when spells multicast!"',
    bio: 'Blessed by the Goddess of Luck, Aggron Stonebreak commands unpredictable Fireblasts and roaring Bloodlust fury with goofy double-headed glee.',
    backdropTint: 'linear-gradient(160deg, rgba(124,45,18,0.76), rgba(30,27,75,0.92))',
    accentGlow: '#FB923C',
  },
  crystal_maiden: {
    realm: 'Blueheart Glacier of Icewrack',
    quote: '"Let the blizzard hush your blades and cool your fevered ambitions."',
    bio: 'Rylai studied forbidden cryo-sorcery atop eternal permafrost, weaving Arcane Auras for allies while burying foes beneath Freezing Field storms.',
    backdropTint: 'linear-gradient(160deg, rgba(14,116,144,0.78), rgba(9,14,26,0.94))',
    accentGlow: '#67E8F9',
  },
  axe: {
    realm: 'Haze of the Red Mist',
    quote: '"Axe demands attention — and Axe takes heads!"',
    bio: 'Mogul Khan rose alone as sole general of the Red Mist Army, leaping straight into enemy ranks to provoke Berserker Calls and spin deadly Counter Helices.',
    backdropTint: 'linear-gradient(160deg, rgba(136,19,55,0.78), rgba(15,23,42,0.94))',
    accentGlow: '#FB7185',
  },
  centaur_warrunner: {
    realm: 'Druud Arena of Omexe',
    quote: '"Every scar forged me into the champion the arena fears."',
    bio: 'Bradwarden conquered every challenger in blood-soaked pits with iron hide Retaliation and sweeping Stampede charges that crush enemy formations.',
    backdropTint: 'linear-gradient(160deg, rgba(120,53,15,0.75), rgba(15,23,42,0.94))',
    accentGlow: '#F59E0B',
  },
  witch_doctor: {
    realm: 'Isle of Masks',
    quote: '"Wait for it... feel the ancient rhythm of Cask and Ward."',
    bio: 'Zharvakko blends Voodoo Restoration chants with bouncing Paralyzing Casks and an ominous Death Ward spitting golden bone-bolts.',
    backdropTint: 'linear-gradient(160deg, rgba(88,28,135,0.78), rgba(7,11,20,0.94))',
    accentGlow: '#C084FC',
  },
  dazzle: {
    realm: 'The Nothl Realm',
    quote: '"Light blinds; true salvation hides within sacred shadow."',
    bio: 'Returned from the inverted colors of the Nothl Realm, Dazzle wards allies from death itself with Shallow Grave while rippling chain Shadow Waves.',
    backdropTint: 'linear-gradient(160deg, rgba(107,33,168,0.78), rgba(6,78,59,0.85))',
    accentGlow: '#E879F9',
  },
  lina: {
    realm: 'Desert of Misrule',
    quote: '"Stand close if you want warmth — stand closer if you want ash."',
    bio: 'Sister and lifelong rival to Rylai, Lina bends searing plasma arcs and blinding Laguna Blade lightning at blistering Fiery Soul speed.',
    backdropTint: 'linear-gradient(160deg, rgba(154,52,18,0.8), rgba(15,23,42,0.94))',
    accentGlow: '#F97316',
  },
  jakiro: {
    realm: 'Ashborn Clutch of Pyrexae',
    quote: '"Fire burns the bone; frost shatters what remains."',
    bio: 'One twin wyrm bearing dual hearts of flame and glacier, scorching battlegrounds with Ice Path barricades and blazing Macropyre chasms.',
    backdropTint: 'linear-gradient(160deg, rgba(14,116,144,0.68), rgba(154,52,18,0.72))',
    accentGlow: '#38BDF8',
  },
  abaddon: {
    realm: 'House Avernus',
    quote: '"Step from the Mist and behold the price of eternal oath."',
    bio: 'Bathed in the subterranean Font of Avernus, Abaddon turns lethal blows into Borrowed Time vitality while shrouding allies in exploding Aphotic Shields.',
    backdropTint: 'linear-gradient(160deg, rgba(30,58,138,0.78), rgba(49,16,66,0.92))',
    accentGlow: '#60A5FA',
  },
  mars: {
    realm: 'Mount Celestia',
    quote: '"Raise shields! This arena belongs to the God of War!"',
    bio: 'First Son of Heaven who cast off old pantheons for glorious conquest, impaling rivals with spears before locking battle inside Arena of Blood.',
    backdropTint: 'linear-gradient(160deg, rgba(153,27,27,0.82), rgba(69,26,3,0.92))',
    accentGlow: '#FBBF24',
  },
  juggernaut: {
    realm: 'Isle of Masks Ruins',
    quote: '"Steel sings only to those patient enough to master silence."',
    bio: 'Yurnero bears the last legacy of a sunken island sword-discipline, whirling through spells with Blade Fury and slicing unseen through Omnislash.',
    backdropTint: 'linear-gradient(160deg, rgba(180,83,9,0.76), rgba(15,23,42,0.94))',
    accentGlow: '#FBBF24',
  },
  omniknight: {
    realm: 'Order of the Omniscience',
    quote: '"Look upon the Light, and know fear has no hold here."',
    bio: 'Purist Thunderwrath descends from monastic bastions armored in silver-and-gold devotion, shielding entire squads under celestial Guardian Angel wings.',
    backdropTint: 'linear-gradient(160deg, rgba(161,98,7,0.75), rgba(30,41,59,0.92))',
    accentGlow: '#FEF08A',
  },
  necrophos: {
    realm: 'Rot-Cathedral of Quoidge',
    quote: '"Breathe deeply — every heartbeat belongs to the plague."',
    bio: 'Once a corrupt cardinal cured only into living pestilence, Rotundjere rots nearby foes via Heartstopper Aura before sealing their doom with Reaper Scythe.',
    backdropTint: 'linear-gradient(160deg, rgba(6,78,59,0.84), rgba(17,24,39,0.95))',
    accentGlow: '#10B981',
  },
  magnus: {
    realm: 'Mount Joerlak Ash Wastes',
    quote: '"Feel the polarity shift — gather close and break together!"',
    bio: 'Forged among erupting calderas, the mighty Magnoceros Skewers frontlines apart before crushing entire armies into one Reverse Polarity point.',
    backdropTint: 'linear-gradient(160deg, rgba(12,74,110,0.76), rgba(30,41,59,0.94))',
    accentGlow: '#38BDF8',
  },
  tidehunter: {
    realm: 'Sunken Isles of Cladd',
    quote: '"Tell Kunkka the deep sea never forgets a sunken debt!"',
    bio: 'Leviathan titan of sunken abyssal trenches whose colossal Ravage tentacles erupt beneath armies, tossing champions skyward in foaming brine.',
    backdropTint: 'linear-gradient(160deg, rgba(15,118,110,0.82), rgba(7,11,20,0.95))',
    accentGlow: '#2DD4BF',
  },
  luna: {
    realm: 'Nightsilver Woods',
    quote: '"For Selemene and the Silver Moon, ride down the shadows!"',
    bio: 'From merciless Scourge of the Plains to Devoted Moon Rider, Luna commands bouncing Moon Glaives and devastating starfall Lucent Eclipse beams.',
    backdropTint: 'linear-gradient(160deg, rgba(49,46,129,0.8), rgba(15,23,42,0.95))',
    accentGlow: '#818CF8',
  },
  sniper: {
    realm: 'Valley of Knollen',
    quote: '"One clean brass round from three leagues — target down."',
    bio: 'Kardel Sharpeye proved his legendary marksmanship with black-powder precision, pinning rivals down with Shrapnel barrages and Assassinate rounds.',
    backdropTint: 'linear-gradient(160deg, rgba(120,53,15,0.76), rgba(15,23,42,0.95))',
    accentGlow: '#FB923C',
  },
  enigma: {
    realm: 'Void Between Realms',
    quote: '"Even starlight bends and surrenders at the event horizon."',
    bio: 'A Fundamental cosmic consciousness older than worlds, collapsing stars and armies alike into an inescapable gravitational Black Hole.',
    backdropTint: 'linear-gradient(160deg, rgba(76,29,149,0.85), rgba(4,7,14,0.97))',
    accentGlow: '#A855F7',
  },
  faceless_void: {
    realm: 'Claszureme Dimension',
    quote: '"Time has no mercy inside a frozen sphere of eternity."',
    bio: 'Darkterror traverses dimensions via ghostly Time Walks before trapping friend and foe inside a shattered Chronosphere where only he moves unseen.',
    backdropTint: 'linear-gradient(160deg, rgba(88,28,135,0.84), rgba(15,23,42,0.96))',
    accentGlow: '#C084FC',
  },
  drow_ranger: {
    realm: 'Hush-Wood Borders',
    quote: '"Speak softly in the pines; icy fletching finds loud tongues."',
    bio: 'Raised by gentle Drow exiles yet honed by quiet solitude, Traxex looses silencing Gusts and armor-piercing Marksmanship Frost Arrows.',
    backdropTint: 'linear-gradient(160deg, rgba(30,58,138,0.8), rgba(7,11,20,0.95))',
    accentGlow: '#60A5FA',
  },
  phantom_assassin: {
    realm: 'Cloister of the Veiled Sisters',
    quote: '"There is no malice in the Manifold Blade — only destiny."',
    bio: 'Mortred abandons self beneath the Sisters Blur veil, vanishing mid-step in Phantom Strikes to sever destiny with lethal Coup de Grace.',
    backdropTint: 'linear-gradient(160deg, rgba(15,118,110,0.72), rgba(17,24,39,0.96))',
    accentGlow: '#2DD4BF',
  },
  tinker: {
    realm: 'Violet Plateau Archives',
    quote: '"Stand still while I recalibrate your armor plating with lasers!"',
    bio: 'Boush alone survived the Mist-Cataclysm of Violet Plateau, arming himself with Heat-Seeking Missiles, defense Lasers, and instant Rearm rigs.',
    backdropTint: 'linear-gradient(160deg, rgba(12,74,110,0.78), rgba(69,26,3,0.88))',
    accentGlow: '#38BDF8',
  },
  invoker: {
    realm: 'Arsenal of Lost Aeons',
    quote: '"Behold ten thousand years of arcane synthesis — Sun Strike!"',
    bio: 'Carl memorized impossible codices of Quas, Wex, and Exort when mages still counted spells on fingers, weaving Meteors, EMPs, and Cataclysms at will.',
    backdropTint: 'linear-gradient(160deg, rgba(109,40,217,0.82), rgba(154,52,18,0.78))',
    accentGlow: '#FDE047',
  },
  wraith_king: {
    realm: 'Ostarion Wraith Sanctum',
    quote: '"KNEEL BEFORE YOUR IMMORTAL SOVEREIGN!"',
    bio: 'Reforged in seething emerald wraithfire so he might never perish again, Ostarion cleaves subjects with Mortal Strikes and defies death through Reincarnation.',
    backdropTint: 'linear-gradient(160deg, rgba(6,78,59,0.86), rgba(9,14,26,0.96))',
    accentGlow: '#34D399',
  },
};

const DEFAULT_LORE: HeroLoreEntry = {
  realm: 'Ancient Clash Frontier',
  quote: '"Every clash writes a new legend."',
  bio: 'A seasoned warrior summoned to fight beneath the twin Ancients.',
  backdropTint: 'linear-gradient(160deg, rgba(30,41,59,0.8), rgba(7,11,20,0.95))',
  accentGlow: '#F59E0B',
};

export function getHeroLore(unitId: string): HeroLoreEntry {
  return HERO_LORE[unitId] ?? DEFAULT_LORE;
}

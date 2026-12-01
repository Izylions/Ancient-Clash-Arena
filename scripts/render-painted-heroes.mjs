import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const HERO_OUT = path.join(rootDir, 'public', 'assets', 'heroes');
const PORTRAIT_OUT = path.join(rootDir, 'public', 'assets', 'portraits');

const PRESERVED_AI_IDS = new Set([
  'alpha_wolf',
  'ancient_golem',
  'axe',
  'centaur_brute',
  'crystal_maiden',
  'melee_creep',
  'ogre_magi',
  'ranged_creep',
  'siege_cart',
]);

const INK = '#0B0F17';

function defsBlock(id, p) {
  return `
  <defs>
    <linearGradient id="body_${id}" x1="18%" y1="0%" x2="84%" y2="100%">
      <stop offset="0%" stop-color="${p.light}"/>
      <stop offset="50%" stop-color="${p.primary}"/>
      <stop offset="100%" stop-color="${p.dark}"/>
    </linearGradient>
    <linearGradient id="trim_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.trimLight}"/>
      <stop offset="52%" stop-color="${p.secondary}"/>
      <stop offset="100%" stop-color="${p.trimDark}"/>
    </linearGradient>
    <linearGradient id="skin_${id}" x1="15%" y1="5%" x2="85%" y2="95%">
      <stop offset="0%" stop-color="${p.skinLight}"/>
      <stop offset="55%" stop-color="${p.skin}"/>
      <stop offset="100%" stop-color="${p.skinDark}"/>
    </linearGradient>
    <linearGradient id="wep_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${p.wepLight}"/>
      <stop offset="48%" stop-color="${p.wepMid}"/>
      <stop offset="100%" stop-color="${p.wepDark}"/>
    </linearGradient>
    <linearGradient id="cloak_${id}" x1="35%" y1="0%" x2="65%" y2="100%">
      <stop offset="0%" stop-color="${p.cloakTop}"/>
      <stop offset="100%" stop-color="${p.cloakBot}"/>
    </linearGradient>
    <radialGradient id="portBg_${id}" cx="50%" cy="32%" r="72%">
      <stop offset="0%" stop-color="${p.glow}" stop-opacity="0.52"/>
      <stop offset="48%" stop-color="${p.primary}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#070B14" stop-opacity="1"/>
    </radialGradient>
  </defs>`;
}

function armPath(d, fill, highlightD) {
  return `
    <path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    ${highlightD ? `<path d="${highlightD}" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2.5" stroke-linecap="round"/>` : ''}
  `;
}

function eyesGlow(lx, ly, rx, ry, color, slant = 1.6) {
  return `
    <path d="M${lx - 7} ${ly - slant} L${lx + 6} ${ly + slant} L${lx - 2} ${ly + 4} Z" fill="${color}"/>
    <path d="M${rx + 7} ${ry - slant} L${rx - 6} ${ry + slant} L${rx + 2} ${ry + 4} Z" fill="${color}"/>
    <circle cx="${lx - 1}" cy="${ly + 1}" r="1.6" fill="#FFFFFF"/>
    <circle cx="${rx + 1}" cy="${ry + 1}" r="1.6" fill="#FFFFFF"/>
  `;
}

const HERO_SPECS = {
  juggernaut: {
    palette: {
      primary: '#C2410C',
      light: '#F97316',
      dark: '#7C2D12',
      secondary: '#D97706',
      trimLight: '#FDE68A',
      trimDark: '#78350F',
      skin: '#C85C3C',
      skinLight: '#EA8462',
      skinDark: '#7C2D12',
      wepLight: '#FEF9C3',
      wepMid: '#F59E0B',
      wepDark: '#92400E',
      cloakTop: '#991B1B',
      cloakBot: '#3B0808',
      glow: '#FDE047',
    },
    draw: (id) => `
      <!-- Flowing Topknot & White Mane Connected Seamlessly to Mask -->
      <path d="M170 42 C152 24 176 8 202 18 C226 14 238 36 218 52 C230 62 222 80 212 86 L170 86 C160 72 158 54 170 42 Z" fill="#F1F5F9" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M182 22 C192 28 200 38 198 48" stroke="#94A3B8" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <!-- Curved Katana Blade Behind Back + Front Swing -->
      <path d="M52 278 C128 206 236 108 338 34 C326 68 258 148 74 294 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M98 258 C176 188 264 110 330 44" stroke="#FFFBEB" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M44 298 L72 276" stroke="#1E293B" stroke-width="8" stroke-linecap="round"/>
      <path d="M62 268 L84 292" stroke="url(#trim_${id})" stroke-width="6" stroke-linecap="round"/>
      <!-- Lower Wide Ronin Hakama & Armored Shin Guards -->
      <path d="M138 222 L238 222 L262 328 L208 334 L188 266 L166 334 L112 328 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M126 322 L162 324 L156 364 L110 364 C112 346 118 334 126 322 Z" fill="#292524" stroke="${INK}" stroke-width="2.6"/>
      <path d="M214 324 L250 322 C258 336 264 348 266 364 L220 364 Z" fill="#292524" stroke="${INK}" stroke-width="2.6"/>
      <!-- Leather Waist Belt & Golden Buckle -->
      <path d="M142 210 C172 222 206 222 234 210 L238 232 C208 242 170 242 138 232 Z" fill="#3F2516" stroke="${INK}" stroke-width="2.4"/>
      <path d="M174 212 L202 212 L198 238 L178 238 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2"/>
      <!-- Muscular Chest with Diagonal Crimson Strap -->
      <path d="M146 118 C172 104 208 104 232 120 C240 156 234 192 226 214 C202 222 174 222 148 214 C142 188 138 152 146 118 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M158 140 C178 152 198 150 218 138" stroke="#7C2D12" stroke-width="2.4" fill="none" opacity="0.65"/>
      <path d="M148 124 L228 212 L212 220 L140 144 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.2"/>
      <!-- Left Arm & Gauntlet Holding Guard -->
      ${armPath('M232 124 C258 140 270 168 256 196 C246 212 228 210 220 198 C230 184 236 168 222 150 Z', `url(#skin_${id})`, 'M238 134 C254 148 260 168 250 188')}
      <path d="M220 192 C232 184 248 188 254 202 C246 216 226 216 218 204 Z" fill="#475569" stroke="${INK}" stroke-width="2.2"/>
      <!-- Right Forearm + Leather Bracer Gripping Katana Hilt -->
      ${armPath('M146 122 C114 142 96 180 86 222 C78 248 66 266 56 284 L74 294 C94 268 112 232 124 196 C134 170 142 152 152 140 Z', `url(#skin_${id})`, 'M134 136 C114 156 102 184 94 214')}
      <path d="M78 228 L104 238 L86 276 L62 266 Z" fill="#44403C" stroke="${INK}" stroke-width="2.2"/>
      <!-- Layered Segmented Samuraic Shoulder Pauldron -->
      <path d="M118 136 C116 100 148 92 170 112 C164 132 146 146 118 136 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M122 124 C138 112 152 110 164 118" stroke="#FDE68A" stroke-width="2.5" fill="none"/>
      <!-- Carved Ancestral Ivory-Orange Mask -->
      <path d="M162 76 C164 46 218 46 220 76 C222 108 206 126 191 128 C176 126 160 108 162 76 Z" fill="#F5E6C8" stroke="${INK}" stroke-width="2.8"/>
      <path d="M168 68 C184 58 198 58 214 68 L206 116 L191 122 L176 116 Z" fill="#EA580C" stroke="#9A3412" stroke-width="1.8"/>
      <path d="M174 96 L186 102 M208 96 L196 102 M182 108 L200 108" stroke="#F5E6C8" stroke-width="2.2" stroke-linecap="round"/>
      ${eyesGlow(180, 82, 202, 82, '#FEF08A', 2)}
    `,
  },

  faceless_void: {
    palette: {
      primary: '#6D28D9',
      light: '#A855F7',
      dark: '#2E1065',
      secondary: '#D97706',
      trimLight: '#FDE68A',
      trimDark: '#78350F',
      skin: '#7E22CE',
      skinLight: '#C084FC',
      skinDark: '#3B0764',
      wepLight: '#DDD6FE',
      wepMid: '#7C3AED',
      wepDark: '#1E1B4B',
      cloakTop: '#4C1D95',
      cloakBot: '#1E1B4B',
      glow: '#C084FC',
    },
    draw: (id) => `
      <!-- Chronosphere Time Mace Held Diagonal Across Body -->
      <path d="M276 58 L244 294" stroke="#1E1B4B" stroke-width="9" stroke-linecap="round"/>
      <path d="M278 54 L246 290" stroke="#4338CA" stroke-width="4" stroke-linecap="round"/>
      <circle cx="282" cy="54" r="32" fill="url(#body_${id})" stroke="${INK}" stroke-width="3"/>
      <circle cx="282" cy="54" r="22" fill="#0F172A" stroke="#FDE68A" stroke-width="2.2"/>
      <circle cx="282" cy="54" r="12" fill="#DDD6FE"/>
      <!-- Agile Striding Violet Legs & Armored Greaves -->
      <path d="M142 224 L176 226 L154 316 L124 312 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M122 308 L156 312 L150 364 L106 364 C110 340 116 324 122 308 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M204 224 L234 222 L252 314 L222 318 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M220 314 L254 310 C262 332 268 346 272 364 L226 364 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      <!-- Golden Claszureme Belt & Loincloth -->
      <path d="M144 208 C176 222 208 222 234 208 L224 274 L192 288 L160 274 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      <!-- Muscular Violet Alien Torso -->
      <path d="M144 114 C172 100 208 100 236 116 C244 154 236 192 226 212 C202 220 176 220 150 212 C140 188 136 150 144 114 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M158 142 C176 154 198 154 220 142 M168 172 L212 172 M172 194 L208 194" stroke="#3B0764" stroke-width="2.4" fill="none"/>
      <!-- Golden Shoulder Armlets -->
      <path d="M124 126 C126 102 152 96 168 114 C156 132 138 138 124 126 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M214 114 C230 96 256 102 258 126 C244 138 226 132 214 114 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <!-- Left Arm & Bracer -->
      ${armPath('M140 124 C112 144 96 178 104 214 C112 228 128 224 130 208 C126 184 132 164 148 144 Z', `url(#skin_${id})`, 'M128 138 C112 156 106 180 112 204')}
      <path d="M100 184 L128 190 L130 220 L102 216 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.2"/>
      <!-- Right Arm Gripping Time Mace -->
      ${armPath('M240 124 C266 136 282 158 272 184 C264 196 244 190 242 176 C248 164 242 150 228 140 Z', `url(#skin_${id})`, 'M246 134 C262 144 268 158 262 174')}
      <path d="M244 156 L276 162 L274 188 L242 184 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.2"/>
      <!-- Signature Faceless Smooth Hammerhead Dome (Zero eyes) -->
      <path d="M138 64 C132 42 162 24 190 36 C218 24 248 42 242 64 C232 82 216 92 208 110 C198 118 182 118 172 110 C164 92 148 82 138 64 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M150 52 C176 42 204 42 230 52" stroke="#E9D5FF" stroke-width="2.4" fill="none" opacity="0.45"/>
      <path d="M170 86 C182 94 198 94 210 86" stroke="#3B0764" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    `,
  },

  invoker: {
    palette: {
      primary: '#991B1B',
      light: '#EF4444',
      dark: '#450A0A',
      secondary: '#D97706',
      trimLight: '#FEF08A',
      trimDark: '#78350F',
      skin: '#FCD5B5',
      skinLight: '#FFEAD5',
      skinDark: '#C68B64',
      wepLight: '#FEF3C7',
      wepMid: '#7C3AED',
      wepDark: '#0284C7',
      cloakTop: '#B91C1C',
      cloakBot: '#450A0A',
      glow: '#FBBF24',
    },
    draw: (id) => `
      <!-- High-Collared Crimson & Gold Archmage Cloak -->
      <path d="M142 106 L124 128 L94 342 L152 332 L192 346 L232 332 L290 342 L260 128 L242 106 C228 60 212 52 192 68 C172 52 156 60 142 106 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M144 108 C164 82 220 82 240 108" stroke="url(#trim_${id})" stroke-width="4" fill="none"/>
      <!-- White-Gold Archmage Tunic & Sash -->
      <path d="M156 122 C176 110 208 110 228 122 L236 276 L204 282 L192 228 L180 282 L148 276 Z" fill="#F8FAFC" stroke="${INK}" stroke-width="2.6"/>
      <path d="M170 126 L192 226 L214 126 Z" fill="url(#trim_${id})" stroke="#78350F" stroke-width="1.8"/>
      <!-- Trousers & Gold-Trimmed Boots -->
      <path d="M158 274 L144 358 L178 358 L188 276 Z" fill="#1E293B" stroke="${INK}" stroke-width="2.4"/>
      <path d="M226 274 L240 358 L206 358 L196 276 Z" fill="#1E293B" stroke="${INK}" stroke-width="2.4"/>
      <!-- Sculpted Raised Casting Arms -->
      ${armPath('M154 130 C122 138 96 152 80 176 L98 188 C114 168 134 156 156 150 Z', `url(#cloak_${id})`, 'M144 136 C122 144 104 154 90 170')}
      <circle cx="84" cy="182" r="10" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2"/>
      ${armPath('M230 130 C262 138 288 152 304 176 L286 188 C270 168 250 156 228 150 Z', `url(#cloak_${id})`, 'M240 136 C262 144 280 154 294 170')}
      <circle cx="300" cy="182" r="10" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2"/>
      <!-- Head & Windswept Blonde Hair -->
      <path d="M168 78 C168 50 216 50 216 78 C216 102 204 114 192 114 C180 114 168 102 168 78 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M160 66 C150 32 184 18 214 26 C236 32 238 56 220 74 C210 56 182 52 168 68 Z" fill="#FACC15" stroke="${INK}" stroke-width="2.4"/>
      ${eyesGlow(182, 78, 202, 78, '#FFFFFF', 1.4)}
      <!-- Quas (Frost), Wex (Storm), Exort (Fire) Floating Elements -->
      <circle cx="76" cy="108" r="18" fill="#38BDF8" stroke="#E0F2FE" stroke-width="3"/>
      <circle cx="76" cy="108" r="8" fill="#FFFFFF"/>
      <circle cx="192" cy="22" r="18" fill="#A855F7" stroke="#F3E8FF" stroke-width="3"/>
      <circle cx="192" cy="22" r="8" fill="#FFFFFF"/>
      <circle cx="308" cy="108" r="18" fill="#F97316" stroke="#FEF08A" stroke-width="3"/>
      <circle cx="308" cy="108" r="8" fill="#FFFFFF"/>
    `,
  },

  centaur_warrunner: {
    palette: {
      primary: '#991B1B',
      light: '#EF4444',
      dark: '#450A0A',
      secondary: '#B45309',
      trimLight: '#FDE68A',
      trimDark: '#451A03',
      skin: '#A82820',
      skinLight: '#DC4A3C',
      skinDark: '#56110D',
      wepLight: '#E2E8F0',
      wepMid: '#64748B',
      wepDark: '#1E293B',
      cloakTop: '#7F1D1D',
      cloakBot: '#290808',
      glow: '#F97316',
    },
    draw: (id) => `
      <!-- Equine Centaur Hindquarters & Tail -->
      <path d="M84 226 C56 234 44 268 54 298 C68 278 80 264 102 256 Z" fill="#1C0C0B" stroke="${INK}" stroke-width="2"/>
      <path d="M96 250 C92 212 136 196 202 204 C256 210 282 232 276 266 C268 286 238 288 212 288 L128 288 C104 286 98 268 96 250 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M110 274 L94 358 L118 358 L134 282 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M148 282 L144 358 L168 358 L170 284 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M214 280 L220 358 L244 358 L236 276 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M250 266 L274 356 L296 354 L270 260 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <!-- Bronze Arena Saddlecloth -->
      <path d="M138 206 C176 218 228 218 258 208 L248 266 C214 274 176 274 146 262 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <!-- Muscular Warrior Torso -->
      <path d="M164 214 C156 174 156 136 170 116 C188 102 222 104 236 122 C248 144 244 182 232 214 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M138 136 C136 106 164 96 184 114 C172 136 154 146 138 136 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M222 114 C242 96 270 106 268 136 C252 146 234 136 222 114 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <!-- Giant Battle Axe -->
      <path d="M268 48 L244 268" stroke="#452715" stroke-width="9" stroke-linecap="round"/>
      <path d="M266 56 C308 38 340 58 344 96 C324 122 290 126 258 108 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M262 60 C224 44 196 62 196 96 C214 118 240 120 260 104 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8"/>
      ${armPath('M236 132 C264 144 276 166 258 182 L242 172 C248 158 240 148 228 142 Z', `url(#skin_${id})`)}
      ${armPath('M154 136 C128 154 120 184 134 202 L150 192 C142 176 146 158 162 146 Z', `url(#skin_${id})`)}
      <!-- Horned Centaur Head -->
      <path d="M178 82 C178 56 224 56 224 82 C224 108 212 118 201 118 C190 118 178 108 178 82 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M178 72 C148 64 134 38 146 18 C152 38 168 52 186 58 Z" fill="#E7D8B9" stroke="${INK}" stroke-width="2.4"/>
      <path d="M224 72 C254 64 268 38 256 18 C250 38 234 52 216 58 Z" fill="#E7D8B9" stroke="${INK}" stroke-width="2.4"/>
      ${eyesGlow(192, 84, 211, 84, '#FBBF24', 1.8)}
    `,
  },

  witch_doctor: {
    palette: {
      primary: '#5B3A7A',
      light: '#8E63B5',
      dark: '#2A183D',
      secondary: '#059669',
      trimLight: '#6EE7B7',
      trimDark: '#064E3B',
      skin: '#6F4C8C',
      skinLight: '#9C73BF',
      skinDark: '#3A2352',
      wepLight: '#E5E7EB',
      wepMid: '#785134',
      wepDark: '#2E1A0E',
      cloakTop: '#4C1D95',
      cloakBot: '#1E1B4B',
      glow: '#34D399',
    },
    draw: (id) => `
      <path d="M126 140 C106 204 102 278 118 334 C166 322 224 322 268 334 C272 268 258 196 236 140 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M150 256 L132 356 L158 356 L172 258 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M214 256 L232 356 L256 354 L234 254 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M142 154 C138 204 146 250 178 264 C210 268 236 250 238 200 C238 162 218 136 184 134 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M148 242 C178 260 212 260 234 242 L222 308 L190 318 L158 308 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <!-- Skull-Topped Voodoo Staff -->
      <path d="M280 86 C288 166 292 252 296 354" stroke="#5B3822" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M258 76 C258 52 298 52 298 76 C298 94 286 104 278 104 C270 104 258 94 258 76 Z" fill="#EFE4CC" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="270" cy="76" r="4.5" fill="#10B981"/><circle cx="286" cy="76" r="4.5" fill="#10B981"/>
      <!-- Purple Voodoo Potion Cask -->
      <path d="M100 198 C86 214 90 238 112 242 C132 238 136 214 122 198 Z" fill="#A855F7" stroke="${INK}" stroke-width="2.6"/>
      ${armPath('M144 152 C116 164 104 184 108 206 L124 206 C122 190 132 174 152 164 Z', `url(#skin_${id})`)}
      ${armPath('M232 152 C258 152 276 146 286 132 L276 122 C264 134 250 138 232 138 Z', `url(#skin_${id})`)}
      <!-- Feathered Tribal Mask Head -->
      <path d="M162 64 C144 36 162 18 182 36 C192 16 210 18 214 40 C232 24 246 44 226 68 Z" fill="#10B981" stroke="${INK}" stroke-width="2.4"/>
      <path d="M164 88 C164 56 222 56 222 88 C222 118 208 134 192 134 C176 134 164 118 164 88 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M166 76 C184 62 204 62 220 76 L206 116 L192 122 L178 116 Z" fill="#C28B4E" stroke="${INK}" stroke-width="2"/>
      ${eyesGlow(182, 86, 203, 86, '#34D399', 1.6)}
    `,
  },

  dazzle: {
    palette: {
      primary: '#BE185D',
      light: '#F472B6',
      dark: '#500724',
      secondary: '#7C3AED',
      trimLight: '#FBCFE8',
      trimDark: '#312E81',
      skin: '#DB2777',
      skinLight: '#F9A8D4',
      skinDark: '#831843',
      wepLight: '#F9A8D4',
      wepMid: '#7C3AED',
      wepDark: '#312E81',
      cloakTop: '#4C1D95',
      cloakBot: '#1E1B4B',
      glow: '#F472B6',
    },
    draw: (id) => `
      <path d="M148 144 C126 214 114 288 110 352 C158 358 226 358 274 352 C268 286 254 214 234 144 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M128 156 C144 126 176 122 192 138 C208 122 240 126 256 156 C230 176 154 176 128 156 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M278 72 C298 108 268 158 274 356" stroke="url(#wep_${id})" stroke-width="9" stroke-linecap="round" fill="none"/>
      <circle cx="272" cy="64" r="15" fill="#FDF2F8" stroke="#BE185D" stroke-width="3"/>
      ${armPath('M140 152 C110 164 96 184 112 204 L128 196 C120 184 132 170 152 162 Z', `url(#skin_${id})`)}
      ${armPath('M240 152 C264 156 278 148 284 132 L272 122 C264 136 252 140 236 138 Z', `url(#skin_${id})`)}
      <path d="M174 58 C170 28 192 12 210 28 C216 42 214 58 206 68 Z" fill="#F472B6" stroke="${INK}" stroke-width="2.4"/>
      <path d="M166 90 C166 58 218 58 218 90 C218 118 206 130 192 130 C178 130 166 118 166 90 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M174 78 L186 86 M210 78 L198 86" stroke="#FDF2F8" stroke-width="2.6" stroke-linecap="round"/>
      ${eyesGlow(181, 90, 203, 90, '#FBCFE8', 1.6)}
    `,
  },

  lina: {
    palette: {
      primary: '#EA580C',
      light: '#FB923C',
      dark: '#7C2D12',
      secondary: '#FACC15',
      trimLight: '#FEF08A',
      trimDark: '#92400E',
      skin: '#FCD5B5',
      skinLight: '#FFEAD5',
      skinDark: '#D99B72',
      wepLight: '#FEF08A',
      wepMid: '#F97316',
      wepDark: '#B91C1C',
      cloakTop: '#DC2626',
      cloakBot: '#7F1D1D',
      glow: '#FDBA74',
    },
    draw: (id) => `
      <path d="M154 148 C132 214 114 282 110 346 C136 334 152 292 168 256 C182 288 192 328 206 350 C230 342 258 330 274 342 C266 276 246 210 226 148 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M166 244 L156 356 L180 356 L186 246 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2"/>
      <path d="M156 308 L180 308 L178 358 L154 358 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.2"/>
      <path d="M164 134 C178 124 206 124 220 134 C226 164 222 198 214 222 C198 228 184 228 170 222 C162 198 158 164 164 134 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M172 154 C192 168 192 168 212 154 L204 212 L180 212 Z" fill="url(#trim_${id})"/>
      <path d="M158 106 C136 74 150 28 186 14 C198 32 214 12 228 32 C248 56 240 94 224 110 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M168 82 C168 56 216 56 216 82 C216 108 204 122 192 122 C180 122 168 108 168 82 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      ${eyesGlow(181, 84, 203, 84, '#FDE047', 1.4)}
      ${armPath('M160 136 C126 146 102 160 90 176 L104 186 C118 170 136 160 158 152 Z', `url(#skin_${id})`)}
      ${armPath('M222 136 C256 146 280 160 294 176 L280 186 C266 170 248 160 226 152 Z', `url(#skin_${id})`)}
      <circle cx="88" cy="176" r="15" fill="#FEF08A" stroke="#F97316" stroke-width="4"/>
      <circle cx="296" cy="176" r="16" fill="#FEF08A" stroke="#F97316" stroke-width="4"/>
    `,
  },

  jakiro: {
    palette: {
      primary: '#0284C7',
      light: '#38BDF8',
      dark: '#0C4A6E',
      secondary: '#EA580C',
      trimLight: '#FDBA74',
      trimDark: '#7C2D12',
      skin: '#1E293B',
      skinLight: '#475569',
      skinDark: '#090D16',
      wepLight: '#BAE6FD',
      wepMid: '#0EA5E9',
      wepDark: '#EA580C',
      cloakTop: '#0369A1',
      cloakBot: '#9A3412',
      glow: '#7DD3FC',
    },
    draw: (id) => `
      <path d="M166 154 C118 96 58 64 26 98 C38 144 64 188 106 208 C132 194 152 178 166 154 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M218 154 C266 96 326 64 358 98 C346 144 320 188 278 208 C252 194 232 178 218 154 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M150 154 C140 206 148 264 176 286 C208 288 238 264 236 206 C234 166 218 144 192 142 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M158 266 L132 356 L160 356 L176 276 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M226 266 L252 356 L224 356 L208 276 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M174 158 C154 128 136 100 120 76 C96 76 80 96 92 118 C114 126 138 142 158 166 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      ${eyesGlow(108, 92, 122, 92, '#38BDF8', 1.4)}
      <path d="M210 158 C230 128 248 100 264 76 C288 76 304 96 292 118 C270 126 246 142 226 166 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      ${eyesGlow(262, 92, 276, 92, '#F97316', 1.4)}
    `,
  },

  abaddon: {
    palette: {
      primary: '#0F766E',
      light: '#2DD4BF',
      dark: '#042F2E',
      secondary: '#4338CA',
      trimLight: '#A5B4FC',
      trimDark: '#1E1B4B',
      skin: '#0F172A',
      skinLight: '#334155',
      skinDark: '#020617',
      wepLight: '#99F6E4',
      wepMid: '#0D9488',
      wepDark: '#134E4A',
      cloakTop: '#134E4A',
      cloakBot: '#090D16',
      glow: '#5EEAD4',
    },
    draw: (id) => `
      <path d="M126 122 C98 194 92 278 108 348 C138 334 162 348 192 334 C222 348 248 334 278 348 C284 268 274 190 254 122 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M150 132 C176 118 210 118 234 132 C244 176 238 228 224 256 C198 264 184 264 158 256 C144 228 140 176 150 132 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M164 152 L192 184 L220 152" stroke="#2DD4BF" stroke-width="3.5" fill="none"/>
      <path d="M116 142 C112 108 142 96 168 118 C156 142 138 156 116 142 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M216 118 C242 96 272 108 268 142 C246 156 228 142 216 118 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M276 38 L296 42 L268 232 L250 228 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M242 224 L282 232" stroke="#99F6E4" stroke-width="7" stroke-linecap="round"/>
      <path d="M154 114 C150 64 172 34 192 30 C212 34 234 64 230 114 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M170 76 C176 58 208 58 214 76 C214 102 202 114 192 114 C182 114 170 102 170 76 Z" fill="#04070E"/>
      ${eyesGlow(182, 82, 202, 82, '#5EEAD4', 1.6)}
      <path d="M162 256 L154 358 L178 358 L184 260 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M222 256 L230 358 L206 358 L200 260 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
    `,
  },

  mars: {
    palette: {
      primary: '#B91C1C',
      light: '#EF4444',
      dark: '#450A0A',
      secondary: '#D97706',
      trimLight: '#FDE68A',
      trimDark: '#78350F',
      skin: '#C2593F',
      skinLight: '#E57E62',
      skinDark: '#7C2D12',
      wepLight: '#FEF3C7',
      wepMid: '#F59E0B',
      wepDark: '#92400E',
      cloakTop: '#991B1B',
      cloakBot: '#450A0A',
      glow: '#FBBF24',
    },
    draw: (id) => `
      <path d="M132 134 C112 204 104 282 122 346 L264 346 C276 276 266 202 248 134 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M144 126 C172 110 212 110 240 126 C250 174 244 226 228 256 C202 266 182 266 156 256 C140 226 134 174 144 126 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M294 20 L252 356" stroke="#78350F" stroke-width="9" stroke-linecap="round"/>
      <path d="M298 6 L312 58 L290 66 L278 52 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.6"/>
      <ellipse cx="116" cy="204" rx="50" ry="64" fill="url(#trim_${id})" stroke="${INK}" stroke-width="3.2"/>
      <ellipse cx="116" cy="204" rx="32" ry="42" fill="url(#body_${id})" stroke="#FDE68A" stroke-width="2.2"/>
      <path d="M174 44 C176 14 218 10 232 36 C214 48 192 50 174 44 Z" fill="#F97316" stroke="${INK}" stroke-width="2.4"/>
      <path d="M164 82 C164 48 220 48 220 82 C220 112 208 126 192 126 C176 126 164 112 164 82 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M174 78 L210 78 L206 106 L192 116 L178 106 Z" fill="#2A0B08"/>
      ${eyesGlow(183, 88, 201, 88, '#FBBF24', 1.6)}
      <path d="M158 258 L148 358 L176 358 L182 262 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M226 258 L236 358 L208 358 L202 262 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
    `,
  },

  omniknight: {
    palette: {
      primary: '#EAB308',
      light: '#FEF08A',
      dark: '#854D0E',
      secondary: '#1D4ED8',
      trimLight: '#93C5FD',
      trimDark: '#1E3A8A',
      skin: '#FCD5B5',
      skinLight: '#FFEAD5',
      skinDark: '#C68B64',
      wepLight: '#FEF9C3',
      wepMid: '#EAB308',
      wepDark: '#713F12',
      cloakTop: '#1E40AF',
      cloakBot: '#1E1B4B',
      glow: '#FEF08A',
    },
    draw: (id) => `
      <path d="M132 132 C110 206 104 280 120 346 L264 346 C278 274 270 202 248 132 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M144 126 C174 110 212 110 240 126 C248 176 242 232 228 260 L156 260 C142 232 136 176 144 126 Z" fill="#F1F5F9" stroke="${INK}" stroke-width="2.8"/>
      <path d="M168 136 L192 214 L216 136 Z" fill="url(#body_${id})"/>
      <path d="M112 134 C112 100 144 94 166 118 C152 144 132 152 112 134 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M218 118 C240 94 272 100 272 134 C252 152 232 144 218 118 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M276 74 L254 276" stroke="#78350F" stroke-width="10" stroke-linecap="round"/>
      <path d="M236 56 C260 44 294 46 318 60 L314 108 C290 116 256 114 232 100 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M166 76 C166 44 218 44 218 76 C218 106 204 120 192 120 C180 120 166 106 166 76 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M162 66 C168 38 216 38 222 66 C206 56 178 56 162 66 Z" fill="#FDE047" stroke="${INK}" stroke-width="2"/>
      <path d="M172 98 C184 128 200 128 212 98 Z" fill="#FDE047" stroke="${INK}" stroke-width="2"/>
      ${eyesGlow(182, 80, 202, 80, '#FEF9C3', 1.4)}
      <path d="M158 260 L150 358 L178 358 L184 264 Z" fill="#E2E8F0" stroke="${INK}" stroke-width="2.4"/>
      <path d="M226 260 L234 358 L206 358 L200 264 Z" fill="#E2E8F0" stroke="${INK}" stroke-width="2.4"/>
    `,
  },

  necrophos: {
    palette: {
      primary: '#059669',
      light: '#34D399',
      dark: '#064E3B',
      secondary: '#D97706',
      trimLight: '#FDE68A',
      trimDark: '#78350F',
      skin: '#94D2BD',
      skinLight: '#D8F3DC',
      skinDark: '#40916C',
      wepLight: '#6EE7B7',
      wepMid: '#059669',
      wepDark: '#064E3B',
      cloakTop: '#065F46',
      cloakBot: '#022C22',
      glow: '#34D399',
    },
    draw: (id) => `
      <path d="M142 132 C116 206 106 282 114 354 C158 358 226 358 270 354 C272 280 260 206 238 132 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M138 144 C162 118 222 118 246 144 C224 176 160 176 138 144 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M282 54 L268 356" stroke="#452716" stroke-width="9" stroke-linecap="round"/>
      <path d="M286 54 C224 22 146 38 108 98 C166 72 224 72 278 90 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M154 114 C150 64 172 38 192 36 C212 38 234 64 230 114 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M168 82 C168 58 216 58 216 82 C216 108 202 124 192 124 C182 124 168 108 168 82 Z" fill="url(#skin_${id})"/>
      <path d="M174 102 C182 136 202 136 210 102 Z" fill="#D1FAE5" stroke="${INK}" stroke-width="2"/>
      ${eyesGlow(181, 84, 203, 84, '#6EE7B7', 1.6)}
    `,
  },

  magnus: {
    palette: {
      primary: '#B45309',
      light: '#F59E0B',
      dark: '#451A03',
      secondary: '#475569',
      trimLight: '#CBD5E1',
      trimDark: '#0F172A',
      skin: '#64748B',
      skinLight: '#94A3B8',
      skinDark: '#1E293B',
      wepLight: '#E0F2FE',
      wepMid: '#38BDF8',
      wepDark: '#1E293B',
      cloakTop: '#451A03',
      cloakBot: '#0F172A',
      glow: '#FCD34D',
    },
    draw: (id) => `
      <path d="M94 252 C94 210 140 194 202 200 C258 206 286 232 280 268 C272 292 238 296 214 294 L128 294 C102 290 94 272 94 252 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M112 276 L100 356 L124 356 L134 282 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M150 282 L146 356 L170 356 L172 284 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M214 280 L220 356 L244 356 L236 278 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M252 268 L272 354 L294 352 L270 262 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M156 214 C146 168 152 126 176 110 C206 100 236 112 246 142 C252 174 242 208 230 222 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M132 136 C128 104 160 94 184 114 C172 138 150 150 132 136 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M218 114 C244 94 274 106 270 138 C250 150 228 138 218 114 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M286 42 L260 286" stroke="#475569" stroke-width="9" stroke-linecap="round"/>
      <path d="M286 38 C326 42 340 82 318 114 C296 108 278 88 278 58 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M174 88 C174 58 226 58 226 88 C226 114 214 126 200 126 C186 126 174 114 174 88 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M192 86 C206 54 228 30 218 14 C236 32 230 68 208 98 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.4"/>
      ${eyesGlow(186, 86, 208, 86, '#FCD34D', 1.6)}
    `,
  },

  tidehunter: {
    palette: {
      primary: '#0F766E',
      light: '#2DD4BF',
      dark: '#064E3B',
      secondary: '#B45309',
      trimLight: '#FCD34D',
      trimDark: '#451A03',
      skin: '#148066',
      skinLight: '#34D399',
      skinDark: '#064E3B',
      wepLight: '#94A3B8',
      wepMid: '#475569',
      wepDark: '#1E293B',
      cloakTop: '#047857',
      cloakBot: '#022C22',
      glow: '#5EEAD4',
    },
    draw: (id) => `
      <path d="M110 156 C96 226 114 294 152 318 C202 328 258 304 272 246 C284 186 254 120 198 106 C152 96 120 120 110 156 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="3"/>
      <path d="M148 164 C138 214 146 266 176 286 C210 290 238 264 242 214 C242 174 222 148 192 148 Z" fill="#A7F3D0" opacity="0.45"/>
      <path d="M146 118 C178 138 218 138 244 114 C236 146 214 162 194 162 C172 162 152 146 146 118 Z" fill="#042F2E" stroke="${INK}" stroke-width="2.4"/>
      <path d="M158 126 L166 140 L174 128 L184 144 L194 128 L204 144 L214 128 L226 140 L234 124" stroke="#F8FAFC" stroke-width="2.8" fill="none"/>
      ${eyesGlow(166, 94, 224, 94, '#FDE047', 1.6)}
      <path d="M294 74 L268 292" stroke="url(#wep_${id})" stroke-width="11" stroke-linecap="round"/>
      <path d="M270 84 L318 88" stroke="#94A3B8" stroke-width="9" stroke-linecap="round"/>
      <path d="M222 252 C240 296 288 308 318 270 L328 248 L302 254 L310 272 C286 288 256 282 240 248 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M138 298 L130 358 L166 358 L170 306 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M244 298 L254 358 L218 358 L214 306 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
    `,
  },

  luna: {
    palette: {
      primary: '#2563EB',
      light: '#60A5FA',
      dark: '#1E3A8A',
      secondary: '#CBD5E1',
      trimLight: '#F8FAFC',
      trimDark: '#475569',
      skin: '#E0F2FE',
      skinLight: '#F8FAFC',
      skinDark: '#93C5FD',
      wepLight: '#F8FAFC',
      wepMid: '#93C5FD',
      wepDark: '#1E40AF',
      cloakTop: '#1D4ED8',
      cloakBot: '#0F172A',
      glow: '#93C5FD',
    },
    draw: (id) => `
      <path d="M132 138 C108 210 100 284 122 346 L266 346 C278 274 268 204 248 138 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M156 132 C178 120 206 120 228 132 C236 174 232 222 220 250 L164 250 C152 222 148 174 156 132 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M172 152 L192 204 L212 152 Z" fill="url(#body_${id})"/>
      <path d="M276 74 C332 96 348 168 308 214 C272 246 226 226 232 186 C252 204 282 198 294 172 C308 142 294 106 276 74 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="122" cy="196" r="40" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="122" cy="196" r="24" fill="url(#body_${id})"/>
      <path d="M166 78 C166 46 218 46 218 78 C218 106 204 120 192 120 C180 120 166 106 166 78 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M160 66 C168 38 216 38 224 66 C214 52 170 52 160 66 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.2"/>
      ${eyesGlow(181, 82, 203, 82, '#60A5FA', 1.4)}
      <path d="M166 250 L158 358 L182 358 L186 254 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M218 250 L226 358 L202 358 L198 254 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
    `,
  },

  sniper: {
    palette: {
      primary: '#B45309',
      light: '#F59E0B',
      dark: '#451A03',
      secondary: '#475569',
      trimLight: '#E2E8F0',
      trimDark: '#0F172A',
      skin: '#F3C6A5',
      skinLight: '#FFE4CE',
      skinDark: '#B87E58',
      wepLight: '#E2E8F0',
      wepMid: '#64748B',
      wepDark: '#1E293B',
      cloakTop: '#991B1B',
      cloakBot: '#450A0A',
      glow: '#FDE047',
    },
    draw: (id) => `
      <path d="M140 164 C124 222 120 278 134 316 L248 316 C262 278 258 222 242 164 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M150 144 C178 158 214 158 238 144 C252 166 238 192 204 196 C170 192 142 172 150 144 Z" fill="#DC2626" stroke="${INK}" stroke-width="2.4"/>
      <path d="M154 302 L146 358 L178 358 L180 302 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M230 302 L238 358 L206 358 L204 302 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M98 206 C140 202 184 194 236 184 L346 156 L350 168 L238 198 C184 218 138 236 96 226 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M206 176 L262 162 L264 176 L208 188 Z" fill="#B45309" stroke="${INK}" stroke-width="2.2"/>
      ${armPath('M148 164 C132 184 132 208 152 214 L160 198 C150 192 150 180 158 172 Z', `url(#body_${id})`)}
      ${armPath('M232 164 C246 180 242 200 220 202 L214 188 C228 186 230 178 222 170 Z', `url(#body_${id})`)}
      <path d="M160 112 C160 70 226 70 226 112 C226 142 208 156 192 156 C176 156 160 142 160 112 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M150 96 C158 58 228 58 236 96 C214 82 172 82 150 96 Z" fill="#9A3412" stroke="${INK}" stroke-width="2.4"/>
      <path d="M170 132 C182 166 204 166 216 132 Z" fill="#E2E8F0" stroke="${INK}" stroke-width="2"/>
      <circle cx="180" cy="108" r="12" fill="#B45309" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="180" cy="108" r="7" fill="#38BDF8"/>
      <circle cx="206" cy="108" r="12" fill="#B45309" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="206" cy="108" r="7" fill="#FDE047"/>
    `,
  },

  enigma: {
    palette: {
      primary: '#6D28D9',
      light: '#A78BFA',
      dark: '#2E1065',
      secondary: '#F59E0B',
      trimLight: '#FDE68A',
      trimDark: '#78350F',
      skin: '#4C1D95',
      skinLight: '#8B5CF6',
      skinDark: '#1E1B4B',
      wepLight: '#DDD6FE',
      wepMid: '#4C1D95',
      wepDark: '#020617',
      cloakTop: '#4C1D95',
      cloakBot: '#090D16',
      glow: '#DDD6FE',
    },
    draw: (id) => `
      <path d="M154 202 C144 266 156 320 192 358 C228 320 240 266 230 202 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M148 118 C174 102 210 102 236 118 C246 154 238 198 224 222 C198 232 186 232 160 222 C146 198 138 154 148 118 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="192" cy="216" r="32" fill="#020617" stroke="#FDE68A" stroke-width="3"/>
      <ellipse cx="192" cy="216" rx="56" ry="15" fill="none" stroke="#DDD6FE" stroke-width="2.5"/>
      ${armPath('M146 126 C112 146 106 184 142 212 L152 198 C126 178 130 156 154 140 Z', `url(#skin_${id})`)}
      ${armPath('M238 126 C272 146 278 184 242 212 L232 198 C258 178 254 156 230 140 Z', `url(#skin_${id})`)}
      <path d="M116 176 L142 192" stroke="url(#trim_${id})" stroke-width="9" stroke-linecap="round"/>
      <path d="M268 176 L242 192" stroke="url(#trim_${id})" stroke-width="9" stroke-linecap="round"/>
      <path d="M168 74 C168 42 216 42 216 74 C216 102 204 114 192 114 C180 114 168 102 168 74 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      ${eyesGlow(181, 74, 203, 74, '#FFFFFF', 1.6)}
    `,
  },

  drow_ranger: {
    palette: {
      primary: '#1E40AF',
      light: '#60A5FA',
      dark: '#0F172A',
      secondary: '#E11D48',
      trimLight: '#93C5FD',
      trimDark: '#1E293B',
      skin: '#64748B',
      skinLight: '#94A3B8',
      skinDark: '#334155',
      wepLight: '#E0F2FE',
      wepMid: '#38BDF8',
      wepDark: '#1E3A8A',
      cloakTop: '#1E3A8A',
      cloakBot: '#090D16',
      glow: '#93C5FD',
    },
    draw: (id) => `
      <path d="M138 128 C116 202 108 278 122 346 L258 346 C272 278 264 202 244 128 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M162 132 C180 122 204 122 222 132 C230 174 226 218 214 246 L170 246 C158 218 154 174 162 132 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M254 56 C318 110 318 242 254 298" stroke="url(#wep_${id})" stroke-width="10" stroke-linecap="round" fill="none"/>
      <line x1="254" y1="58" x2="254" y2="296" stroke="#E0F2FE" stroke-width="2.5"/>
      <line x1="168" y1="176" x2="320" y2="176" stroke="#BAE6FD" stroke-width="4" stroke-linecap="round"/>
      <path d="M312 166 L336 176 L312 186 Z" fill="#38BDF8" stroke="${INK}" stroke-width="1.8"/>
      ${armPath('M162 142 C138 158 140 180 172 178 L172 164 C154 164 152 154 168 148 Z', `url(#skin_${id})`)}
      ${armPath('M222 142 C252 154 276 168 296 176 L286 186 C268 176 246 164 220 154 Z', `url(#skin_${id})`)}
      <path d="M154 106 C152 60 174 34 192 32 C210 34 232 60 230 106 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M170 80 C170 58 214 58 214 80 C214 104 202 116 192 116 C182 116 170 104 170 80 Z" fill="url(#skin_${id})"/>
      ${eyesGlow(182, 82, 202, 82, '#E0F2FE', 1.4)}
      <path d="M168 246 L158 358 L182 358 L188 250 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M216 246 L226 358 L202 358 L196 250 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
    `,
  },

  phantom_assassin: {
    palette: {
      primary: '#0F766E',
      light: '#2DD4BF',
      dark: '#042F2E',
      secondary: '#1E293B',
      trimLight: '#5EEAD4',
      trimDark: '#090D16',
      skin: '#94A3B8',
      skinLight: '#CBD5E1',
      skinDark: '#475569',
      wepLight: '#CCFBF1',
      wepMid: '#14B8A6',
      wepDark: '#134E4A',
      cloakTop: '#0F172A',
      cloakBot: '#020617',
      glow: '#5EEAD4',
    },
    draw: (id) => `
      <path d="M162 110 C114 114 78 148 56 194 C94 178 128 158 164 134 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M162 128 C180 116 204 116 222 128 C232 168 228 214 214 244 L170 244 C156 214 152 168 162 128 Z" fill="url(#cloak_${id})" stroke="#0D9488" stroke-width="2.6"/>
      <path d="M128 190 C84 226 48 272 28 318 C64 294 98 258 140 208 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M256 174 C302 122 332 76 352 38 C316 68 282 114 244 164 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.6"/>
      ${armPath('M158 136 C132 154 122 178 134 198 L148 188 C140 174 146 158 164 146 Z', `url(#body_${id})`)}
      ${armPath('M224 136 C250 150 262 162 252 180 L238 170 C244 160 236 152 220 146 Z', `url(#body_${id})`)}
      <path d="M164 76 C164 42 220 42 220 76 C220 106 206 118 192 118 C178 118 164 106 164 76 Z" fill="url(#cloak_${id})" stroke="#2DD4BF" stroke-width="2.6"/>
      <path d="M174 88 L210 88 L204 114 L180 114 Z" fill="#0F766E"/>
      ${eyesGlow(181, 78, 203, 78, '#5EEAD4', 1.6)}
      <path d="M168 244 L144 358 L170 358 L186 248 Z" fill="url(#cloak_${id})" stroke="#0D9488" stroke-width="2.2"/>
      <path d="M214 244 L238 358 L212 358 L198 248 Z" fill="url(#cloak_${id})" stroke="#0D9488" stroke-width="2.2"/>
    `,
  },

  tinker: {
    palette: {
      primary: '#D97706',
      light: '#FBBF24',
      dark: '#78350F',
      secondary: '#0284C7',
      trimLight: '#E2E8F0',
      trimDark: '#334155',
      skin: '#F3C6A5',
      skinLight: '#FFE4CE',
      skinDark: '#B87E58',
      wepLight: '#FEF08A',
      wepMid: '#38BDF8',
      wepDark: '#1E293B',
      cloakTop: '#475569',
      cloakBot: '#1E293B',
      glow: '#FDE047',
    },
    draw: (id) => `
      <path d="M148 156 C96 130 74 96 92 66" stroke="url(#trim_${id})" stroke-width="14" stroke-linecap="round" fill="none"/>
      <path d="M236 156 C288 130 310 96 292 66" stroke="url(#trim_${id})" stroke-width="14" stroke-linecap="round" fill="none"/>
      <circle cx="90" cy="64" r="18" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.6"/>
      <circle cx="294" cy="64" r="18" fill="#38BDF8" stroke="${INK}" stroke-width="2.6"/>
      <path d="M144 148 C166 132 218 132 240 148 C252 198 244 256 226 284 L158 284 C140 256 132 198 144 148 Z" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.8"/>
      <circle cx="192" cy="204" r="22" fill="#0EA5E9" stroke="#FDE047" stroke-width="3"/>
      <path d="M154 284 L144 358 L178 358 L182 284 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M230 284 L240 358 L206 358 L202 284 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M162 110 C162 72 222 72 222 110 C222 138 208 152 192 152 C176 152 162 138 162 110 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M168 130 C180 158 204 158 216 130 Z" fill="#9A3412" stroke="${INK}" stroke-width="2"/>
      <circle cx="178" cy="102" r="14" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="178" cy="102" r="8" fill="#FEF08A"/>
      <circle cx="206" cy="102" r="14" fill="url(#body_${id})" stroke="${INK}" stroke-width="2.4"/>
      <circle cx="206" cy="102" r="8" fill="#FEF08A"/>
    `,
  },

  wraith_king: {
    palette: {
      primary: '#059669',
      light: '#34D399',
      dark: '#022C22',
      secondary: '#D97706',
      trimLight: '#FDE68A',
      trimDark: '#78350F',
      skin: '#10B981',
      skinLight: '#6EE7B7',
      skinDark: '#042F2E',
      wepLight: '#A7F3D0',
      wepMid: '#10B981',
      wepDark: '#064E3B',
      cloakTop: '#7F1D1D',
      cloakBot: '#022C22',
      glow: '#34D399',
    },
    draw: (id) => `
      <path d="M126 130 C102 204 96 280 114 348 L270 348 C284 276 276 204 252 130 Z" fill="url(#cloak_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M144 126 C174 110 210 110 240 126 C248 176 242 230 226 260 L158 260 C142 230 136 176 144 126 Z" fill="#1E293B" stroke="url(#trim_${id})" stroke-width="3.6"/>
      <path d="M168 148 L192 212 L216 148" stroke="#34D399" stroke-width="4.5" fill="none"/>
      <path d="M112 134 C112 98 148 92 168 118 C154 146 132 152 112 134 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M216 118 C236 92 272 98 272 134 C252 152 230 146 216 118 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M286 24 L304 32 L276 242 L254 238 Z" fill="url(#wep_${id})" stroke="${INK}" stroke-width="2.8"/>
      <path d="M242 232 L290 242" stroke="url(#trim_${id})" stroke-width="10" stroke-linecap="round"/>
      <path d="M166 78 C166 48 218 48 218 78 C218 106 206 122 192 124 C178 122 166 106 166 78 Z" fill="url(#skin_${id})" stroke="${INK}" stroke-width="2.6"/>
      <path d="M160 62 L166 26 L180 46 L192 20 L204 46 L218 26 L224 62 Z" fill="url(#trim_${id})" stroke="${INK}" stroke-width="2.4"/>
      <path d="M174 102 C184 134 200 134 210 102 Z" fill="#6EE7B7" stroke="${INK}" stroke-width="2"/>
      ${eyesGlow(181, 80, 203, 80, '#A7F3D0', 1.6)}
      <path d="M160 260 L152 358 L180 358 L184 264 Z" fill="#1E293B" stroke="#B45309" stroke-width="2.4"/>
      <path d="M224 260 L232 358 L204 358 L200 264 Z" fill="#1E293B" stroke="#B45309" stroke-width="2.4"/>
    `,
  },
};

function buildFullHeroSvg(id, spec) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 384" width="384" height="384">
  ${defsBlock(id, spec.palette)}
  ${spec.draw(id)}
</svg>`;
}

function buildPortraitSvg(id, spec) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  ${defsBlock(id, spec.palette)}
  <rect x="0" y="0" width="256" height="256" fill="url(#portBg_${id})"/>
  <g transform="translate(-52, -8) scale(0.96)">
    ${spec.draw(id)}
  </g>
</svg>`;
}

async function main() {
  const force = process.argv.includes('--force');
  fs.mkdirSync(HERO_OUT, { recursive: true });
  fs.mkdirSync(PORTRAIT_OUT, { recursive: true });

  let rendered = 0;
  let skipped = 0;

  for (const [id, spec] of Object.entries(HERO_SPECS)) {
    const heroPath = path.join(HERO_OUT, `${id}.webp`);
    const portPath = path.join(PORTRAIT_OUT, `${id}.webp`);

    if (PRESERVED_AI_IDS.has(id)) {
      skipped += 1;
      continue;
    }

    if (!force && fs.existsSync(heroPath) && fs.existsSync(portPath)) {
      skipped += 1;
      continue;
    }

    const heroSvg = Buffer.from(buildFullHeroSvg(id, spec), 'utf8');
    await sharp(heroSvg)
      .resize(384, 384)
      .webp({ quality: 88, alphaQuality: 92 })
      .toFile(heroPath);

    const portSvg = Buffer.from(buildPortraitSvg(id, spec), 'utf8');
    await sharp(portSvg)
      .resize(256, 256)
      .webp({ quality: 88, alphaQuality: 92 })
      .toFile(portPath);

    rendered += 1;
  }

  console.log(`Painted 2D sprite generation complete: rendered=${rendered}, skipped=${skipped}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

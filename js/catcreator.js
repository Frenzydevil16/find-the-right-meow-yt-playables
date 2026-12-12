/* ==========================================================================
   CREATE YOUR OWN CAT — The Ultimate Cat Creator Minigame (1,000 Fish)
   • Deep SVG Character Renderer (Fur, Patterns, Textures, Body Shapes, Eyes,
     Heterochromia, Ears, Face, Tail, Paws, Headwear, Clothing & Accessories)
   • 360° Rotation Preview (Front · Right · Back · Left) + 6 Backdrops
   • Cat Naming System (2–16 chars, live preview, filter, random cute names)
   • Safe 1,000 Fish Purchase (uses existing GameStorage, anti-double-buy,
     permanent save into Collection & usable in MY CAT / Cat Café / Start!)
   ========================================================================== */

window.GameCatCreator = (function () {
  const PRICE = 1000;
  const INK = '#3E271A';

  // ---- PALETTES & OPTIONS ----
  const FUR_COLORS = [
    { id: 'black',    name: 'Schwarz',  hex: '#2B2633' },
    { id: 'white',    name: 'Weiß',     hex: '#FFFDF8' },
    { id: 'orange',   name: 'Orange',   hex: '#F4A252' },
    { id: 'grey',     name: 'Grau',     hex: '#A4B0C0' },
    { id: 'brown',    name: 'Braun',    hex: '#8C6245' },
    { id: 'cream',    name: 'Creme',    hex: '#F6E3C0' },
    { id: 'pink',     name: 'Sakura',   hex: '#FFB8D2' },
    { id: 'lavender', name: 'Lavendel', hex: '#CBB8F2' },
    { id: 'mint',     name: 'Minze',    hex: '#B4E3CF' }
  ];

  const EYE_COLORS = [
    { id: 'blue',   name: 'Blau',      hex: '#4A9CE6' },
    { id: 'green',  name: 'Grün',      hex: '#57B872' },
    { id: 'yellow', name: 'Gelb',      hex: '#F5CA45' },
    { id: 'amber',  name: 'Bernstein', hex: '#E38832' },
    { id: 'brown',  name: 'Braun',     hex: '#6E452A' },
    { id: 'grey',   name: 'Grau',      hex: '#7C8B9E' },
    { id: 'purple', name: 'Lila',      hex: '#9B65E3' }
  ];

  const INNER_EAR_COLORS = [
    { id: 'pink',     name: 'Rosa',     hex: '#FFB6C9' },
    { id: 'peach',    name: 'Pfirsich', hex: '#F9C8A6' },
    { id: 'lavender', name: 'Lavendel', hex: '#D8C2F5' },
    { id: 'cream',    name: 'Creme',    hex: '#F6E6CA' },
    { id: 'dark',     name: 'Dunkel',   hex: '#6B5561' }
  ];

  const NOSE_COLORS = [
    { id: 'pink',  name: 'Rosa',    hex: '#FF8DA6' },
    { id: 'coral', name: 'Koralle', hex: '#F07575' },
    { id: 'black', name: 'Schwarz', hex: '#382C32' },
    { id: 'brown', name: 'Braun',   hex: '#8A5A44' },
    { id: 'peach', name: 'Pfirsich',hex: '#F5A98E' }
  ];

  const WHISKER_COLORS = [
    { id: 'ink',   name: 'Dunkel', hex: '#3E271A' },
    { id: 'white', name: 'Weiß',   hex: '#FFFFFF' },
    { id: 'gold',  name: 'Gold',   hex: '#D9A036' },
    { id: 'pink',  name: 'Rosa',   hex: '#E07096' }
  ];

  const OUTFIT_COLORS = [
    { id: 'rose',     name: 'Rosa',     hex: '#F48FB1' },
    { id: 'sky',      name: 'Himmel',   hex: '#7EC4F2' },
    { id: 'mint',     name: 'Minze',    hex: '#84D9A8' },
    { id: 'honey',    name: 'Honig',    hex: '#F8CE62' },
    { id: 'lavender', name: 'Lavendel', hex: '#B99CF2' },
    { id: 'crimson',  name: 'Rot',      hex: '#E35B6E' },
    { id: 'navy',     name: 'Dunkel',   hex: '#424E6E' },
    { id: 'cream',    name: 'Creme',    hex: '#FAF0DC' }
  ];

  const PREVIEW_BACKGROUNDS = [
    { id: 'clouds',  name: 'Wolken',   css: 'linear-gradient(180deg, #D2ECFF 0%, #FFEAF2 100%)' },
    { id: 'meadow',  name: 'Wiese',    css: 'linear-gradient(180deg, #CBE8FF 0%, #D9F2CE 68%, #B4DFAA 100%)' },
    { id: 'starry',  name: 'Sterne',   css: 'linear-gradient(180deg, #272052 0%, #4C3882 65%, #7553A6 100%)', dark: true },
    { id: 'sakura',  name: 'Sakura',   css: 'linear-gradient(180deg, #FFD8E8 0%, #FFF2E4 100%)' },
    { id: 'room',    name: 'Zimmer',   css: 'linear-gradient(180deg, #FCECE4 0%, #FCECE4 64%, #E8C9A4 64%, #DEC09A 100%)' },
    { id: 'rainbow', name: 'Traum',    css: 'linear-gradient(135deg, #FFD6E8 0%, #FFF0C2 35%, #D2F5DC 68%, #D4E8FF 100%)' }
  ];

  const RANDOM_NAMES = [
    'Luna', 'Milo', 'Nala', 'Biscuit', 'Coco', 'Mochi', 'Yuki', 'Simba',
    'Kiki', 'Pebbles', 'Muffin', 'Cleo', 'Chai', 'Pudding', 'Sunny', 'Willow',
    'Cookie', 'Boba', 'Maple', 'Olive', 'Loki', 'Pepper', 'Cinnamon', 'Daisy',
    'Misty', 'Noodle', 'Tofu', 'Honey', 'Ziggy', 'Momo', 'Bean', 'Clover',
    'Waffle', 'Nova', 'Pippin', 'Sora'
  ];

  const BLOCKED_WORDS = [
    'fuck', 'shit', 'bitch', 'asshole', 'cunt', 'dick', 'cock', 'pussy', 'slut',
    'whore', 'nazi', 'hitler', 'faggot', 'nigger', 'retard', 'bastard',
    'scheisse', 'scheiße', 'arsch', 'hurensohn', 'fotze', 'wichser', 'schlampe',
    'penis', 'vagina', 'porn', 'sex', 'kill', 'rape'
  ];

  const CATEGORIES = [
    { id: 'fur',         label: 'Fell',     icon: 'catFace' },
    { id: 'eyes',        label: 'Augen',    icon: 'star' },
    { id: 'ears',        label: 'Ohren',    icon: 'paw' },
    { id: 'face',        label: 'Gesicht',  icon: 'heart' },
    { id: 'tail',        label: 'Schwanz',  icon: 'wand' },
    { id: 'paws',        label: 'Pfoten',   icon: 'paw' },
    { id: 'headwear',    label: 'Kopf',     icon: 'ribbon' },
    { id: 'clothing',    label: 'Kleidung', icon: 'shop' },
    { id: 'accessories', label: 'Extras',   icon: 'gift' }
  ];

  function createDefaultConfig() {
    return {
      furColor: '#F6E3C0',
      furSecondary: '#F4A252',
      furThird: '#2B2633',
      furPattern: 'bicolor',     // solid, bicolor, calico, tabby, spotted, tuxedo, siamese, gradient, marbled
      furTexture: 'fluffy',      // short, fluffy, long, curly
      bodyShape: 'classic',      // classic, chubby, slim, kitten

      eyeColor: '#4A9CE6',
      heterochromia: false,
      eyeColorRight: '#57B872',
      eyeShape: 'round',         // round, almond, oval, starry
      eyeExpression: 'cute',     // cute, sleepy, angry, surprised
      pupilStyle: 'normal',      // normal, slit, wide, star

      earShape: 'normal',        // normal, small, large, folded, fluffy
      earColor: 'match',         // 'match' or hex
      innerEarColor: '#FFB6C9',

      muzzleShape: 'classic',    // classic, round, tiny, heart
      noseColor: '#FF8DA6',
      whiskerStyle: 'classic',   // classic, long, curly, none
      whiskerColor: '#3E271A',
      mouthStyle: 'smile',       // smile, happy, blep, serious, surprised
      freckles: false,
      faceMarking: 'none',       // none, forehead_m, eye_patch, heart_mark, blaze
      cheekStyle: 'rosy',        // rosy, sparkle, fluffy, none

      tailShape: 'long',         // long, short, fluffy, curly, striped
      tailColor: 'match',        // 'match' or hex

      pawStyle: 'white_socks',   // match, white_socks, dark_paws, pink_pads, spotted_paws
      pawColor: '#FFFDF8',

      headwear: 'none',          // none, crown, beanie, cap, witch_hat, cowboy_hat, flower_crown, bow, bunny_ears
      headwearColor: '#F48FB1',

      clothing: 'none',          // none, hoodie, sweater, scarf, dress, tshirt, jacket, pajamas, superhero
      clothingColor: '#7EC4F2',

      accFace: 'none',           // none, glasses, sunglasses
      accNeck: 'bell_collar',    // none, necklace, bell_collar, neck_bow
      accBack: 'none',           // none, backpack, mini_backpack, wings, fairy_wings, halo_aura
      accColor: '#F8CE62'
    };
  }

  // ---- MODULE STATE ----
  let config = createDefaultConfig();
  let activeCategory = 'fur';
  let step = 'customize'; // 'customize' | 'preview'
  let viewAngle = 0;      // 0 (Front), 90 (Right), 180 (Back), 270 (Left)
  let previewBgId = 'clouds';
  let catName = '';
  let isPurchasing = false;
  let bound = false;
  let lastCreatedCatId = null;

  /* ========================================================================
     1. DETAILED CUSTOM CAT SVG RENDERER (Used in Creator AND Entire Game!)
     ======================================================================== */
  let svgUidCounter = 1;

  function renderCustomCatSVG(rawCfg, options = {}) {
    const c = Object.assign(createDefaultConfig(), rawCfg || {});
    const uid = `cc${svgUidCounter++}`;
    const mood = options.mood || 'idle';
    const angle = options.angle || 0; // 0, 90, 180, 270
    const isBack = angle === 180;
    const flipX = angle === 270 ? -1 : 1;
    const isSide = angle === 90 || angle === 270;

    // Body dimensions by shape
    let scale = 1.0;
    let bodyW = 42;
    let headRx = 46;
    let headRy = 40;
    if (c.bodyShape === 'chubby') { bodyW = 50; headRx = 49; headRy = 41; }
    else if (c.bodyShape === 'slim') { bodyW = 35; headRx = 42; headRy = 39; }
    else if (c.bodyShape === 'kitten') { scale = 0.88; bodyW = 37; headRx = 48; headRy = 42; }

    const furMain = c.furColor;
    const furSec = c.furSecondary;
    const furThird = c.furThird || '#2B2633';
    const earFill = c.earColor === 'match' ? (c.furPattern === 'siamese' ? furSec : furMain) : c.earColor;
    const tailFill = c.tailColor === 'match' ? (c.furPattern === 'siamese' ? furSec : furMain) : c.tailColor;

    // Gradient / fill defs
    let defs = `
      <linearGradient id="${uid}_grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${furMain}"/>
        <stop offset="100%" stop-color="${furSec}"/>
      </linearGradient>
      <clipPath id="${uid}_headclip">
        <ellipse cx="100" cy="92" rx="${headRx - 1}" ry="${headRy - 1}"/>
      </clipPath>
      <clipPath id="${uid}_bodyclip">
        <path d="M${100 - bodyW} 166 Q${100 - bodyW - 4} 122 100 116 Q${100 + bodyW + 4} 122 ${100 + bodyW} 166 Q100 180 ${100 - bodyW} 166 Z"/>
      </clipPath>
    `;

    const bodyFill = c.furPattern === 'gradient' ? `url(#${uid}_grad)` : furMain;

    // ---- TAIL ----
    let tailSVG = '';
    if (c.tailShape === 'short') {
      tailSVG = `<ellipse cx="144" cy="156" rx="13" ry="11" fill="${tailFill}" stroke="${INK}" stroke-width="3.8"/>`;
    } else if (c.tailShape === 'fluffy') {
      tailSVG = `
        <path d="M134 158 C166 154, 182 126, 168 106 C158 96, 142 108, 149 124 C153 134, 147 146, 134 148 Z"
              fill="${tailFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <circle cx="164" cy="112" r="9" fill="${furSec}" opacity="0.55"/>
      `;
    } else if (c.tailShape === 'curly') {
      tailSVG = `
        <path d="M136 158 C166 156, 178 134, 166 118 C156 106, 140 114, 148 126 C154 134, 164 128, 160 120"
              fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
        <path d="M136 158 C166 156, 178 134, 166 118 C156 106, 140 114, 148 126 C154 134, 164 128, 160 120"
              fill="none" stroke="${tailFill}" stroke-width="6.5" stroke-linecap="round"/>
      `;
    } else if (c.tailShape === 'striped') {
      tailSVG = `
        <path d="M136 158 C168 154, 178 124, 162 112 C152 106, 146 118, 154 126 C160 132, 154 144, 136 146 Z"
              fill="${tailFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        <path d="M150 144 L156 150 M158 132 L166 136 M156 119 L165 121" stroke="${furSec}" stroke-width="4.2" stroke-linecap="round"/>
      `;
    } else {
      // long
      tailSVG = `
        <path d="M136 158 C170 156, 180 124, 164 112 C154 106, 148 118, 156 125 C162 131, 156 145, 136 147 Z"
              fill="${tailFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      `;
    }
    const tailLayer = `<g class="cat-tail">${tailSVG}</g>`;

    // ---- BACK ACCESSORIES (Wings / Backpack / Fantasy Halo) ----
    const backAccLayer = renderCustomBackAccessory(c.accBack, c.accColor, isBack);

    // ---- FUR PATTERNS (Body & Head) ----
    let bodyPatternSVG = '';
    let headPatternSVG = '';
    if (c.furPattern === 'bicolor') {
      bodyPatternSVG = `<ellipse cx="100" cy="155" rx="${bodyW * 0.58}" ry="19" fill="${furSec}"/>`;
      headPatternSVG = `<path d="M52 102 Q74 86 100 100 Q126 86 148 102 L148 138 H52 Z" fill="${furSec}"/>`;
    } else if (c.furPattern === 'calico') {
      bodyPatternSVG = `
        <circle cx="72" cy="142" r="20" fill="${furSec}"/>
        <circle cx="128" cy="154" r="18" fill="${furThird}"/>
        <ellipse cx="100" cy="158" rx="18" ry="14" fill="#FFFDF8" opacity="0.9"/>
      `;
      headPatternSVG = `
        <ellipse cx="66" cy="74" rx="24" ry="20" fill="${furSec}"/>
        <ellipse cx="134" cy="78" rx="22" ry="18" fill="${furThird}"/>
      `;
    } else if (c.furPattern === 'tabby') {
      bodyPatternSVG = `
        <path d="M62 136 Q78 142 64 148 M138 136 Q122 142 136 148 M60 152 Q76 156 64 162 M140 152 Q124 156 136 162"
              stroke="${furSec}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <ellipse cx="100" cy="155" rx="18" ry="15" fill="#FFFDF8" opacity="0.65"/>
      `;
      headPatternSVG = `
        <path d="M88 55 L92 67 M100 53 L100 68 M112 55 L108 67" stroke="${furSec}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M56 88 L68 90 M56 96 L67 97 M144 88 L132 90 M144 96 L133 97" stroke="${furSec}" stroke-width="3.6" stroke-linecap="round"/>
      `;
    } else if (c.furPattern === 'spotted') {
      bodyPatternSVG = `
        <circle cx="76" cy="138" r="7" fill="${furSec}"/><circle cx="122" cy="144" r="8.5" fill="${furSec}"/>
        <circle cx="88" cy="158" r="6" fill="${furSec}"/><circle cx="114" cy="162" r="5.5" fill="${furSec}"/>
      `;
      headPatternSVG = `
        <circle cx="74" cy="68" r="7" fill="${furSec}"/><circle cx="128" cy="74" r="8" fill="${furSec}"/>
        <circle cx="116" cy="60" r="5" fill="${furSec}"/>
      `;
    } else if (c.furPattern === 'tuxedo') {
      bodyPatternSVG = `<path d="M82 124 L100 166 L118 124 Z" fill="#FFFDF8"/>`;
      headPatternSVG = `<ellipse cx="100" cy="112" rx="22" ry="16" fill="#FFFDF8"/>`;
    } else if (c.furPattern === 'siamese') {
      bodyPatternSVG = `<ellipse cx="100" cy="155" rx="22" ry="16" fill="${furMain}" opacity="0.4"/>`;
      headPatternSVG = `<ellipse cx="100" cy="98" rx="26" ry="20" fill="${furSec}" opacity="0.88"/>`;
    } else if (c.furPattern === 'marbled') {
      bodyPatternSVG = `
        <path d="M62 140 Q90 128 110 150 T142 144" fill="none" stroke="${furSec}" stroke-width="9" stroke-linecap="round" opacity="0.68"/>
        <path d="M68 162 Q100 148 132 164" fill="none" stroke="${furThird}" stroke-width="5" stroke-linecap="round" opacity="0.4"/>
      `;
      headPatternSVG = `
        <path d="M60 76 Q85 60 112 74 T144 68" fill="none" stroke="${furSec}" stroke-width="8" stroke-linecap="round" opacity="0.65"/>
      `;
    } else {
      bodyPatternSVG = `<ellipse cx="100" cy="156" rx="${bodyW * 0.48}" ry="15" fill="#FFFFFF" opacity="0.22"/>`;
    }

    // ---- FUR TEXTURE OVERLAYS (Fluffy / Long / Curly) ----
    let textureCheeks = '';
    let textureChest = '';
    if (c.furTexture === 'fluffy') {
      textureCheeks = `
        <path d="M${100 - headRx + 2} 92 L${100 - headRx - 9} 96 L${100 - headRx + 1} 102 L${100 - headRx - 6} 107 L${100 - headRx + 5} 110"
              fill="${bodyFill}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M${100 + headRx - 2} 92 L${100 + headRx + 9} 96 L${100 + headRx - 1} 102 L${100 + headRx + 6} 107 L${100 + headRx - 5} 110"
              fill="${bodyFill}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      `;
      textureChest = `<path d="M82 126 Q100 144 118 126 Q110 146 100 142 Q90 146 82 126 Z" fill="${furSec}" opacity="0.55"/>`;
    } else if (c.furTexture === 'long') {
      textureCheeks = `
        <path d="M${100 - headRx + 4} 88 C${100 - headRx - 14} 96, ${100 - headRx - 12} 118, ${100 - headRx + 10} 118"
              fill="${bodyFill}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M${100 + headRx - 4} 88 C${100 + headRx + 14} 96, ${100 + headRx + 12} 118, ${100 + headRx - 10} 118"
              fill="${bodyFill}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      `;
      textureChest = `<path d="M72 124 Q100 152 128 124 Q118 154 100 150 Q82 154 72 124 Z" fill="${furSec}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
    } else if (c.furTexture === 'curly') {
      textureCheeks = `
        <circle cx="88" cy="54" r="7" fill="${bodyFill}" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="100" cy="51" r="8" fill="${bodyFill}" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="112" cy="54" r="7" fill="${bodyFill}" stroke="${INK}" stroke-width="2.8"/>
      `;
      textureChest = `
        <circle cx="90" cy="134" r="6" fill="${bodyFill}" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="100" cy="137" r="6.5" fill="${bodyFill}" stroke="${INK}" stroke-width="2.2"/>
        <circle cx="110" cy="134" r="6" fill="${bodyFill}" stroke="${INK}" stroke-width="2.2"/>
      `;
    }

    // ---- EARS ----
    const earsSVG = renderCustomEars(c.earShape, earFill, c.innerEarColor, headRx, isBack);

    // ---- PAWS ----
    const pawsSVG = renderCustomPaws(c.pawStyle, c.pawColor, furMain, furSec, isBack);

    // ---- CLOTHING ----
    const clothingSVG = renderCustomClothing(c.clothing, c.clothingColor, bodyW, isBack);

    // ---- NECK ACCESSORY ----
    const neckAccSVG = renderCustomNeckAccessory(c.accNeck, c.accColor, isBack);

    // ---- FACE (Only on Front / 3/4 views) ----
    let faceSVG = '';
    if (!isBack) {
      faceSVG = `
        ${renderCustomFaceMarking(c.faceMarking, furSec)}
        ${renderCustomCheeks(c.cheekStyle)}
        ${renderCustomMuzzle(c.muzzleShape, furSec, c.furPattern)}
        ${renderCustomWhiskers(c.whiskerStyle, c.whiskerColor)}
        ${renderCustomEyes(c, mood)}
        <polygon points="95.5,100 104.5,100 100,105.4" fill="${c.noseColor}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        ${renderCustomMouth(c.mouthStyle, mood)}
        ${c.freckles ? `
          <g fill="${INK}" opacity="0.55">
            <circle cx="71" cy="103" r="1.4"/><circle cx="76" cy="106" r="1.4"/><circle cx="67" cy="107" r="1.3"/>
            <circle cx="129" cy="103" r="1.4"/><circle cx="124" cy="106" r="1.4"/><circle cx="133" cy="107" r="1.3"/>
          </g>` : ''}
        ${renderCustomFaceAccessory(c.accFace, c.accColor)}
      `;
    }

    // ---- HEADWEAR ----
    const headwearSVG = renderCustomHeadwear(c.headwear, c.headwearColor, headRy);

    const torsoPath = `M${100 - bodyW} 166 Q${100 - bodyW - 4} 122 100 116 Q${100 + bodyW + 4} 122 ${100 + bodyW} 166 Q100 180 ${100 - bodyW} 166 Z`;

    // Slight horizontal shift for 3/4 view angle
    const headShiftX = isSide ? 4 : 0;

    return `
      <svg viewBox="0 0 200 200" class="cat-svg custom-cat-svg anim-bounce mood-${mood}" aria-hidden="true">
        <defs>${defs}</defs>
        <g transform="translate(100,105) scale(${scale * flipX}, ${scale}) translate(-100,-105)">
          <ellipse cx="100" cy="181" rx="${bodyW + 6}" ry="9" fill="#3E271A" opacity="0.14"/>

          ${!isBack ? tailLayer : ''}
          ${!isBack ? backAccLayer : ''}

          <g class="cat-body-group">
            <path d="${torsoPath}" fill="${bodyFill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
            <g clip-path="url(#${uid}_bodyclip)">${bodyPatternSVG}</g>
            <path d="${torsoPath}" fill="none" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
            ${!isBack ? textureChest : ''}
            ${clothingSVG}
            ${pawsSVG}
            ${neckAccSVG}

            <g class="cat-head-group" transform="translate(${headShiftX}, 0)">
              ${earsSVG}
              ${textureCheeks}
              <ellipse cx="100" cy="92" rx="${headRx}" ry="${headRy}" fill="${bodyFill}" stroke="${INK}" stroke-width="4"/>
              <g clip-path="url(#${uid}_headclip)">${headPatternSVG}</g>
              <ellipse cx="100" cy="92" rx="${headRx}" ry="${headRy}" fill="none" stroke="${INK}" stroke-width="4"/>
              <path d="M76 62 Q100 55 124 62" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.28"/>
              ${faceSVG}
              ${headwearSVG}
            </g>
          </g>

          ${isBack ? backAccLayer : ''}
          ${isBack ? tailLayer : ''}
        </g>

        ${mood === 'sleeping' ? `
          <g class="cat-zzz" fill="#7D6BC4" font-family="Fredoka, sans-serif" font-weight="700">
            <text x="148" y="64" font-size="18">z</text>
            <text x="163" y="46" font-size="14" opacity="0.8">z</text>
          </g>` : ''}
        ${(options.showSparkles || c.accBack === 'halo_aura') ? `
          <g class="cat-sparkles">
            <path d="M24 52 L27 59 L34 62 L27 65 L24 72 L21 65 L14 62 L21 59 Z" fill="#F6D568"/>
            <path d="M174 60 L176 65 L181 67 L176 69 L174 74 L172 69 L167 67 L172 65 Z" fill="#F29DBB"/>
          </g>` : ''}
      </svg>
    `;
  }

  function renderCustomEars(shape, earFill, innerFill, headRx, isBack) {
    const inner = (pts) => isBack ? '' : `<polygon points="${pts}" fill="${innerFill}"/>`;
    if (shape === 'small') {
      return `
        <g class="cat-ears">
          <path d="M64 66 L58 44 L80 57 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          ${inner('64,62 61,49 75,58')}
          <path d="M136 66 L142 44 L120 57 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          ${inner('136,62 139,49 125,58')}
        </g>`;
    }
    if (shape === 'large') {
      return `
        <g class="cat-ears">
          <path d="M56 76 L44 26 L86 55 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
          ${inner('58,70 50,36 80,57')}
          <path d="M144 76 L156 26 L114 55 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
          ${inner('142,70 150,36 120,57')}
        </g>`;
    }
    if (shape === 'folded') {
      return `
        <g class="cat-ears">
          <path d="M58 68 Q46 50 62 46 Q74 44 82 58 Q68 62 58 68 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
          <path d="M142 68 Q154 50 138 46 Q126 44 118 58 Q132 62 142 68 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        </g>`;
    }
    if (shape === 'fluffy') {
      return `
        <g class="cat-ears">
          <path d="M58 72 L52 34 L84 56 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
          ${inner('61,66 57,43 79,57')}
          <path d="M52 34 L47 26 L56 30" fill="${earFill}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M142 72 L148 34 L116 56 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
          ${inner('139,66 143,43 121,57')}
          <path d="M148 34 L153 26 L144 30" fill="${earFill}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
        </g>`;
    }
    // normal pointed
    return `
      <g class="cat-ears">
        <path d="M58 72 L54 36 L84 56 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        ${inner('61,67 58,44 79,57')}
        <path d="M142 72 L146 36 L116 56 Z" fill="${earFill}" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
        ${inner('139,67 142,44 121,57')}
      </g>`;
  }

  function renderCustomEyes(c, mood) {
    if (mood === 'sleeping') {
      return `
        <g stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round">
          <path d="M72 91 Q80 98 88 91"/>
          <path d="M112 91 Q120 98 128 91"/>
        </g>`;
    }
    if (mood === 'happy' || mood === 'victory') {
      return `
        <g stroke="${INK}" stroke-width="3.8" fill="none" stroke-linecap="round">
          <path d="M72 93 Q80 83 88 93"/>
          <path d="M112 93 Q120 83 128 93"/>
        </g>`;
    }

    const leftColor = c.eyeColor;
    const rightColor = c.heterochromia ? c.eyeColorRight : c.eyeColor;

    let rx = 8.4, ry = 8.8;
    if (c.eyeShape === 'almond') { rx = 9.6; ry = 6.6; }
    else if (c.eyeShape === 'oval') { rx = 7.4; ry = 10.2; }
    else if (c.eyeShape === 'starry') { rx = 9.4; ry = 9.8; }

    function oneEye(cx, irisColor) {
      let pupil = '';
      if (c.pupilStyle === 'slit') {
        pupil = `<ellipse cx="${cx}" cy="90" rx="2.1" ry="${ry * 0.72}" fill="${INK}"/>`;
      } else if (c.pupilStyle === 'wide') {
        pupil = `<circle cx="${cx}" cy="90" r="${Math.min(rx, ry) * 0.72}" fill="${INK}"/>`;
      } else if (c.pupilStyle === 'star') {
        pupil = `
          <circle cx="${cx}" cy="90" r="${Math.min(rx, ry) * 0.56}" fill="${INK}"/>
          <path d="M${cx} 86 L${cx + 1.4} 89 L${cx + 4.2} 90 L${cx + 1.4} 91 L${cx} 94 L${cx - 1.4} 91 L${cx - 4.2} 90 L${cx - 1.4} 89 Z" fill="#FFFDF8"/>
        `;
      } else {
        pupil = `<circle cx="${cx}" cy="90" r="${Math.min(rx, ry) * 0.52}" fill="${INK}"/>`;
      }

      let lid = '';
      if (c.eyeExpression === 'sleepy') {
        lid = `<path d="M${cx - rx - 1} 86 H${cx + rx + 1} V80 H${cx - rx - 1} Z" fill="${c.furColor}"/>
               <line x1="${cx - rx}" y1="86" x2="${cx + rx}" y2="86" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
      } else if (c.eyeExpression === 'angry') {
        const slope = cx < 100 ? `M${cx - rx} 81 L${cx + rx} 87` : `M${cx - rx} 87 L${cx + rx} 81`;
        lid = `<path d="${slope}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
      } else if (c.eyeExpression === 'surprised') {
        lid = `<ellipse cx="${cx}" cy="90" rx="${rx + 1.8}" ry="${ry + 1.8}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
      }

      return `
        <g>
          <ellipse cx="${cx}" cy="90" rx="${rx}" ry="${ry}" fill="${irisColor}" stroke="${INK}" stroke-width="2.6"/>
          ${pupil}
          <circle cx="${cx - 2.6}" cy="86.5" r="2.6" fill="#FFFFFF"/>
          ${c.eyeShape === 'starry' ? `<circle cx="${cx + 3}" cy="93.5" r="1.5" fill="#FFFFFF"/>` : ''}
          ${lid}
        </g>
      `;
    }

    return `<g class="cat-eyes-blink">${oneEye(80, leftColor)}${oneEye(120, rightColor)}</g>`;
  }

  function renderCustomMuzzle(shape, furSec, pattern) {
    const fill = pattern === 'tuxedo' ? '#FFFDF8' : (pattern === 'siamese' ? furSec : '#FFFFFF');
    const op = pattern === 'tuxedo' ? '0.95' : '0.35';
    if (shape === 'round') {
      return `<ellipse cx="93" cy="107" rx="10" ry="7.5" fill="${fill}" opacity="${op}"/><ellipse cx="107" cy="107" rx="10" ry="7.5" fill="${fill}" opacity="${op}"/>`;
    }
    if (shape === 'tiny') {
      return `<ellipse cx="100" cy="106" rx="11" ry="6" fill="${fill}" opacity="${op}"/>`;
    }
    if (shape === 'heart') {
      return `<path d="M100 114 C88 108 86 98 94 98 C97 98 99 100 100 102 C101 100 103 98 106 98 C114 98 112 108 100 114 Z" fill="${fill}" opacity="${op}"/>`;
    }
    return `<ellipse cx="100" cy="107" rx="16" ry="8.5" fill="${fill}" opacity="${op}"/>`;
  }

  function renderCustomWhiskers(style, color) {
    if (style === 'none') return '';
    if (style === 'long') {
      return `
        <g stroke="${color}" stroke-width="2.2" stroke-linecap="round" opacity="0.82">
          <line x1="34" y1="95" x2="58" y2="99"/><line x1="32" y1="104" x2="58" y2="104"/><line x1="36" y1="113" x2="59" y2="109"/>
          <line x1="166" y1="95" x2="142" y2="99"/><line x1="168" y1="104" x2="142" y2="104"/><line x1="164" y1="113" x2="141" y2="109"/>
        </g>`;
    }
    if (style === 'curly') {
      return `
        <g stroke="${color}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.85">
          <path d="M58 99 Q46 94 42 100 Q40 104 45 104"/>
          <path d="M58 107 Q46 112 43 108"/>
          <path d="M142 99 Q154 94 158 100 Q160 104 155 104"/>
          <path d="M142 107 Q154 112 157 108"/>
        </g>`;
    }
    return `
      <g stroke="${color}" stroke-width="2.3" stroke-linecap="round" opacity="0.78">
        <line x1="43" y1="98" x2="58" y2="100"/><line x1="45" y1="107" x2="58" y2="106"/>
        <line x1="157" y1="98" x2="142" y2="100"/><line x1="155" y1="107" x2="142" y2="106"/>
      </g>`;
  }

  function renderCustomMouth(style, mood) {
    if (mood === 'eating') {
      return `<circle cx="100" cy="111" r="4.5" fill="#E87A8E" stroke="${INK}" stroke-width="2"/>`;
    }
    if (style === 'happy') {
      return `<path d="M91 107 Q100 118 109 107 Z" fill="#F28AA2" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round"/>`;
    }
    if (style === 'blep') {
      return `
        <path d="M92 107 Q96 111 100 107 Q104 111 108 107" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M97 108 Q100 117 103 108 Z" fill="#FF7EA3" stroke="${INK}" stroke-width="1.8"/>
      `;
    }
    if (style === 'serious') {
      return `<line x1="94" y1="109" x2="106" y2="109" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
    if (style === 'surprised') {
      return `<ellipse cx="100" cy="110" rx="4.2" ry="5.2" fill="#E87A8E" stroke="${INK}" stroke-width="2.2"/>`;
    }
    return `<path d="M91 107 Q95.5 113 100 107.5 Q104.5 113 109 107" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
  }

  function renderCustomFaceMarking(marking, color) {
    if (marking === 'forehead_m') {
      return `<path d="M88 64 L93 72 L100 65 L107 72 L112 64" fill="none" stroke="${color}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    if (marking === 'eye_patch') {
      return `<ellipse cx="80" cy="90" rx="16" ry="14" fill="${color}" opacity="0.82"/>`;
    }
    if (marking === 'heart_mark') {
      return `<path d="M100 72 C95 66 90 69 94 74 L100 79 L106 74 C110 69 105 66 100 72 Z" fill="${color}"/>`;
    }
    if (marking === 'blaze') {
      return `<path d="M100 54 L93 92 L100 100 L107 92 Z" fill="#FFFDF8" opacity="0.82"/>`;
    }
    return '';
  }

  function renderCustomCheeks(style) {
    if (style === 'none') return '';
    if (style === 'sparkle') {
      return `
        <ellipse cx="64" cy="105" rx="8" ry="4.5" fill="#FF9EB8" opacity="0.58"/>
        <ellipse cx="136" cy="105" rx="8" ry="4.5" fill="#FF9EB8" opacity="0.58"/>
        <circle cx="62" cy="104" r="1.8" fill="#FFF6B8"/><circle cx="138" cy="104" r="1.8" fill="#FFF6B8"/>
      `;
    }
    if (style === 'fluffy') {
      return `
        <path d="M58 103 L64 106 L58 109 M142 103 L136 106 L142 109" stroke="#FF8FA8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      `;
    }
    return `
      <ellipse cx="64" cy="105" rx="8.5" ry="4.8" fill="#FF9AB5" opacity="0.6"/>
      <ellipse cx="136" cy="105" rx="8.5" ry="4.8" fill="#FF9AB5" opacity="0.6"/>
    `;
  }

  function renderCustomPaws(style, customColor, furMain, furSec, isBack) {
    let fill = furMain;
    if (style === 'white_socks') fill = '#FFFDF8';
    else if (style === 'dark_paws') fill = '#322B36';
    else if (style === 'pink_pads') fill = customColor || '#FFFDF8';
    else if (style === 'spotted_paws') fill = customColor || furSec;

    const pads = (!isBack && style === 'pink_pads') ? `
      <circle cx="78" cy="173" r="3.4" fill="#FFA0B8"/>
      <circle cx="74" cy="168.5" r="1.6" fill="#FFA0B8"/><circle cx="78" cy="167.5" r="1.6" fill="#FFA0B8"/><circle cx="82" cy="168.5" r="1.6" fill="#FFA0B8"/>
      <circle cx="122" cy="173" r="3.4" fill="#FFA0B8"/>
      <circle cx="118" cy="168.5" r="1.6" fill="#FFA0B8"/><circle cx="122" cy="167.5" r="1.6" fill="#FFA0B8"/><circle cx="126" cy="168.5" r="1.6" fill="#FFA0B8"/>
    ` : '';

    const spots = style === 'spotted_paws' ? `
      <circle cx="74" cy="171" r="2.6" fill="${furMain}"/><circle cx="126" cy="172" r="2.6" fill="${furMain}"/>
    ` : '';

    return `
      <g class="cat-paws">
        <ellipse cx="78" cy="172" rx="13.5" ry="9" fill="${fill}" stroke="${INK}" stroke-width="3.6"/>
        <ellipse cx="122" cy="172" rx="13.5" ry="9" fill="${fill}" stroke="${INK}" stroke-width="3.6"/>
        ${pads}${spots}
        ${!pads ? `
          <line x1="75" y1="172" x2="75" y2="177.5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
          <line x1="81" y1="172" x2="81" y2="177.5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
          <line x1="119" y1="172" x2="119" y2="177.5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
          <line x1="125" y1="172" x2="125" y2="177.5" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` : ''}
      </g>`;
  }

  function renderCustomHeadwear(item, color, headRy) {
    if (!item || item === 'none') return '';
    switch (item) {
      case 'crown':
        return `<g>
          <path d="M77 54 L81 30 L92 43 L100 26 L108 43 L119 30 L123 54 Z" fill="${color}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
          <circle cx="100" cy="45" r="3.4" fill="#E86684" stroke="${INK}" stroke-width="1.5"/>
          <circle cx="88" cy="47" r="2.4" fill="#70BBE8"/><circle cx="112" cy="47" r="2.4" fill="#70BBE8"/>
        </g>`;
      case 'beanie':
        return `<g>
          <path d="M64 64 C66 36, 134 36, 136 64 Z" fill="${color}" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          <rect x="61" y="57" width="78" height="12" rx="6" fill="#FFFDF8" stroke="${INK}" stroke-width="3.2"/>
          <circle cx="100" cy="34" r="8.5" fill="#FFFDF8" stroke="${INK}" stroke-width="3.2"/>
        </g>`;
      case 'cap':
        return `<g>
          <path d="M66 62 C68 38, 132 38, 134 62 Z" fill="${color}" stroke="${INK}" stroke-width="3.6"/>
          <path d="M64 61 Q105 55 148 64 Q122 70 64 61 Z" fill="${color}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="100" cy="41" r="3.8" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/>
        </g>`;
      case 'witch_hat':
        return `<g>
          <ellipse cx="100" cy="56" rx="46" ry="10" fill="#46386B" stroke="${INK}" stroke-width="3.5"/>
          <path d="M72 54 L96 12 L126 54 Z" fill="#5A4887" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
          <path d="M77 48 Q100 54 123 48" fill="none" stroke="${color}" stroke-width="5.5"/>
          <rect x="95" y="45" width="10" height="8" rx="1.5" fill="#F6D568" stroke="${INK}" stroke-width="2"/>
        </g>`;
      case 'cowboy_hat':
        return `<g>
          <path d="M52 56 Q100 68 148 56 Q142 46 126 51 L118 32 Q100 40 82 32 L74 51 Q58 46 52 56 Z"
                fill="#C48852" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M76 50 Q100 56 124 50" fill="none" stroke="${color}" stroke-width="4.5"/>
        </g>`;
      case 'flower_crown':
        return `<g>
          <path d="M68 58 Q100 48 132 58" fill="none" stroke="#6FA868" stroke-width="5" stroke-linecap="round"/>
          <circle cx="76" cy="55" r="7" fill="${color}" stroke="${INK}" stroke-width="2.4"/><circle cx="76" cy="55" r="2.6" fill="#FFE066"/>
          <circle cx="100" cy="50" r="8" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/><circle cx="100" cy="50" r="3" fill="#FFE066"/>
          <circle cx="124" cy="55" r="7" fill="#A4D4F4" stroke="${INK}" stroke-width="2.4"/><circle cx="124" cy="55" r="2.6" fill="#FFE066"/>
        </g>`;
      case 'bow':
        return `<g>
          <path d="M100 54 L76 42 C72 52 72 60 78 64 Z" fill="${color}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M100 54 L124 42 C128 52 128 60 122 64 Z" fill="${color}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
          <circle cx="100" cy="54" r="6" fill="#FFFDF8" stroke="${INK}" stroke-width="3"/>
        </g>`;
      case 'bunny_ears':
        return `<g>
          <ellipse cx="84" cy="28" rx="9" ry="24" transform="rotate(-12 84 28)" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
          <ellipse cx="84" cy="30" rx="4.5" ry="15" transform="rotate(-12 84 30)" fill="${color}"/>
          <ellipse cx="116" cy="28" rx="9" ry="24" transform="rotate(12 116 28)" fill="#FFFDF8" stroke="${INK}" stroke-width="3.4"/>
          <ellipse cx="116" cy="30" rx="4.5" ry="15" transform="rotate(12 116 30)" fill="${color}"/>
        </g>`;
      default: return '';
    }
  }

  function renderCustomClothing(item, color, bodyW, isBack) {
    if (!item || item === 'none') return '';
    const left = 100 - bodyW + 2;
    const right = 100 + bodyW - 2;
    switch (item) {
      case 'hoodie':
        return `<g>
          <path d="M${left} 166 Q${left - 2} 132 100 126 Q${right + 2} 132 ${right} 166 Q100 176 ${left} 166 Z"
                fill="${color}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
          ${!isBack ? `
            <path d="M84 152 H116 L113 166 H87 Z" fill="rgba(255,255,255,0.35)" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
            <line x1="94" y1="130" x2="94" y2="144" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="106" y1="130" x2="106" y2="144" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round"/>` : `
            <path d="M76 126 Q100 144 124 126" fill="${color}" stroke="${INK}" stroke-width="3.2"/>`}
        </g>`;
      case 'sweater':
        return `<g>
          <path d="M${left} 166 Q${left - 2} 132 100 126 Q${right + 2} 132 ${right} 166 Q100 176 ${left} 166 Z"
                fill="${color}" stroke="${INK}" stroke-width="3.5"/>
          <path d="M${left + 6} 144 Q100 152 ${right - 6} 144 M${left + 4} 156 Q100 164 ${right - 4} 156"
                fill="none" stroke="#FFFDF8" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round"/>
        </g>`;
      case 'scarf':
        return `<g>
          <path d="M64 124 Q100 142 136 124 Q138 136 100 148 Q62 136 64 124 Z" fill="${color}" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
          ${!isBack ? `<rect x="108" y="134" width="14" height="28" rx="5" fill="${color}" stroke="${INK}" stroke-width="3"/>` : ''}
        </g>`;
      case 'dress':
        return `<g>
          <path d="M74 128 L${left - 6} 170 Q100 182 ${right + 6} 170 L126 128 Q100 136 74 128 Z"
                fill="${color}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M72 146 Q100 154 128 146" fill="none" stroke="#FFFDF8" stroke-width="4"/>
          ${!isBack ? `<circle cx="100" cy="148" r="4.5" fill="#FFFDF8" stroke="${INK}" stroke-width="2"/>` : ''}
        </g>`;
      case 'tshirt':
        return `<g>
          <path d="M${left + 2} 163 Q${left} 133 100 128 Q${right} 133 ${right - 2} 163 Q100 172 ${left + 2} 163 Z"
                fill="${color}" stroke="${INK}" stroke-width="3.4"/>
          ${!isBack ? `<path d="M100 142 L103 148 L109 149 L104 153 L106 159 L100 156 L94 159 L96 153 L91 149 L97 148 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="1.6"/>` : ''}
        </g>`;
      case 'jacket':
        return `<g>
          <path d="M${left} 166 Q${left - 3} 130 100 126 Q${right + 3} 130 ${right} 166 Q100 175 ${left} 166 Z"
                fill="${color}" stroke="${INK}" stroke-width="3.6"/>
          ${!isBack ? `
            <path d="M92 128 L100 166 L108 128 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.4"/>
            <line x1="100" y1="132" x2="100" y2="166" stroke="${INK}" stroke-width="2.4"/>` : ''}
        </g>`;
      case 'pajamas':
        return `<g>
          <path d="M${left} 167 Q${left - 2} 132 100 126 Q${right + 2} 132 ${right} 167 Q100 176 ${left} 167 Z"
                fill="${color}" stroke="${INK}" stroke-width="3.5"/>
          <circle cx="84" cy="146" r="3.4" fill="#FFF6B8"/><circle cx="114" cy="154" r="3.4" fill="#FFF6B8"/>
          <circle cx="102" cy="140" r="2.6" fill="#FFFFFF"/><circle cx="88" cy="160" r="2.6" fill="#FFFFFF"/>
        </g>`;
      case 'superhero':
        return `<g>
          <path d="M${left} 166 Q${left - 2} 132 100 126 Q${right + 2} 132 ${right} 166 Q100 176 ${left} 166 Z"
                fill="${color}" stroke="${INK}" stroke-width="3.6"/>
          ${!isBack ? `
            <polygon points="100,136 112,146 100,160 88,146" fill="#FFE066" stroke="${INK}" stroke-width="2.4"/>
            <polygon points="102,140 96,148 100,148 98,155 104,147 100,147" fill="#E35B6E"/>` : ''}
        </g>`;
      default: return '';
    }
  }

  function renderCustomFaceAccessory(item, color) {
    if (!item || item === 'none') return '';
    if (item === 'glasses') {
      return `<g fill="rgba(255,255,255,0.3)" stroke="${INK}" stroke-width="3.2">
        <circle cx="80" cy="90" r="13.5"/><circle cx="120" cy="90" r="13.5"/>
        <line x1="93.5" y1="90" x2="106.5" y2="90"/>
      </g>`;
    }
    if (item === 'sunglasses') {
      return `<g>
        <rect x="65" y="81" width="29" height="17" rx="7" fill="#2A2634" stroke="${INK}" stroke-width="3"/>
        <rect x="106" y="81" width="29" height="17" rx="7" fill="#2A2634" stroke="${INK}" stroke-width="3"/>
        <line x1="94" y1="88" x2="106" y2="88" stroke="${INK}" stroke-width="3.2"/>
        <line x1="71" y1="85" x2="77" y2="94" stroke="#FFFFFF" stroke-width="2.2" opacity="0.45"/>
        <line x1="112" y1="85" x2="118" y2="94" stroke="#FFFFFF" stroke-width="2.2" opacity="0.45"/>
      </g>`;
    }
    return '';
  }

  function renderCustomNeckAccessory(item, color, isBack) {
    if (!item || item === 'none') return '';
    if (item === 'bell_collar') {
      return `<g>
        <path d="M68 124 Q100 139 132 124" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
        <path d="M68 124 Q100 139 132 124" fill="none" stroke="${color}" stroke-width="6.5" stroke-linecap="round"/>
        ${!isBack ? `<circle cx="100" cy="135" r="8" fill="#F8CE62" stroke="${INK}" stroke-width="2.8"/><circle cx="100" cy="137" r="1.8" fill="${INK}"/>` : ''}
      </g>`;
    }
    if (item === 'necklace') {
      return `<g fill="#FFFDF8" stroke="${INK}" stroke-width="2">
        <circle cx="76" cy="128" r="4.2"/><circle cx="85" cy="133" r="4.2"/><circle cx="95" cy="135" r="4.2"/>
        <circle cx="105" cy="135" r="4.2"/><circle cx="115" cy="133" r="4.2"/><circle cx="124" cy="128" r="4.2"/>
        ${!isBack ? `<polygon points="100,138 106,146 100,152 94,146" fill="${color}"/>` : ''}
      </g>`;
    }
    if (item === 'neck_bow' && !isBack) {
      return `<g>
        <path d="M100 134 L82 125 L82 143 Z" fill="${color}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M100 134 L118 125 L118 143 Z" fill="${color}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <circle cx="100" cy="134" r="4.8" fill="#FFFDF8" stroke="${INK}" stroke-width="2.5"/>
      </g>`;
    }
    return '';
  }

  function renderCustomBackAccessory(item, color, isBack) {
    if (!item || item === 'none') return '';
    if (item === 'wings') {
      return `<g class="acc-wings">
        <path d="M56 128 C20 104, 10 134, 26 148 C18 158, 34 168, 56 154 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M144 128 C180 104, 190 134, 174 148 C182 158, 166 168, 144 154 Z" fill="#FFFDF8" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
      </g>`;
    }
    if (item === 'fairy_wings') {
      return `<g class="acc-wings">
        <path d="M56 124 C14 90, 6 128, 34 146 C18 158, 32 174, 58 156 Z" fill="${color}" fill-opacity="0.88" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <path d="M144 124 C186 90, 194 128, 166 146 C182 158, 168 174, 142 156 Z" fill="${color}" fill-opacity="0.88" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
        <circle cx="34" cy="128" r="4.5" fill="#FFF6B8"/><circle cx="166" cy="128" r="4.5" fill="#FFF6B8"/>
      </g>`;
    }
    if (item === 'backpack') {
      if (isBack) {
        return `<g>
          <rect x="70" y="124" width="60" height="44" rx="14" fill="${color}" stroke="${INK}" stroke-width="3.6"/>
          <rect x="78" y="144" width="44" height="16" rx="6" fill="#FFFDF8" opacity="0.6" stroke="${INK}" stroke-width="2.4"/>
          <path d="M88 124 Q100 112 112 124" fill="none" stroke="${INK}" stroke-width="3.4"/>
        </g>`;
      }
      return `<g>
        <rect x="46" y="130" width="22" height="36" rx="10" fill="${color}" stroke="${INK}" stroke-width="3.4"/>
        <rect x="132" y="130" width="22" height="36" rx="10" fill="${color}" stroke="${INK}" stroke-width="3.4"/>
      </g>`;
    }
    if (item === 'mini_backpack') {
      if (isBack) {
        return `<g>
          <rect x="80" y="130" width="40" height="32" rx="11" fill="${color}" stroke="${INK}" stroke-width="3.4"/>
          <circle cx="100" cy="146" r="5" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2"/>
        </g>`;
      }
      return `<g>
        <rect x="52" y="136" width="16" height="24" rx="7" fill="${color}" stroke="${INK}" stroke-width="3"/>
        <rect x="132" y="136" width="16" height="24" rx="7" fill="${color}" stroke="${INK}" stroke-width="3"/>
      </g>`;
    }
    if (item === 'halo_aura') {
      return `<g>
        <ellipse cx="100" cy="22" rx="28" ry="7" fill="none" stroke="#FFE066" stroke-width="5"/>
        <ellipse cx="100" cy="22" rx="28" ry="7" fill="none" stroke="#FFFDF8" stroke-width="2"/>
        <circle cx="38" cy="96" r="5" fill="#FFE066" opacity="0.85"/>
        <circle cx="162" cy="96" r="5" fill="#FFB8D2" opacity="0.85"/>
      </g>`;
    }
    return '';
  }

  /* ========================================================================
     2. NAME VALIDATION & RANDOM NAME GENERATOR
     ======================================================================== */
  function validateName(raw) {
    const trimmed = String(raw || '').trim().replace(/\s+/g, ' ');
    if (trimmed.length < 2) return { ok: false, msg: 'Bitte gib mindestens 2 Zeichen ein.' };
    if (trimmed.length > 16) return { ok: false, msg: 'Maximal 16 Zeichen erlaubt.' };
    if (!/^[a-zA-Z0-9äöüÄÖÜß ]+$/.test(trimmed)) {
      return { ok: false, msg: 'Nur Buchstaben, Zahlen und Leerzeichen erlaubt.' };
    }
    const lower = trimmed.toLowerCase().replace(/\s+/g, '');
    for (const bad of BLOCKED_WORDS) {
      if (lower.includes(bad)) {
        return { ok: false, msg: 'Bitte wähle einen freundlichen Katzennamen!' };
      }
    }
    return { ok: true, cleaned: trimmed };
  }

  function pickRandomName() {
    const pick = RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
    catName = pick;
    const inp = document.getElementById('cc-name-input');
    if (inp) inp.value = pick;
    updateNameUI();
    if (window.GameAudio) window.GameAudio.playClick();
  }

  /* ========================================================================
     3. STUDIO LIFECYCLE & RANDOMIZER / RESET / ROTATE
     ======================================================================== */
  function enter() {
    bindEventsOnce();
    step = 'customize';
    viewAngle = 0;
    isPurchasing = false;
    renderAll();
  }

  function leave() {
    isPurchasing = false;
    closeConfirmModal();
    closeSuccessModal();
  }

  function randomizeCat() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    config = {
      furColor: pick(FUR_COLORS).hex,
      furSecondary: pick(FUR_COLORS).hex,
      furThird: pick(FUR_COLORS).hex,
      furPattern: pick(['solid', 'bicolor', 'calico', 'tabby', 'spotted', 'tuxedo', 'siamese', 'gradient', 'marbled']),
      furTexture: pick(['short', 'fluffy', 'long', 'curly']),
      bodyShape: pick(['classic', 'chubby', 'slim', 'kitten']),

      eyeColor: pick(EYE_COLORS).hex,
      heterochromia: Math.random() < 0.28,
      eyeColorRight: pick(EYE_COLORS).hex,
      eyeShape: pick(['round', 'almond', 'oval', 'starry']),
      eyeExpression: pick(['cute', 'cute', 'sleepy', 'angry', 'surprised']),
      pupilStyle: pick(['normal', 'slit', 'wide', 'star']),

      earShape: pick(['normal', 'small', 'large', 'folded', 'fluffy']),
      earColor: Math.random() < 0.75 ? 'match' : pick(FUR_COLORS).hex,
      innerEarColor: pick(INNER_EAR_COLORS).hex,

      muzzleShape: pick(['classic', 'round', 'tiny', 'heart']),
      noseColor: pick(NOSE_COLORS).hex,
      whiskerStyle: pick(['classic', 'long', 'curly', 'none']),
      whiskerColor: pick(WHISKER_COLORS).hex,
      mouthStyle: pick(['smile', 'happy', 'blep', 'serious', 'surprised']),
      freckles: Math.random() < 0.35,
      faceMarking: pick(['none', 'none', 'forehead_m', 'eye_patch', 'heart_mark', 'blaze']),
      cheekStyle: pick(['rosy', 'sparkle', 'fluffy', 'none']),

      tailShape: pick(['long', 'short', 'fluffy', 'curly', 'striped']),
      tailColor: Math.random() < 0.75 ? 'match' : pick(FUR_COLORS).hex,

      pawStyle: pick(['match', 'white_socks', 'dark_paws', 'pink_pads', 'spotted_paws']),
      pawColor: pick(FUR_COLORS).hex,

      headwear: pick(['none', 'crown', 'beanie', 'cap', 'witch_hat', 'cowboy_hat', 'flower_crown', 'bow', 'bunny_ears']),
      headwearColor: pick(OUTFIT_COLORS).hex,

      clothing: pick(['none', 'hoodie', 'sweater', 'scarf', 'dress', 'tshirt', 'jacket', 'pajamas', 'superhero']),
      clothingColor: pick(OUTFIT_COLORS).hex,

      accFace: pick(['none', 'none', 'glasses', 'sunglasses']),
      accNeck: pick(['none', 'necklace', 'bell_collar', 'neck_bow']),
      accBack: pick(['none', 'backpack', 'mini_backpack', 'wings', 'fairy_wings', 'halo_aura']),
      accColor: pick(OUTFIT_COLORS).hex
    };
    if (window.GameAudio) {
      window.GameAudio.playMeow(1.05);
      if (window.GameAudio.haptic) window.GameAudio.haptic('click');
    }
    renderAll();
  }

  function resetCat() {
    config = createDefaultConfig();
    viewAngle = 0;
    if (window.GameAudio) window.GameAudio.playClick();
    renderAll();
  }

  function rotateCat() {
    viewAngle = (viewAngle + 90) % 360;
    if (window.GameAudio) window.GameAudio.playClick();
    renderPreviewStage();
  }

  /* ========================================================================
     4. UI RENDERING (STUDIO + FINAL PREVIEW + CONFIRMATION)
     ======================================================================== */
  function renderAll() {
    const studioEl = document.getElementById('cc-step-customize');
    const prevEl = document.getElementById('cc-step-preview');
    if (studioEl) studioEl.classList.toggle('active', step === 'customize');
    if (prevEl) prevEl.classList.toggle('active', step === 'preview');

    renderPreviewStage();
    renderCategoryTabs();
    renderCategoryPanel();
    renderBgSelector();
    updateNameUI();
    updatePurchaseUI();
  }

  function renderPreviewStage() {
    const angleLabels = { 0: 'Vorne', 90: 'Rechts', 180: 'Hinten', 270: 'Links' };
    const bgObj = PREVIEW_BACKGROUNDS.find(b => b.id === previewBgId) || PREVIEW_BACKGROUNDS[0];

    // Update both studio preview and final preview
    ['cc-studio-cat-stage', 'cc-final-cat-stage'].forEach(id => {
      const slot = document.getElementById(id);
      if (!slot) return;
      slot.innerHTML = renderCustomCatSVG(config, {
        mood: 'idle',
        angle: viewAngle,
        showSparkles: step === 'preview'
      });
    });

    const finalStageBox = document.getElementById('cc-final-stage-box');
    if (finalStageBox) {
      finalStageBox.style.background = bgObj.css;
      finalStageBox.classList.toggle('is-dark-bg', Boolean(bgObj.dark));
    }

    document.querySelectorAll('.cc-angle-label').forEach(el => {
      el.textContent = angleLabels[viewAngle] || 'Vorne';
    });
  }

  function renderCategoryTabs() {
    const bar = document.getElementById('cc-category-tabs');
    if (!bar) return;
    bar.innerHTML = CATEGORIES.map(cat => `
      <button type="button"
              class="cc-cat-tab ${cat.id === activeCategory ? 'active' : ''}"
              data-cc-cat="${cat.id}">
        ${window.GameSprites.icon(cat.icon === 'gift' ? 'star' : cat.icon, 'cc-tab-ico')}
        <span>${cat.label}</span>
      </button>
    `).join('');

    bar.querySelectorAll('[data-cc-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.ccCat;
        if (window.GameAudio) window.GameAudio.playClick();
        renderCategoryTabs();
        renderCategoryPanel();
      });
    });
  }

  function renderSwatches(key, palette, currentVal, includeMatch = false) {
    const items = includeMatch
      ? [{ id: 'match', name: 'Wie Fell', hex: config.furColor, isMatch: true }, ...palette]
      : palette;
    return `
      <div class="cc-swatch-row">
        ${items.map(s => {
          const val = s.isMatch ? 'match' : s.hex;
          const active = currentVal === val;
          return `
            <button type="button"
                    class="cc-swatch ${active ? 'selected' : ''}"
                    data-cc-set="${key}"
                    data-cc-val="${val}"
                    title="${s.name}"
                    style="background:${s.hex};">
              ${s.isMatch ? '<span class="cc-swatch-tag">Auto</span>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderChoiceGrid(key, options, currentVal) {
    return `
      <div class="cc-choice-grid">
        ${options.map(opt => `
          <button type="button"
                  class="cc-choice-btn ${currentVal === opt.id ? 'selected' : ''}"
                  data-cc-set="${key}"
                  data-cc-val="${opt.id}">
            ${opt.label}
          </button>
        `).join('')}
      </div>
    `;
  }

  function renderCategoryPanel() {
    const panel = document.getElementById('cc-options-panel');
    if (!panel) return;
    let html = '';

    if (activeCategory === 'fur') {
      html = `
        <div class="cc-group"><h4>Hauptfarbe</h4>${renderSwatches('furColor', FUR_COLORS, config.furColor)}</div>
        <div class="cc-group"><h4>Fellmuster</h4>${renderChoiceGrid('furPattern', [
          { id: 'solid', label: 'Einfarbig' }, { id: 'bicolor', label: 'Zweifarbig' },
          { id: 'calico', label: 'Calico (3-farbig)' }, { id: 'tabby', label: 'Tabby-Streifen' },
          { id: 'spotted', label: 'Gepunktet' }, { id: 'tuxedo', label: 'Tuxedo' },
          { id: 'siamese', label: 'Siamese' }, { id: 'gradient', label: 'Farbverlauf' },
          { id: 'marbled', label: 'Marmoriert' }
        ], config.furPattern)}</div>
        <div class="cc-group"><h4>Zweitfarbe / Musterfarbe</h4>${renderSwatches('furSecondary', FUR_COLORS, config.furSecondary)}</div>
        ${config.furPattern === 'calico' || config.furPattern === 'marbled'
          ? `<div class="cc-group"><h4>Drittfarbe</h4>${renderSwatches('furThird', FUR_COLORS, config.furThird)}</div>` : ''}
        <div class="cc-group"><h4>Fellstruktur</h4>${renderChoiceGrid('furTexture', [
          { id: 'short', label: 'Kurzhaar' }, { id: 'fluffy', label: 'Flauschig' },
          { id: 'long', label: 'Langhaar' }, { id: 'curly', label: 'Lockig' }
        ], config.furTexture)}</div>
        <div class="cc-group"><h4>Körperform & Größe</h4>${renderChoiceGrid('bodyShape', [
          { id: 'classic', label: 'Normal' }, { id: 'chubby', label: 'Knuddelig' },
          { id: 'slim', label: 'Schlank' }, { id: 'kitten', label: 'Klein / Baby' }
        ], config.bodyShape)}</div>
      `;
    } else if (activeCategory === 'eyes') {
      html = `
        <div class="cc-group"><h4>Augenfarbe ${config.heterochromia ? '(Links)' : ''}</h4>${renderSwatches('eyeColor', EYE_COLORS, config.eyeColor)}</div>
        <div class="cc-group">
          <label class="cc-toggle-row">
            <span>Heterochromie (2 verschiedene Augenfarben)</span>
            <input type="checkbox" id="cc-toggle-hetero" ${config.heterochromia ? 'checked' : ''} />
          </label>
        </div>
        ${config.heterochromia
          ? `<div class="cc-group"><h4>Rechtes Auge</h4>${renderSwatches('eyeColorRight', EYE_COLORS, config.eyeColorRight)}</div>` : ''}
        <div class="cc-group"><h4>Augenform</h4>${renderChoiceGrid('eyeShape', [
          { id: 'round', label: 'Rund' }, { id: 'almond', label: 'Mandel' },
          { id: 'oval', label: 'Oval' }, { id: 'starry', label: 'Funkelnd' }
        ], config.eyeShape)}</div>
        <div class="cc-group"><h4>Ausdruck</h4>${renderChoiceGrid('eyeExpression', [
          { id: 'cute', label: 'Süß' }, { id: 'sleepy', label: 'Müde' },
          { id: 'angry', label: 'Frech / Wütend' }, { id: 'surprised', label: 'Überrascht' }
        ], config.eyeExpression)}</div>
        <div class="cc-group"><h4>Pupillen</h4>${renderChoiceGrid('pupilStyle', [
          { id: 'normal', label: 'Klassisch' }, { id: 'slit', label: 'Katzen-Schlitz' },
          { id: 'wide', label: 'Groß & Kawaii' }, { id: 'star', label: 'Stern-Pupille' }
        ], config.pupilStyle)}</div>
      `;
    } else if (activeCategory === 'ears') {
      html = `
        <div class="cc-group"><h4>Ohrenform</h4>${renderChoiceGrid('earShape', [
          { id: 'normal', label: 'Normal Spitz' }, { id: 'small', label: 'Klein' },
          { id: 'large', label: 'Groß' }, { id: 'folded', label: 'Knickohren' },
          { id: 'fluffy', label: 'Flauschig' }
        ], config.earShape)}</div>
        <div class="cc-group"><h4>Ohrenfarbe</h4>${renderSwatches('earColor', FUR_COLORS, config.earColor, true)}</div>
        <div class="cc-group"><h4>Innenohr-Farbe</h4>${renderSwatches('innerEarColor', INNER_EAR_COLORS, config.innerEarColor)}</div>
      `;
    } else if (activeCategory === 'face') {
      html = `
        <div class="cc-group"><h4>Schnauzenform</h4>${renderChoiceGrid('muzzleShape', [
          { id: 'classic', label: 'Klassisch' }, { id: 'round', label: 'Pausbackig' },
          { id: 'tiny', label: 'Zierlich' }, { id: 'heart', label: 'Herzform' }
        ], config.muzzleShape)}</div>
        <div class="cc-group"><h4>Nasenfarbe</h4>${renderSwatches('noseColor', NOSE_COLORS, config.noseColor)}</div>
        <div class="cc-group"><h4>Mundausdruck</h4>${renderChoiceGrid('mouthStyle', [
          { id: 'smile', label: 'Lächeln :3' }, { id: 'happy', label: 'Fröhlich' },
          { id: 'blep', label: 'Zungenspitze' }, { id: 'serious', label: 'Cool' },
          { id: 'surprised', label: 'Erstaunt :o' }
        ], config.mouthStyle)}</div>
        <div class="cc-group"><h4>Schnurrhaare</h4>${renderChoiceGrid('whiskerStyle', [
          { id: 'classic', label: 'Klassisch' }, { id: 'long', label: 'Lang' },
          { id: 'curly', label: 'Kringelig' }, { id: 'none', label: 'Keine' }
        ], config.whiskerStyle)}</div>
        ${config.whiskerStyle !== 'none'
          ? `<div class="cc-group"><h4>Schnurrhaar-Farbe</h4>${renderSwatches('whiskerColor', WHISKER_COLORS, config.whiskerColor)}</div>` : ''}
        <div class="cc-group"><h4>Gesichts-Zeichnung</h4>${renderChoiceGrid('faceMarking', [
          { id: 'none', label: 'Keine' }, { id: 'forehead_m', label: 'Stirn-M' },
          { id: 'eye_patch', label: 'Augenfleck' }, { id: 'heart_mark', label: 'Herz-Stirn' },
          { id: 'blaze', label: 'Blesse' }
        ], config.faceMarking)}</div>
        <div class="cc-group"><h4>Wangen-Details</h4>${renderChoiceGrid('cheekStyle', [
          { id: 'rosy', label: 'Rosa Wangen' }, { id: 'sparkle', label: 'Glitzer' },
          { id: 'fluffy', label: 'Flausch-Striche' }, { id: 'none', label: 'Keine' }
        ], config.cheekStyle)}</div>
        <div class="cc-group">
          <label class="cc-toggle-row">
            <span>Sommersprossen</span>
            <input type="checkbox" id="cc-toggle-freckles" ${config.freckles ? 'checked' : ''} />
          </label>
        </div>
      `;
    } else if (activeCategory === 'tail') {
      html = `
        <div class="cc-group"><h4>Schwanzform</h4>${renderChoiceGrid('tailShape', [
          { id: 'long', label: 'Lang' }, { id: 'short', label: 'Kurz' },
          { id: 'fluffy', label: 'Buschelig' }, { id: 'curly', label: 'Kringel' },
          { id: 'striped', label: 'Gestreift' }
        ], config.tailShape)}</div>
        <div class="cc-group"><h4>Schwanzfarbe</h4>${renderSwatches('tailColor', FUR_COLORS, config.tailColor, true)}</div>
      `;
    } else if (activeCategory === 'paws') {
      html = `
        <div class="cc-group"><h4>Pfoten-Stil</h4>${renderChoiceGrid('pawStyle', [
          { id: 'match', label: 'Wie Fell' }, { id: 'white_socks', label: 'Weiße Söckchen' },
          { id: 'dark_paws', label: 'Dunkle Pfoten' }, { id: 'pink_pads', label: 'Rosa Ballen' },
          { id: 'spotted_paws', label: 'Gefleckt' }
        ], config.pawStyle)}</div>
        ${(config.pawStyle === 'pink_pads' || config.pawStyle === 'spotted_paws')
          ? `<div class="cc-group"><h4>Pfotenfarbe</h4>${renderSwatches('pawColor', FUR_COLORS, config.pawColor)}</div>` : ''}
      `;
    } else if (activeCategory === 'headwear') {
      html = `
        <div class="cc-group"><h4>Kopfbedeckung</h4>${renderChoiceGrid('headwear', [
          { id: 'none', label: 'Keine' }, { id: 'crown', label: 'Krone' },
          { id: 'beanie', label: 'Beanie' }, { id: 'cap', label: 'Baseballcap' },
          { id: 'witch_hat', label: 'Hexenhut' }, { id: 'cowboy_hat', label: 'Cowboyhut' },
          { id: 'flower_crown', label: 'Blumenkrone' }, { id: 'bow', label: 'Schleife' },
          { id: 'bunny_ears', label: 'Hasenohren' }
        ], config.headwear)}</div>
        ${config.headwear !== 'none'
          ? `<div class="cc-group"><h4>Farbe / Akzent</h4>${renderSwatches('headwearColor', OUTFIT_COLORS, config.headwearColor)}</div>` : ''}
      `;
    } else if (activeCategory === 'clothing') {
      html = `
        <div class="cc-group"><h4>Outfits & Kleidung</h4>${renderChoiceGrid('clothing', [
          { id: 'none', label: 'Keine' }, { id: 'hoodie', label: 'Hoodie' },
          { id: 'sweater', label: 'Pullover' }, { id: 'scarf', label: 'Schal' },
          { id: 'dress', label: 'Kleid' }, { id: 'tshirt', label: 'T-Shirt' },
          { id: 'jacket', label: 'Jacke' }, { id: 'pajamas', label: 'Pyjama' },
          { id: 'superhero', label: 'Superheld' }
        ], config.clothing)}</div>
        ${config.clothing !== 'none'
          ? `<div class="cc-group"><h4>Kleidungsfarbe</h4>${renderSwatches('clothingColor', OUTFIT_COLORS, config.clothingColor)}</div>` : ''}
      `;
    } else if (activeCategory === 'accessories') {
      html = `
        <div class="cc-group"><h4>Brillen</h4>${renderChoiceGrid('accFace', [
          { id: 'none', label: 'Keine' }, { id: 'glasses', label: 'Brille' },
          { id: 'sunglasses', label: 'Sonnenbrille' }
        ], config.accFace)}</div>
        <div class="cc-group"><h4>Hals-Accessoires</h4>${renderChoiceGrid('accNeck', [
          { id: 'none', label: 'Keines' }, { id: 'bell_collar', label: 'Glöckchen-Band' },
          { id: 'necklace', label: 'Kette' }, { id: 'neck_bow', label: 'Schleife' }
        ], config.accNeck)}</div>
        <div class="cc-group"><h4>Rücken & Fantasie</h4>${renderChoiceGrid('accBack', [
          { id: 'none', label: 'Keines' }, { id: 'backpack', label: 'Rucksack' },
          { id: 'mini_backpack', label: 'Mini-Rucksack' }, { id: 'wings', label: 'Engelsflügel' },
          { id: 'fairy_wings', label: 'Feenflügel' }, { id: 'halo_aura', label: 'Fantasie-Aura' }
        ], config.accBack)}</div>
        <div class="cc-group"><h4>Accessoire-Farbe</h4>${renderSwatches('accColor', OUTFIT_COLORS, config.accColor)}</div>
      `;
    }

    panel.innerHTML = html;

    // Bind choice buttons & color swatches
    panel.querySelectorAll('[data-cc-set]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.ccSet;
        const val = btn.dataset.ccVal;
        config[key] = val;
        if (window.GameAudio) {
          window.GameAudio.playClick();
          if (window.GameAudio.haptic) window.GameAudio.haptic('click');
        }
        renderPreviewStage();
        renderCategoryPanel();
      });
    });

    const heteroChk = document.getElementById('cc-toggle-hetero');
    if (heteroChk) {
      heteroChk.addEventListener('change', (e) => {
        config.heterochromia = e.target.checked;
        if (window.GameAudio) window.GameAudio.playClick();
        renderPreviewStage();
        renderCategoryPanel();
      });
    }

    const freckChk = document.getElementById('cc-toggle-freckles');
    if (freckChk) {
      freckChk.addEventListener('change', (e) => {
        config.freckles = e.target.checked;
        if (window.GameAudio) window.GameAudio.playClick();
        renderPreviewStage();
      });
    }
  }

  function renderBgSelector() {
    const bar = document.getElementById('cc-bg-picker');
    if (!bar) return;
    bar.innerHTML = PREVIEW_BACKGROUNDS.map(bg => `
      <button type="button"
              class="cc-bg-chip ${bg.id === previewBgId ? 'selected' : ''}"
              data-cc-bg="${bg.id}">
        <span class="cc-bg-dot" style="background:${bg.css};"></span>
        <span>${bg.name}</span>
      </button>
    `).join('');

    bar.querySelectorAll('[data-cc-bg]').forEach(btn => {
      btn.addEventListener('click', () => {
        previewBgId = btn.dataset.ccBg;
        if (window.GameAudio) window.GameAudio.playClick();
        renderBgSelector();
        renderPreviewStage();
      });
    });
  }

  function updateNameUI() {
    const badge = document.getElementById('cc-live-name-badge');
    const feedback = document.getElementById('cc-name-feedback');
    const trimmed = String(catName || '').trim();
    if (badge) {
      badge.textContent = trimmed.length > 0 ? trimmed : 'Deine Traumkatze';
    }
    if (feedback) {
      if (trimmed.length === 0) {
        feedback.textContent = 'Gib deiner Katze einen Namen (2–16 Zeichen).';
        feedback.className = 'cc-name-feedback';
      } else {
        const res = validateName(trimmed);
        feedback.textContent = res.ok ? `Super Name: „${res.cleaned}“` : res.msg;
        feedback.className = `cc-name-feedback ${res.ok ? 'is-ok' : 'is-err'}`;
      }
    }
    updatePurchaseUI();
  }

  function updatePurchaseUI() {
    const state = window.GameStorage.get();
    const fish = state.fish || 0;
    const canAfford = fish >= PRICE;
    const missing = Math.max(0, PRICE - fish);
    const nameCheck = validateName(catName);

    const statusEl = document.getElementById('cc-fish-status');
    const buyBtn = document.getElementById('btn-cc-buy');

    if (statusEl) {
      if (canAfford) {
        statusEl.textContent = `Du hast ${fish.toLocaleString('de-DE')} Fische – genug für deine eigene Katze!`;
        statusEl.className = 'cc-fish-status can-afford';
      } else {
        statusEl.textContent = `Du hast ${fish.toLocaleString('de-DE')} Fische – dir fehlen noch ${missing.toLocaleString('de-DE')} Fische! Spiele Rätsel, um Fische zu sammeln.`;
        statusEl.className = 'cc-fish-status not-enough';
      }
    }

    if (buyBtn) {
      buyBtn.classList.toggle('cant-afford', !canAfford || !nameCheck.ok);
    }
  }

  /* ========================================================================
     5. SAFE 1,000 FISH PURCHASE & CONFIRMATION FLOW
     ======================================================================== */
  function openConfirmModal() {
    const nameCheck = validateName(catName);
    if (!nameCheck.ok) {
      if (window.GameAudio) {
        window.GameAudio.playOops();
        if (window.GameAudio.haptic) window.GameAudio.haptic('wrong');
      }
      window.GameMain.showToast(nameCheck.msg);
      const inp = document.getElementById('cc-name-input');
      if (inp) inp.focus();
      return;
    }

    const state = window.GameStorage.get();
    if ((state.fish || 0) < PRICE) {
      const missing = PRICE - (state.fish || 0);
      if (window.GameAudio) {
        window.GameAudio.playOops();
        if (window.GameAudio.haptic) window.GameAudio.haptic('wrong');
      }
      window.GameMain.showToast(`Nicht genug Fische! Dir fehlen noch ${missing} Fische (Preis: 1.000 Fische).`);
      return;
    }

    const stage = document.getElementById('cc-confirm-cat-stage');
    const nameEl = document.getElementById('cc-confirm-cat-name');
    const balEl = document.getElementById('cc-confirm-balance');
    if (stage) stage.innerHTML = renderCustomCatSVG(config, { mood: 'happy', showSparkles: true });
    if (nameEl) nameEl.textContent = nameCheck.cleaned;
    if (balEl) {
      balEl.textContent = `Aktuell: ${state.fish.toLocaleString('de-DE')} → Danach: ${(state.fish - PRICE).toLocaleString('de-DE')} Fische`;
    }

    document.getElementById('modal-cc-confirm').classList.add('open');
  }

  function closeConfirmModal() {
    const m = document.getElementById('modal-cc-confirm');
    if (m) m.classList.remove('open');
  }

  function closeSuccessModal() {
    const m = document.getElementById('modal-cc-success');
    if (m) m.classList.remove('open');
  }

  function executePurchase() {
    if (isPurchasing) return;
    const nameCheck = validateName(catName);
    if (!nameCheck.ok) {
      closeConfirmModal();
      window.GameMain.showToast(nameCheck.msg);
      return;
    }

    isPurchasing = true;
    const ok = window.GameStorage.spendFish(PRICE);
    if (!ok) {
      isPurchasing = false;
      closeConfirmModal();
      window.GameMain.showToast('Nicht genug Fische! Du brauchst 1.000 Fische.');
      return;
    }

    const newCatId = `custom_${Date.now()}_${Math.floor(Math.random() * 900 + 100)}`;
    const snapshotConfig = JSON.parse(JSON.stringify(config));
    const savedCat = window.GameStorage.addCustomCat({
      id: newCatId,
      name: nameCheck.cleaned,
      breed: 'Eigene Traumkatze',
      quote: 'Mit Liebe im Cat Creator erschaffen!',
      createdAt: Date.now(),
      config: snapshotConfig
    });

    const state = window.GameStorage.get();
    state.activeCat = savedCat.id;
    window.GameStorage.save();
    lastCreatedCatId = savedCat.id;

    closeConfirmModal();
    window.GameMain.refreshFishCounters();
    updatePurchaseUI();

    if (window.GameAudio) {
      window.GameAudio.playVictory();
      if (window.GameAudio.haptic) window.GameAudio.haptic('levelWin');
    }
    window.GameMain.launchConfetti(140);

    const sucStage = document.getElementById('cc-success-cat-stage');
    const sucName = document.getElementById('cc-success-cat-name');
    if (sucStage) sucStage.innerHTML = renderCustomCatSVG(snapshotConfig, { mood: 'victory', showSparkles: true });
    if (sucName) sucName.textContent = `${savedCat.name} gehört jetzt zu deiner Sammlung!`;
    document.getElementById('modal-cc-success').classList.add('open');

    // Reset name input for next creation
    catName = '';
    const inp = document.getElementById('cc-name-input');
    if (inp) inp.value = '';
    isPurchasing = false;
  }

  /* ========================================================================
     6. EVENT BINDINGS
     ======================================================================== */
  function bindEventsOnce() {
    if (bound) return;
    bound = true;

    const randBtn = document.getElementById('btn-cc-random');
    if (randBtn) randBtn.addEventListener('click', randomizeCat);

    const resetBtn = document.getElementById('btn-cc-reset');
    if (resetBtn) resetBtn.addEventListener('click', resetCat);

    document.querySelectorAll('.btn-cc-rotate').forEach(btn => {
      btn.addEventListener('click', rotateCat);
    });

    const toPreviewBtn = document.getElementById('btn-cc-to-preview');
    if (toPreviewBtn) {
      toPreviewBtn.addEventListener('click', () => {
        if (window.GameAudio) window.GameAudio.playClick();
        step = 'preview';
        viewAngle = 0;
        renderAll();
      });
    }

    const backEditBtn = document.getElementById('btn-cc-back-edit');
    if (backEditBtn) {
      backEditBtn.addEventListener('click', () => {
        if (window.GameAudio) window.GameAudio.playClick();
        step = 'customize';
        renderAll();
      });
    }

    const nameInput = document.getElementById('cc-name-input');
    if (nameInput) {
      nameInput.addEventListener('input', (e) => {
        catName = e.target.value;
        updateNameUI();
      });
    }

    const randNameBtn = document.getElementById('btn-cc-random-name');
    if (randNameBtn) randNameBtn.addEventListener('click', pickRandomName);

    const buyBtn = document.getElementById('btn-cc-buy');
    if (buyBtn) buyBtn.addEventListener('click', openConfirmModal);

    const confirmCancel = document.getElementById('btn-cc-confirm-cancel');
    if (confirmCancel) {
      confirmCancel.addEventListener('click', () => {
        if (window.GameAudio) window.GameAudio.playClick();
        closeConfirmModal();
      });
    }

    const confirmOk = document.getElementById('btn-cc-confirm-ok');
    if (confirmOk) confirmOk.addEventListener('click', executePurchase);

    const sucRoom = document.getElementById('btn-cc-success-mycat');
    if (sucRoom) {
      sucRoom.addEventListener('click', () => {
        if (window.GameAudio) window.GameAudio.playClick();
        closeSuccessModal();
        leave();
        window.GameMain.openMyCatScreen();
      });
    }

    const sucModes = document.getElementById('btn-cc-success-modes');
    if (sucModes) {
      sucModes.addEventListener('click', () => {
        if (window.GameAudio) window.GameAudio.playClick();
        closeSuccessModal();
        step = 'customize';
        renderAll();
      });
    }
  }

  return {
    PRICE,
    enter,
    leave,
    renderCustomCatSVG,
    createDefaultConfig,
    validateName
  };
})();

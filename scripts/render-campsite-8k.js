const sharp = require('sharp');
const fs = require('fs');

async function render8KCampsite() {
  console.log('--- Generating True Ultra HD / 8K Campsite Artwork ---');

  const width = 3840;
  const height = 2160;

  // 1. Create the majestic Vector Masterpiece SVG at 3840x2160
  const svgOverlay = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Sky & Sunrise Gradients -->
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#05030d" />
      <stop offset="30%" stop-color="#0e0a26" />
      <stop offset="55%" stop-color="#2a0f44" />
      <stop offset="70%" stop-color="#581454" />
      <stop offset="82%" stop-color="#932b5d" />
      <stop offset="90%" stop-color="#d45250" />
      <stop offset="96%" stop-color="#f98e54" />
      <stop offset="100%" stop-color="#fed678" />
    </linearGradient>

    <!-- Sun Burst Radial Gradient -->
    <radialGradient id="sunGlow" cx="48%" cy="75%" r="45%" fx="48%" fy="75%">
      <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.95" />
      <stop offset="15%" stop-color="#fdb94e" stop-opacity="0.8" />
      <stop offset="35%" stop-color="#e04e63" stop-opacity="0.5" />
      <stop offset="65%" stop-color="#801c6e" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#0e0a26" stop-opacity="0" />
    </radialGradient>

    <!-- Mountain Layer Gradients -->
    <linearGradient id="mountainFar" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#732258" />
      <stop offset="100%" stop-color="#2c0c38" />
    </linearGradient>

    <linearGradient id="mountainMid" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3c1042" />
      <stop offset="100%" stop-color="#150620" />
    </linearGradient>

    <linearGradient id="mountainNear" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#200a2b" />
      <stop offset="100%" stop-color="#090310" />
    </linearGradient>

    <!-- Foreground Cliff Rocks Gradient -->
    <linearGradient id="cliffGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e182e" />
      <stop offset="40%" stop-color="#120e20" />
      <stop offset="100%" stop-color="#040308" />
    </linearGradient>

    <!-- Tent Outer Glow -->
    <filter id="purpleGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur1" />
      <feGaussianBlur in="SourceGraphic" stdDeviation="40" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <!-- Tent Fabric Gradient -->
    <linearGradient id="tentFabric" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#9d34db" stop-opacity="0.85" />
      <stop offset="50%" stop-color="#601894" stop-opacity="0.9" />
      <stop offset="100%" stop-color="#240742" stop-opacity="0.95" />
    </linearGradient>

    <!-- Warm Interior Tent Light -->
    <radialGradient id="tentInteriorLight" cx="45%" cy="65%" r="55%">
      <stop offset="0%" stop-color="#fff3b0" stop-opacity="0.95" />
      <stop offset="40%" stop-color="#fca338" stop-opacity="0.75" />
      <stop offset="80%" stop-color="#c026d3" stop-opacity="0.4" />
      <stop offset="100%" stop-color="#581c87" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- ================= 1. SKY & SUNRISE ================= -->
  <rect width="${width}" height="${height}" fill="url(#skyGrad)" />
  <rect width="${width}" height="${height}" fill="url(#sunGlow)" />

  <!-- Stars in Deep Sky (Top 45%) -->
  <g fill="#ffffff">
    <!-- Starfield particles with variable opacities -->
    <circle cx="280" cy="180" r="2.5" opacity="0.9" filter="url(#softGlow)" />
    <circle cx="540" cy="90" r="1.5" opacity="0.7" />
    <circle cx="890" cy="220" r="2" opacity="0.85" />
    <circle cx="1240" cy="110" r="3" opacity="0.9" filter="url(#softGlow)" />
    <circle cx="1580" cy="280" r="1.8" opacity="0.6" />
    <circle cx="1920" cy="140" r="2.5" opacity="0.85" />
    <circle cx="2300" cy="80" r="3" opacity="0.95" filter="url(#softGlow)" />
    <circle cx="2650" cy="210" r="1.5" opacity="0.7" />
    <circle cx="2980" cy="130" r="2.2" opacity="0.8" />
    <circle cx="3350" cy="260" r="2.8" opacity="0.9" filter="url(#softGlow)" />
    <circle cx="3620" cy="100" r="1.6" opacity="0.75" />
    
    <circle cx="420" cy="340" r="1.5" opacity="0.6" />
    <circle cx="780" cy="410" r="2.2" opacity="0.75" />
    <circle cx="1450" cy="390" r="1.6" opacity="0.65" />
    <circle cx="2100" cy="330" r="2.4" opacity="0.8" />
    <circle cx="2790" cy="370" r="1.8" opacity="0.7" />
    <circle cx="3200" cy="420" r="2.0" opacity="0.7" />
    <circle cx="3500" cy="360" r="1.5" opacity="0.65" />
  </g>

  <!-- ================= 2. LAYERED MOUNTAIN RIDGES ================= -->
  <!-- Distant Mountain Ridge 1 (Highest, Soft Silhouette against Sunrise) -->
  <path d="M 0 1480 
           L 240 1420 L 480 1360 L 720 1400 L 980 1320 L 1260 1380 
           L 1550 1280 L 1820 1210 L 2050 1260 L 2350 1310 L 2680 1240 
           L 2950 1290 L 3240 1360 L 3540 1410 L 3840 1450 
           L 3840 2160 L 0 2160 Z" fill="url(#mountainFar)" opacity="0.85" />

  <!-- Mid-Distance Mountain Ridge 2 (Crisp Crags & Alpine Peaks) -->
  <path d="M 0 1560 
           L 320 1510 L 590 1440 L 880 1490 L 1180 1390 L 1420 1450 
           L 1740 1360 L 1980 1410 L 2260 1330 L 2540 1380 L 2850 1450 
           L 3150 1400 L 3480 1480 L 3840 1530 
           L 3840 2160 L 0 2160 Z" fill="url(#mountainMid)" opacity="0.95" />

  <!-- Atmospheric Valley Mist Layer -->
  <ellipse cx="1920" cy="1480" rx="1800" ry="120" fill="#fca338" opacity="0.18" filter="url(#purpleGlow)" />
  <ellipse cx="2200" cy="1510" rx="1500" ry="90" fill="#f43f5e" opacity="0.22" filter="url(#purpleGlow)" />

  <!-- Near Mountain Ridge 3 (Dark Atmospheric Violet-Obsidian) -->
  <path d="M 0 1660 
           L 380 1610 L 710 1550 L 1020 1620 L 1380 1530 L 1690 1600 
           L 2040 1520 L 2410 1590 L 2780 1510 L 3140 1580 L 3520 1630 L 3840 1660 
           L 3840 2160 L 0 2160 Z" fill="url(#mountainNear)" />

  <!-- ================= 3. FOREGROUND CLIFF & ROCKY PROMONTORY ================= -->
  <!-- Massive Dark Foreground Rock Ledge on Left and Center -->
  <path d="M 0 1620 
           L 180 1600 L 410 1585 L 680 1610 L 920 1635 L 1190 1665 
           L 1480 1710 L 1750 1770 L 2020 1850 L 2250 1930 L 2480 2030 L 2650 2160 
           L 0 2160 Z" fill="url(#cliffGrad)" />

  <!-- Boulder Strata & Facets (Adding Rich Depth & Sharp Textures) -->
  <path d="M 380 1680 L 640 1630 L 910 1660 L 1150 1710 L 890 1750 L 520 1730 Z" fill="#2d2242" opacity="0.6" />
  <path d="M 180 1720 L 450 1690 L 720 1740 L 580 1810 L 290 1790 Z" fill="#1b1428" opacity="0.7" />
  <path d="M 720 1740 L 1080 1715 L 1380 1780 L 1180 1860 L 820 1830 Z" fill="#160f22" opacity="0.8" />
  <path d="M 980 1800 L 1340 1790 L 1650 1870 L 1410 1960 L 1080 1920 Z" fill="#100b1a" opacity="0.85" />

  <!-- ================= 4. THE CAMP / GLOWING NEON PURPLE TENT ================= -->
  <!-- Ambient Ground Glow from Tent -->
  <ellipse cx="640" cy="1680" rx="360" ry="120" fill="#d946ef" opacity="0.35" filter="url(#purpleGlow)" />

  <!-- Futuristic A-Frame Tent Structure (Left Base: 320, Peak: 620, Right Base: 940) -->
  <g id="campTent">
    <!-- Tent Rear Wall / Interior Shadow -->
    <polygon points="360,1650 620,1320 890,1650" fill="#1f0a33" />

    <!-- Warm Glowing Interior Light Core -->
    <polygon points="420,1640 620,1380 820,1640" fill="url(#tentInteriorLight)" />

    <!-- Tent Canopy Panels (Translucent Glowing Fabric) -->
    <polygon points="340,1650 620,1300 660,1310 420,1660" fill="url(#tentFabric)" stroke="#c084fc" stroke-width="4" filter="url(#softGlow)" />
    <polygon points="620,1300 920,1650 860,1665 660,1310" fill="url(#tentFabric)" stroke="#c084fc" stroke-width="4" filter="url(#softGlow)" />

    <!-- Structural Neon Ribs / Glowing Frame -->
    <line x1="620" y1="1300" x2="340" y2="1650" stroke="#f472b6" stroke-width="6" filter="url(#softGlow)" />
    <line x1="620" y1="1300" x2="920" y2="1650" stroke="#f472b6" stroke-width="6" filter="url(#softGlow)" />
    <line x1="620" y1="1300" x2="630" y2="1640" stroke="#c084fc" stroke-width="4" stroke-dasharray="16 10" filter="url(#softGlow)" />

    <!-- Delicate Hanging String Fairy Lights -->
    <g filter="url(#softGlow)">
      <!-- Main String Curve -->
      <path d="M 370 1620 Q 480 1650 620 1600 Q 750 1650 880 1620" fill="none" stroke="#fef08a" stroke-width="3" opacity="0.8" />
      <!-- Glowing Fairy Light Bulbs -->
      <circle cx="410" cy="1630" r="7" fill="#fef08a" />
      <circle cx="470" cy="1642" r="8" fill="#fef08a" />
      <circle cx="540" cy="1635" r="7" fill="#fef08a" />
      <circle cx="620" cy="1605" r="9" fill="#ffffff" />
      <circle cx="700" cy="1632" r="7" fill="#fef08a" />
      <circle cx="770" cy="1645" r="8" fill="#fef08a" />
      <circle cx="840" cy="1630" r="7" fill="#fef08a" />
    </g>
  </g>

  <!-- ================= 5. THE BOY SITTING WITH LAPTOP ON BOULDER ================= -->
  <!-- Sitting on a prominent rocky outcrop at X=1120, Y=1720 -->
  <g id="developerCharacter" transform="translate(1020, 1500)">
    <!-- Ambient Blue & Magenta Screen/Laptop Glow -->
    <ellipse cx="140" cy="160" rx="160" ry="90" fill="#c084fc" opacity="0.4" filter="url(#purpleGlow)" />

    <!-- 1. Crossed Legs & Lower Body Silhouette -->
    <path d="M 40 220 
             C 40 190, 80 170, 120 170 
             C 160 170, 200 190, 200 220 
             C 210 240, 170 250, 120 250 
             C 70 250, 30 240, 40 220 Z" fill="#0c0914" stroke="#2e1d47" stroke-width="3" />

    <!-- Shoes / Soles on Boulder -->
    <ellipse cx="60" cy="235" rx="22" ry="12" fill="#181224" stroke="#d946ef" stroke-width="1.5" />
    <ellipse cx="180" cy="235" rx="22" ry="12" fill="#181224" stroke="#d946ef" stroke-width="1.5" />

    <!-- 2. Dark Cyberpunk Hoodie & Torso -->
    <path d="M 70 120 
             C 70 80, 100 70, 120 70 
             C 140 70, 170 80, 170 120 
             L 175 180 
             L 65 180 Z" fill="#120c1f" stroke="#3b2559" stroke-width="3" />

    <!-- 3. Head & Futuristic Hoodie -->
    <ellipse cx="120" cy="55" rx="28" ry="32" fill="#170f28" stroke="#4a2875" stroke-width="2.5" />
    <!-- Subtle Face Profile in Profile/Semi-Back Angle looking down at laptop -->
    <path d="M 130 55 C 135 60, 138 68, 134 74 C 128 78, 120 78, 116 75" fill="#e2c5b0" opacity="0.65" />

    <!-- 4. Futuristic Techwear Backpack with Glowing Monogram -->
    <rect x="72" y="85" width="38" height="65" rx="14" fill="#090510" stroke="#7e22ce" stroke-width="2.5" />
    <!-- Neon Purple Monogram Badge (S.) on Backpack -->
    <circle cx="91" cy="115" r="13" fill="#240742" stroke="#d946ef" stroke-width="2" filter="url(#softGlow)" />
    <text x="91" y="120" font-family="'Geist Mono', monospace, sans-serif" font-weight="900" font-size="13" fill="#ffffff" text-anchor="middle">S.</text>

    <!-- 5. Arms Reaching Forward to Laptop Keyboard -->
    <path d="M 85 115 C 85 140, 110 160, 130 165" stroke="#1c132e" stroke-width="14" stroke-linecap="round" fill="none" />
    <path d="M 155 115 C 155 140, 135 160, 125 165" stroke="#1c132e" stroke-width="14" stroke-linecap="round" fill="none" />

    <!-- 6. The Laptop on Rocky Ledge -->
    <!-- Laptop Base / Keyboard Deck -->
    <polygon points="120,185 220,185 240,195 140,195" fill="#1e1b2e" stroke="#6b21a8" stroke-width="2" />
    <!-- Glowing Keyboard Illumination -->
    <polygon points="135,187 215,187 230,193 150,193" fill="#a855f7" opacity="0.75" filter="url(#softGlow)" />

    <!-- Laptop Display Screen (Facing Away, Viewing Back Cover) -->
    <polygon points="140,195 240,195 230,125 130,125" fill="#090514" stroke="#c084fc" stroke-width="2.5" />

    <!-- Glowing Neon Purple '< / >' Code Emblem on Laptop Lid -->
    <g filter="url(#softGlow)">
      <circle cx="180" cy="160" r="24" fill="#2e1065" stroke="#d946ef" stroke-width="3" />
      <text x="180" y="167" font-family="'Geist Mono', monospace, sans-serif" font-weight="900" font-size="18" fill="#ffffff" text-anchor="middle" letter-spacing="-1">&lt;/&gt;</text>
    </g>

    <!-- Light Beam / Glow from Screen onto Hands & Rocks -->
    <polygon points="130,125 100,165 140,195" fill="#c084fc" opacity="0.35" filter="url(#purpleGlow)" />
  </g>
</svg>
`;

  const outPngPath = 'D:\\projects\\Sahil-Portfolio\\public\\images\\campsite-sunset-8k-uhd.png';
  const outWebPPath = 'D:\\projects\\Sahil-Portfolio\\public\\images\\campsite-sunset-8k-uhd.webp';

  console.log(`Rasterizing vector masterpiece to ${width}x${height} Ultra HD Truecolor PNG...`);

  await sharp(Buffer.from(svgOverlay))
    .png({
      palette: false, // True 24-bit RGB Truecolor
      compressionLevel: 6,
    })
    .toFile(outPngPath);

  const pngStats = fs.statSync(outPngPath);
  console.log(`Generated Ultra HD PNG (${(pngStats.size / 1024 / 1024).toFixed(2)} MB) at ${outPngPath}`);

  // Also convert to pristine 98% quality WebP
  await sharp(outPngPath)
    .webp({ quality: 98, effort: 6 })
    .toFile(outWebPPath);

  const webpStats = fs.statSync(outWebPPath);
  console.log(`Generated Ultra HD WebP (${(webpStats.size / 1024).toFixed(1)} KB) at ${outWebPPath}`);
}

render8KCampsite().catch(err => {
  console.error('Render error:', err);
  process.exit(1);
});

const sharp = require('sharp');
const fs = require('fs');

async function reframeBlossom() {
  console.log('--- Reframing Blossom Tree Artwork to Full 16:9 4K/8K Canvas ---');

  const src = 'Img/Neon Mountain Road Under a Blossom Tree.png';
  const outPng = 'public/images/neon-mountain-road-blossom-tree-8k.png';
  const outWebp = 'public/images/neon-mountain-road-blossom-tree-8k.webp';

  const meta = await sharp(src).metadata();
  console.log(`Original: ${meta.width}x${meta.height}`);

  const targetWidth = 3840;
  const targetHeight = 2160;

  // Scale original to fill targetWidth (3840) exactly
  const scaledHeight = Math.round(targetWidth * (meta.height / meta.width)); // 3840 * (780/2017) = ~1485
  console.log(`Scaled artwork dimensions: ${targetWidth}x${scaledHeight}`);

  const topOffset = Math.round((targetHeight - scaledHeight) / 2); // ~337px
  console.log(`Vertical placement: topOffset = ${topOffset}px`);

  // 1. Resize original artwork to targetWidth x scaledHeight with Lanczos3
  const scaledArtwork = await sharp(src)
    .resize(targetWidth, scaledHeight, {
      kernel: sharp.kernel.lanczos3,
      fit: 'fill',
    })
    .modulate({
      brightness: 1.15,
      saturation: 1.25,
    })
    .sharpen({
      sigma: 1.3,
      m1: 1.4,
      m2: 2.6,
      x1: 2.0,
      y2: 13.0,
      y3: 28.0,
    })
    .toBuffer();

  // 2. Create the full 3840x2160 canvas with matching cosmic gradient
  const svgBackground = `
<svg width="${targetWidth}" height="${targetHeight}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fullBg" x1="0" y1="0" x2="0" y2="100%">
      <stop offset="0%" stop-color="#02040a" />
      <stop offset="15%" stop-color="#04091a" />
      <stop offset="25%" stop-color="#071330" />
      <stop offset="75%" stop-color="#120c2e" />
      <stop offset="90%" stop-color="#08051a" />
      <stop offset="100%" stop-color="#02040a" />
    </linearGradient>
  </defs>
  <rect width="${targetWidth}" height="${targetHeight}" fill="url(#fullBg)" />
  <!-- Distant Stars in top sky -->
  <g fill="#ffffff">
    <circle cx="340" cy="120" r="2" opacity="0.8" />
    <circle cx="780" cy="80" r="2.5" opacity="0.9" />
    <circle cx="1250" cy="160" r="1.5" opacity="0.7" />
    <circle cx="1720" cy="90" r="3" opacity="0.95" />
    <circle cx="2180" cy="140" r="1.8" opacity="0.65" />
    <circle cx="2650" cy="70" r="2.8" opacity="0.9" />
    <circle cx="3100" cy="150" r="2.2" opacity="0.85" />
    <circle cx="3550" cy="100" r="1.5" opacity="0.75" />
  </g>
</svg>
`;

  const bgBuffer = await sharp(Buffer.from(svgBackground))
    .png()
    .toBuffer();

  // 3. Composite scaled artwork onto the 16:9 canvas
  // This guarantees 100% of the horizontal width (from left blossom to right road) is visible!
  console.log('Compositing artwork onto 16:9 canvas...');
  await sharp(bgBuffer)
    .composite([
      {
        input: scaledArtwork,
        top: topOffset,
        left: 0,
      },
    ])
    .png({ palette: false, compressionLevel: 6 })
    .toFile(outPng);

  console.log('Output PNG size:', fs.statSync(outPng).size);

  await sharp(outPng)
    .webp({ quality: 98, effort: 5 })
    .toFile(outWebp);

  console.log('Output WebP size:', fs.statSync(outWebp).size);
}

reframeBlossom().catch(err => {
  console.error(err);
  process.exit(1);
});

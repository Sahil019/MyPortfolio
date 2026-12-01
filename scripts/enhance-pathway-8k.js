const sharp = require('sharp');
const fs = require('fs');

async function build8KPathway() {
  console.log('--- Generating 8K Ultra HD Pathway Landscape ---');

  const src = 'Img/Neon Lavender Mountain Pathway.png';
  const out8KPng = 'public/images/neon-lavender-mountain-pathway-8k.png';
  const out8KWebp = 'public/images/neon-lavender-mountain-pathway-8k.webp';

  const meta = await sharp(src).metadata();
  console.log(`Original: ${meta.width}x${meta.height}`);

  // 1. Boost brightness and saturation so the neon road and mountains are brightly visible
  // 2. Upscale to 7680 x 2560 (8K Ultra HD) using Lanczos3
  // 3. Apply custom sharpening tuned for neon landscapes
  console.log('Upscaling to 7680x2560 8K UHD with enhanced vibrancy...');

  await sharp(src)
    .modulate({
      brightness: 1.15, // Increase brightness by 15% so the scenery is clearly visible
      saturation: 1.25, // Boost neon lavender, purple and cyan tones
    })
    .resize(7680, 2560, {
      kernel: sharp.kernel.lanczos3,
      fit: 'cover',
    })
    .sharpen({
      sigma: 1.4,
      m1: 1.5,
      m2: 2.8,
      x1: 2.0,
      y2: 14.0,
      y3: 30.0,
    })
    .png({
      palette: false, // Truecolor 24-bit RGB
      compressionLevel: 6,
    })
    .toFile(out8KPng);

  console.log('8K PNG Size:', fs.statSync(out8KPng).size);

  // Generate 98% quality WebP
  await sharp(out8KPng)
    .webp({ quality: 98, effort: 5 })
    .toFile(out8KWebp);

  console.log('8K WebP Size:', fs.statSync(out8KWebp).size);
}

build8KPathway().catch(err => {
  console.error(err);
  process.exit(1);
});

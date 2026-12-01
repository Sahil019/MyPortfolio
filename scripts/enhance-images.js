const sharp = require('sharp');
const fs = require('fs');

async function enhanceAll() {
  console.log('--- 1. ENHANCING BACKGROUND TO TRUECOLOR 4K ULTRA HD ---');
  const bgInput = 'D:\\projects\\Sahil-Portfolio\\public\\images\\starlit-mountain-dreamscape.png';
  const bgOutput4K = 'D:\\projects\\Sahil-Portfolio\\public\\images\\starlit-mountain-dreamscape-4k.png';
  const bgOutputWebP = 'D:\\projects\\Sahil-Portfolio\\public\\images\\starlit-mountain-dreamscape-4k.webp';

  // Read original 1671x941
  const bgMeta = await sharp(bgInput).metadata();
  console.log(`Original BG: ${bgMeta.width}x${bgMeta.height}, format: ${bgMeta.format}`);

  // Upscale to 3840x2162 (4K UHD) with Lanczos3, unsharp mask, and TRUECOLOR 24-bit RGB (palette: false)
  await sharp(bgInput)
    .resize(3840, 2162, {
      kernel: sharp.kernel.lanczos3,
      fit: 'cover',
    })
    .sharpen({
      sigma: 1.2,
      m1: 1.2,
      m2: 2.5,
      x1: 2.0,
      y2: 12.0,
      y3: 25.0,
    })
    .png({
      palette: false, // CRITICAL: Truecolor RGB, no 256-color palette quantization!
      compressionLevel: 6,
    })
    .toFile(bgOutput4K);

  // High-performance 4K WebP
  await sharp(bgOutput4K)
    .webp({ quality: 98, effort: 6 })
    .toFile(bgOutputWebP);

  // Overwrite the default starlit-mountain-dreamscape.png with the 4K version so all references get instant 4K
  fs.copyFileSync(bgOutput4K, bgInput);
  console.log(`Created 4K Truecolor BG (3840x2162): ${fs.statSync(bgOutput4K).size} bytes`);

  console.log('--- 2. ENHANCING FLOATING WORKSPACE TO TRUECOLOR 32-BIT ULTRA HD ---');
  const origPath = 'D:\\projects\\Sahil-Portfolio\\public\\images\\floating-workspace.png';
  const prevPath = 'D:\\projects\\Sahil-Portfolio\\public\\images\\Floating_Neon_Developer_Workspace-removebg-preview.png';

  // 1. Extract raw alpha channel (666x375)
  const prevAlphaRaw = await sharp(prevPath)
    .extractChannel(3)
    .raw()
    .toBuffer();

  // 2. Resize alpha mask to match orig resolution (1672x941) with Lanczos3
  const resizedAlphaRaw = await sharp(prevAlphaRaw, {
    raw: { width: 666, height: 375, channels: 1 }
  })
    .resize(1672, 941, { kernel: sharp.kernel.lanczos3 })
    .raw()
    .toBuffer();

  // 3. Get raw RGB from orig master (1672x941)
  const origRgb = await sharp(origPath)
    .raw()
    .toBuffer();

  // 4. Combine orig RGB (1672x941x3) with resized Alpha (1672x941x1) into truecolor RGBA (1672x941x4)
  const totalPixels = 1672 * 941;
  const rgba = Buffer.alloc(totalPixels * 4);

  for (let i = 0; i < totalPixels; i++) {
    const r = origRgb[i * 3];
    const g = origRgb[i * 3 + 1];
    const b = origRgb[i * 3 + 2];
    let alpha = resizedAlphaRaw[i];

    // Smooth edge blending: if original is black outer background and alpha is low, feather cleanly
    const brightness = (r + g + b) / 3;
    if (brightness < 4 && alpha < 50) {
      alpha = 0;
    } else if (brightness < 12 && alpha < 30) {
      alpha = Math.round(alpha * (brightness / 12));
    }

    rgba[i * 4] = r;
    rgba[i * 4 + 1] = g;
    rgba[i * 4 + 2] = b;
    rgba[i * 4 + 3] = alpha;
  }

  // 5. Save master 1672x941 truecolor 32-bit transparent PNG
  const masterPath = 'D:\\projects\\Sahil-Portfolio\\public\\images\\floating-workspace-master-hd.png';
  await sharp(rgba, {
    raw: { width: 1672, height: 941, channels: 4 }
  })
    .png({
      palette: false, // Full 32-bit RGBA (16.7M colors + 256 alpha levels)
      compressionLevel: 6,
    })
    .toFile(masterPath);

  // 6. Create cropped & upscaled Ultra HD 4K version (2580x1820)
  const uhdPath = 'D:\\projects\\Sahil-Portfolio\\public\\images\\floating-workspace-uhd.png';
  const uhdWebP = 'D:\\projects\\Sahil-Portfolio\\public\\images\\floating-workspace-uhd.webp';

  await sharp(masterPath)
    .extract({ left: 380, top: 10, width: 1290, height: 910 })
    .resize(2580, 1820, {
      kernel: sharp.kernel.lanczos3,
    })
    .sharpen({
      sigma: 1.3,
      m1: 1.2,
      m2: 2.2,
      x1: 2.0,
      y2: 12.0,
      y3: 25.0,
    })
    .png({
      palette: false, // Full 32-bit RGBA Truecolor!
      compressionLevel: 6,
    })
    .toFile(uhdPath);

  await sharp(uhdPath)
    .webp({ quality: 98, effort: 6 })
    .toFile(uhdWebP);

  // Overwrite default floating-workspace-transparent.png with the 32-bit master HD version
  fs.copyFileSync(masterPath, 'D:\\projects\\Sahil-Portfolio\\public\\images\\floating-workspace-transparent.png');
  fs.copyFileSync(masterPath, 'D:\\projects\\Sahil-Portfolio\\public\\images\\Floating_Neon_Developer_Workspace-removebg-preview.png');

  console.log(`Created Ultra HD 32-bit Workspace: ${fs.statSync(uhdPath).size} bytes at ${uhdPath}`);
  console.log(`Updated floating-workspace-transparent.png with master 32-bit HD version (${fs.statSync(masterPath).size} bytes)`);
}

enhanceAll().catch(err => {
  console.error('Enhancement error:', err);
  process.exit(1);
});

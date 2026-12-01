const sharp = require('sharp');
const fs = require('fs');

async function make8K() {
  const refPath = 'D:\\projects\\Sahil-Portfolio\\public\\images\\portfolio-reference.png';
  const outPng8K = 'D:\\projects\\Sahil-Portfolio\\public\\images\\campsite-sunset-8k-uhd.png';
  const outWebP8K = 'D:\\projects\\Sahil-Portfolio\\public\\images\\campsite-sunset-8k-uhd.webp';

  const cropY = 1150;
  const cropHeight = 1536 - cropY;
  const cropWidth = 1024;

  const rawFooter = await sharp(refPath)
    .extract({ left: 0, top: cropY, width: cropWidth, height: cropHeight })
    .raw()
    .toBuffer();

  const cleanBuffer = Buffer.from(rawFooter);

  // Reconstruct right area with smooth natural gradient and atmospheric depth
  for (let y = 0; y < cropHeight; y++) {
    let sampleR = 0, sampleG = 0, sampleB = 0, count = 0;
    for (let sx = 380; sx <= 530; sx++) {
      const idx = (y * cropWidth + sx) * 3;
      sampleR += cleanBuffer[idx];
      sampleG += cleanBuffer[idx + 1];
      sampleB += cleanBuffer[idx + 2];
      count++;
    }
    const avgR = sampleR / count;
    const avgG = sampleG / count;
    const avgB = sampleB / count;

    for (let x = 540; x < cropWidth; x++) {
      const idx = (y * cropWidth + x) * 3;
      const blendWeight = x < 620 ? (x - 540) / 80 : 1.0;
      const subtleTexture = Math.sin(x * 0.04 + y * 0.05) * 2;
      const tr = Math.max(0, Math.min(255, avgR + subtleTexture));
      const tg = Math.max(0, Math.min(255, avgG + subtleTexture));
      const tb = Math.max(0, Math.min(255, avgB + subtleTexture));

      cleanBuffer[idx] = Math.round(cleanBuffer[idx] * (1 - blendWeight) + tr * blendWeight);
      cleanBuffer[idx + 1] = Math.round(cleanBuffer[idx + 1] * (1 - blendWeight) + tg * blendWeight);
      cleanBuffer[idx + 2] = Math.round(cleanBuffer[idx + 2] * (1 - blendWeight) + tb * blendWeight);
    }
  }

  const cleanBase = await sharp(cleanBuffer, {
    raw: { width: cropWidth, height: cropHeight, channels: 3 }
  }).png().toBuffer();

  // Full 8K resolution: 7680x2895
  console.log('Generating 7680x2895 True 8K UHD Image...');
  await sharp(cleanBase)
    .resize(7680, 2895, { kernel: sharp.kernel.lanczos3, fit: 'cover' })
    .sharpen({ sigma: 1.5, m1: 1.6, m2: 3.0, x1: 2.0, y2: 15.0, y3: 35.0 })
    .modulate({ brightness: 1.02, saturation: 1.06 })
    .png({ palette: false, compressionLevel: 6 })
    .toFile(outPng8K);

  console.log('PNG 8K Size:', fs.statSync(outPng8K).size);

  await sharp(outPng8K)
    .webp({ quality: 98, effort: 6 })
    .toFile(outWebP8K);

  console.log('WebP 8K Size:', fs.statSync(outWebP8K).size);
}

make8K().catch(err => {
  console.error(err);
  process.exit(1);
});

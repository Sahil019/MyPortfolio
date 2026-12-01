import https from 'https';
import fs from 'fs';
import path from 'path';

const outDir = 'D:\\projects\\Sahil-Portfolio\\public\\images\\generated';
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const items = [
  {
    name: 'hero-moss-mountains.jpg',
    prompt: 'cinematic wide-angle view of a majestic rugged dark alpine mountain ridge covered in green moss and lichens, dramatic dark cloudy sky with soft subtle lime emerald green atmospheric backlight, mountain peak rising dramatically on the right side leaving dark empty space on the left, moody editorial landscape photography, national geographic style, ultra-detailed 8k, photorealistic, no text, no watermark, no humans',
    width: 1920,
    height: 1080,
    seed: 7123
  },
  {
    name: 'about-alpine-target.jpg',
    prompt: 'black and white fine art landscape photography of a dramatic rugged sharp mountain peak piercing through heavy morning mist and low clouds, moody high-contrast monochrome, ultra sharp details, fine art photography, no text, no watermark',
    width: 800,
    height: 600,
    seed: 4521
  },
  {
    name: 'tech-stack-bg.jpg',
    prompt: 'dark minimalist atmospheric background, deep obsidian black-green texture, subtle glowing neon lime green light streak curving gracefully across the scene, soft ambient emerald mist and depth, 8k resolution, cinematic, no text, no watermark',
    width: 1920,
    height: 700,
    seed: 8812
  },
  {
    name: 'projects-mossy-rocks.jpg',
    prompt: 'cinematic eye-level view of dark damp slate and basalt rock ledges covered in vibrant green moss and alpine fern leaves, dark misty mountains in the background, moody cinematic natural lighting with soft green emerald rim light, pristine nature background plate, 8k resolution, ultra-detailed, photorealistic, no text, no watermark, no devices, clean landscape',
    width: 1920,
    height: 1200,
    seed: 9945
  },
  {
    name: 'experience-mist-mountains.jpg',
    prompt: 'moody cinematic dark alpine mountain slope with dramatic dark stone strata and gentle emerald green atmospheric fog, minimalist dark background, 8k resolution, photorealistic, no text, no watermark',
    width: 1920,
    height: 800,
    seed: 3319
  },
  {
    name: 'contact-moss-boulders.jpg',
    prompt: 'cinematic low-angle landscape of dark wet boulders and rocky terrain covered in lush emerald green moss and tiny fern plants framing the foreground, misty dark atmospheric background, moody lighting, 8k resolution, photorealistic, no text, no watermark',
    width: 1920,
    height: 800,
    seed: 6624
  }
];

function downloadImage(item) {
  return new Promise((resolve, reject) => {
    const encoded = encodeURIComponent(item.prompt);
    const url = `https://image.pollinations.ai/prompt/${encoded}?width=${item.width}&height=${item.height}&seed=${item.seed}&nologo=true&model=flux`;
    const dest = path.join(outDir, item.name);
    console.log(`Starting generation for: ${item.name}...`);

    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(file);
        file.on('finish', () => {
          file.close();
          const stats = fs.statSync(dest);
          console.log(`Successfully generated ${item.name} (${stats.size} bytes)`);
          resolve(dest);
        });
      } else {
        file.close();
        fs.unlinkSync(dest);
        reject(new Error(`Failed with HTTP status ${res.statusCode} for ${item.name}`));
      }
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      reject(err);
    });
  });
}

async function run() {
  for (const item of items) {
    try {
      await downloadImage(item);
    } catch (e) {
      console.error(`Error generating ${item.name}:`, e.message);
    }
  }
  console.log('All generation tasks completed!');
}

run();

const https = require('https');
const fs = require('fs');

const prompt = encodeURIComponent('cinematic cyberpunk anime style horizontal landscape of a young male developer in a dark hoodie with backpack sitting on rocks working on an open laptop with glowing purple logo, beside a glowing neon purple camping tent on a mountain cliff at sunrise, golden sun rising over mountain ridges, deep purple and magenta twilight sky, highly detailed, 8k resolution, razor sharp, masterpiece, no text, no watermark');
const url = `https://image.pollinations.ai/prompt/${prompt}?width=1920&height=1080&seed=42&nologo=true&model=flux`;

console.log('Requesting generation...');
const file = fs.createWriteStream('D:\\projects\\Sahil-Portfolio\\public\\images\\campsite-fresh-generated.jpg');

https.get(url, (res) => {
  console.log('Status:', res.statusCode, res.headers['content-type']);
  if (res.statusCode === 200) {
    res.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log('Downloaded successfully! File size:', fs.statSync('D:\\projects\\Sahil-Portfolio\\public\\images\\campsite-fresh-generated.jpg').size);
    });
  } else {
    console.log('Failed with status:', res.statusCode);
  }
}).on('error', (err) => {
  console.error('Error:', err.message);
});

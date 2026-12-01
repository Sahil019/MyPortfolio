import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const refPath = 'D:\\projects\\Sahil-Portfolio\\public\\images\\portfolio-reference.png';
const outDir = 'D:\\projects\\Sahil-Portfolio\\public\\images\\exact';

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// portfolio-reference.png is 1024 x 1536
// Let's extract key visual components with precision

async function extract() {
  const metadata = await sharp(refPath).metadata();
  console.log('Source:', metadata.width, 'x', metadata.height);

  // 1. Hero Mountain Backdrop (right side of hero from top to about)
  // Hero section runs roughly from y: 0 to y: 260
  // Rocks on the right: x: 400 to 1024, y: 0 to 260
  await sharp(refPath)
    .extract({ left: 350, top: 0, width: 674, height: 265 })
    .toFile(path.join(outDir, 'hero-mountains-exact.png'));
  console.log('Extracted hero-mountains-exact.png');

  // 2. About Section Target Photo (mountain landscape in square/rectangle with crosshair)
  // In reference, it's on the right of "Beyond the code."
  // Approx: left: 780 to 960, top: 270 to 395
  await sharp(refPath)
    .extract({ left: 785, top: 268, width: 175, height: 130 })
    .toFile(path.join(outDir, 'about-viewfinder-photo.png'));
  console.log('Extracted about-viewfinder-photo.png');

  // 3. Tech Stack 3D Ribbon (the 10 tilted 3D tiles with curved green streak)
  // Left: 180 to 860, top: 410 to 525
  await sharp(refPath)
    .extract({ left: 180, top: 410, width: 680, height: 110 })
    .toFile(path.join(outDir, 'tech-stack-ribbon-exact.png'));
  console.log('Extracted tech-stack-ribbon-exact.png');

  // 4. GeoTrack Device on Mossy Rock Mockup (Laptop on rock plateau with dark map)
  // Left: 290 to 620, top: 525 to 700
  await sharp(refPath)
    .extract({ left: 290, top: 525, width: 330, height: 185 })
    .toFile(path.join(outDir, 'mockup-geotrack-rock.png'));
  console.log('Extracted mockup-geotrack-rock.png');

  // 5. JalSaathi Phone standing on Mossy Rock Mockup
  // Left: 550 to 735, top: 690 to 885
  await sharp(refPath)
    .extract({ left: 550, top: 690, width: 185, height: 195 })
    .toFile(path.join(outDir, 'mockup-jalsaathi-rock.png'));
  console.log('Extracted mockup-jalsaathi-rock.png');

  // 6. Deccan Water Treatment Ultrawide Display on Rock Mockup
  // Left: 150 to 565, top: 865 to 1025
  await sharp(refPath)
    .extract({ left: 150, top: 865, width: 420, height: 165 })
    .toFile(path.join(outDir, 'mockup-deccan-rock.png'));
  console.log('Extracted mockup-deccan-rock.png');

  // 7. Messmate Tablet Dashboard on Mossy Rocks Mockup
  // Left: 430 to 855, top: 1010 to 1180
  await sharp(refPath)
    .extract({ left: 430, top: 1010, width: 425, height: 175 })
    .toFile(path.join(outDir, 'mockup-messmate-rock.png'));
  console.log('Extracted mockup-messmate-rock.png');

  // 8. Contact Section Bottom Landscape & Mossy Rocks
  // Left: 0 to 1024, top: 1420 to 1536
  await sharp(refPath)
    .extract({ left: 0, top: 1420, width: 1024, height: 116 })
    .toFile(path.join(outDir, 'contact-moss-rocks-bottom.png'));
  console.log('Extracted contact-moss-rocks-bottom.png');

  // 9. Full page clean reference image for backdrop or inspection
  console.log('All crops completed successfully!');
}

extract().catch(console.error);

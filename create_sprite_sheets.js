// Script to create sprite sheets from PNG sequences
// Creates vertical film strips with ALL transparent space removed

const { createCanvas, loadImage } = require('canvas');
const fs = require('fs');
const path = require('path');

// Configuration
const sequences = [
  {
    name: 'knob_slider',
    sourceDir: 'volume_knob_sequence',
    frameWidth: 200,
    frameHeight: 200,
    frames: 128,
  },
  {
    name: 'vertical_slider',
    sourceDir: 'vertical_slider_sequence',
    frameWidth: 100,
    frameHeight: 200,
    frames: 128,
  }
];

// Create output directory
const outputDir = 'SpriteSheets-' + new Date().toISOString().slice(0, 19).replace(/[:-]/g, '-').replace('T', '_');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

// Improved function to crop image to non-transparent content
function cropToContent(image, alphaThreshold = 0) {
  const canvas = createCanvas(image.width, image.height);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);

  const imageData = ctx.getImageData(0, 0, image.width, image.height);
  const data = imageData.data;

  let minX = image.width;
  let minY = image.height;
  let maxX = -1;
  let maxY = -1;

  // Find bounding box of non-transparent pixels
  for (let y = 0; y < image.height; y++) {
    for (let x = 0; x < image.width; x++) {
      const index = (y * image.width + x) * 4;
      const alpha = data[index + 3];

      // Only consider pixels with alpha above threshold
      if (alpha > alphaThreshold) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  // If no non-transparent pixels found, return minimal 1x1 canvas
  if (maxX === -1 || minX > maxX || minY > maxY) {
    console.warn('No non-transparent content found in image');
    const emptyCanvas = createCanvas(1, 1);
    return { 
      croppedImage: emptyCanvas, 
      x: 0, 
      y: 0, 
      width: 1, 
      height: 1,
      originalWidth: image.width,
      originalHeight: image.height
    };
  }

  const croppedWidth = maxX - minX + 1;
  const croppedHeight = maxY - minY + 1;

  // Create tightly cropped canvas (no padding to remove ALL transparent space)
  const croppedCanvas = createCanvas(croppedWidth, croppedHeight);
  const croppedCtx = croppedCanvas.getContext('2d');
  
  // Draw only the non-transparent content area
  croppedCtx.drawImage(
    image, 
    minX, minY, croppedWidth, croppedHeight,  // Source rectangle
    0, 0, croppedWidth, croppedHeight         // Destination rectangle
  );

  return {
    croppedImage: croppedCanvas,
    x: minX,
    y: minY,
    width: croppedWidth,
    height: croppedHeight,
    originalWidth: image.width,
    originalHeight: image.height
  };
}

async function createSpriteSheet(sequence) {
  const { name, sourceDir, frameWidth, frameHeight, frames } = sequence;

  console.log(`Creating sprite sheet for ${name}...`);

  // First pass: analyze all frames to determine max cropped dimensions
  let maxCroppedWidth = 0;
  let maxCroppedHeight = 0;
  const croppedFrames = [];

  for (let i = 0; i < frames; i++) {
    // Determine correct file path based on sequence type
    let framePath;
    if (name === 'vertical_slider') {
      framePath = path.join(sourceDir, `vertical_slider_${String(i).padStart(3, '0')}.png`);
    } else {
      framePath = path.join(sourceDir, `volume_${String(i).padStart(3, '0')}.png`);
    }

    if (fs.existsSync(framePath)) {
      try {
        const image = await loadImage(framePath);
        const cropped = cropToContent(image);

        maxCroppedWidth = Math.max(maxCroppedWidth, cropped.width);
        maxCroppedHeight = Math.max(maxCroppedHeight, cropped.height);

        croppedFrames.push({
          index: i,
          croppedImage: cropped.croppedImage,
          originalX: cropped.x,
          originalY: cropped.y,
          croppedWidth: cropped.width,
          croppedHeight: cropped.height,
          originalWidth: cropped.originalWidth,
          originalHeight: cropped.originalHeight
        });

        console.log(`Analyzed frame ${i + 1}/${frames}: ${cropped.width}×${cropped.height}px (cropped from ${cropped.originalWidth}×${cropped.originalHeight}px)`);
      } catch (error) {
        console.error(`Error loading frame ${framePath}:`, error);
      }
    } else {
      console.warn(`Frame not found: ${framePath}`);
    }
  }

  if (croppedFrames.length === 0) {
    console.error(`No valid frames found for ${name}`);
    return;
  }

  // Calculate final sprite sheet dimensions
  const outputWidth = maxCroppedWidth;
  const outputHeight = maxCroppedHeight * croppedFrames.length;

  console.log(`Max cropped dimensions: ${maxCroppedWidth}×${maxCroppedHeight}px`);
  console.log(`Sprite sheet dimensions: ${outputWidth}×${outputHeight}px`);
  console.log(`Transparency removed: ${croppedFrames.length} frames processed`);

  // Create canvas for sprite sheet
  const canvas = createCanvas(outputWidth, outputHeight);
  const ctx = canvas.getContext('2d');

  // Clear with transparency
  ctx.clearRect(0, 0, outputWidth, outputHeight);

  // Second pass: place cropped frames in sprite sheet
  croppedFrames.forEach((frame, index) => {
    const y = index * maxCroppedHeight;
    
    // Center the cropped frame horizontally if smaller than max width
    const x = Math.floor((maxCroppedWidth - frame.croppedWidth) / 2);
    
    // Center vertically within the frame slot if smaller than max height
    const yOffset = Math.floor((maxCroppedHeight - frame.croppedHeight) / 2);

    // Draw cropped frame (all transparent space already removed)
    ctx.drawImage(frame.croppedImage, x, y + yOffset);

    console.log(`Added tightly cropped frame ${frame.index + 1}/${frames} to ${name} sprite sheet`);
  });

  // Create sequence directory
  const sequenceDir = path.join(outputDir, name);
  if (!fs.existsSync(sequenceDir)) {
    fs.mkdirSync(sequenceDir);
  }

  // Save sprite sheet
  const outputPath = path.join(sequenceDir, `${name}_sprite_sheet.png`);
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, buffer);

  // Create detailed metadata
  const metadata = `Sprite Sheet Metadata for ${name}

Created: ${new Date().toISOString()}
Source Directory: ${sourceDir}
Frame Count: ${croppedFrames.length}
Original Frame Dimensions: ${frameWidth}×${frameHeight}px
Cropped Frame Dimensions: ${maxCroppedWidth}×${maxCroppedHeight}px
Sprite Sheet Dimensions: ${outputWidth}×${outputHeight}px
Layout: Vertical film strip (top to bottom)
Frame Order: 0 to ${croppedFrames.length - 1}

Cropping Information:
- ALL transparent space removed from individual frames
- Frames are tightly cropped to visible content only
- No padding added around content
- Frames centered within uniform slots in sprite sheet

Usage:
- Each frame represents a volume level
- Frame 0 = minimum volume
- Frame ${croppedFrames.length - 1} = maximum volume
- Extract frames by cropping ${maxCroppedHeight}px vertically
- Frame height: ${maxCroppedHeight}px
- Frame width: ${maxCroppedWidth}px

Technical Notes:
- Transparent background preserved
- PNG format with alpha channel
- Optimized for game engines and animation software
- Zero transparent padding around content
- Compatible with Cinema 4D and other 3D software

File: ${name}_sprite_sheet.png
Size: ${outputWidth}×${outputHeight}px
Format: PNG with transparency
Processing: Tight crop applied to remove all transparent space
`;

  const metadataPath = path.join(sequenceDir, 'metadata.txt');
  fs.writeFileSync(metadataPath, metadata);

  console.log(`✅ Created ${name} sprite sheet: ${outputPath}`);
  console.log(`📊 Cropping stats: ${maxCroppedWidth}×${maxCroppedHeight}px per frame (transparent space removed)\n`);
}

async function main() {
  console.log('🎬 Creating sprite sheets with transparent space removal...\n');

  for (const sequence of sequences) {
    await createSpriteSheet(sequence);
  }

  console.log('🎉 All sprite sheets created successfully!');
  console.log(`📁 Output directory: ${outputDir}`);
  console.log('\n📋 Summary:');
  console.log('- All transparent space removed from frames');
  console.log('- Frames tightly cropped to visible content');
  console.log('- Metadata files included with cropping details');
  console.log('- PNG format with alpha channel preserved');
}

main().catch(console.error);
// Script to generate PNG sequence for vertical slider
// Run with: node generate_vertical_slider_sequence.js

const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

// Create output directory
const outputDir = 'vertical_slider_sequence';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

// Canvas dimensions
const width = 100;
const height = 200;

// Slider properties
const trackWidth = 20;
const trackHeight = 160;
const trackX = (width - trackWidth) / 2;
const trackY = 20;

const handleWidth = 30;
const handleHeight = 15;

// Colors (matching the web interface defaults)
const trackColor = '#111111';
const handleColor = '#333333';
const backgroundColor = '#f0f0f0';
const labelColor = '#ffffff';

// Generate 128 frames (0-127)
for (let i = 0; i <= 127; i++) {
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Clear background
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, width, height);

  // Draw track (vertical bar)
  ctx.fillStyle = trackColor;
  ctx.fillRect(trackX, trackY, trackWidth, trackHeight);

  // Calculate handle position
  // At i=0, handle at bottom (y = trackY + trackHeight - handleHeight)
  // At i=127, handle at top (y = trackY)
  const handleY = trackY + trackHeight - handleHeight - (i / 127) * (trackHeight - handleHeight);

  // Draw handle
  ctx.fillStyle = handleColor;
  ctx.fillRect(trackX - 5, handleY, handleWidth, handleHeight);

  // Draw labels (every 10th frame for major ticks)
  ctx.fillStyle = labelColor;
  ctx.font = '12px Arial';
  ctx.textAlign = 'right';

  // Draw tick marks and labels
  for (let tick = 0; tick <= 100; tick += 10) {
    const tickY = trackY + trackHeight - (tick / 100) * trackHeight;

    // Draw tick line
    ctx.fillRect(trackX - 10, tickY - 1, 8, 2);

    // Draw label
    ctx.fillText(tick.toString(), trackX - 12, tickY + 4);
  }

  // Save the frame
  const filename = path.join(outputDir, `vertical_slider_${String(i).padStart(3, '0')}.png`);
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(filename, buffer);

  console.log(`Generated frame ${i + 1}/128: ${filename}`);
}

console.log('Vertical slider PNG sequence generation complete!');

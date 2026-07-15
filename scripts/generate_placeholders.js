const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'characters');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

// 1x1 transparent PNG base64 representation
const base64Png = "iVBOR050KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
const buffer = Buffer.from(base64Png, 'base64');

const characters = [
  'harry', 'hermione', 'ron', 'draco', 'luna', 'ginny', 'neville', 'dumbledore',
  'snape', 'sirius', 'lupin', 'hagrid', 'bellatrix', 'voldemort', 'dobby', 'mcgonagall'
];

characters.forEach(char => {
  const filePath = path.join(dir, `${char}.png`);
  fs.writeFileSync(filePath, buffer);
  console.log(`Created: ${filePath}`);
});

console.log("All character placeholders created successfully!");

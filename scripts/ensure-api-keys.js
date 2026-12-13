/**
 * Creates src/config/apiKeys.ts from the example file on a fresh clone so the
 * project always compiles. Runs automatically after `npm install`.
 */
const fs = require('fs');
const path = require('path');

const configDir = path.join(__dirname, '..', 'src', 'config');
const target = path.join(configDir, 'apiKeys.ts');
const example = path.join(configDir, 'apiKeys.example.ts');

if (!fs.existsSync(target)) {
  fs.copyFileSync(example, target);
  console.log(
    'Created src/config/apiKeys.ts. Add your REST Countries API key there.',
  );
}

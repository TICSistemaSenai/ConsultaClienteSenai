// tools/generate-environment.js
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envPath = process.env.ENV_FILE || '.env';
const parsed = dotenv.config({ path: envPath }).parsed || {};

function coerceValue(v) {
  if (/^(true|false)$/i.test(v)) return v.toLowerCase() === 'true';
  if (!Number.isNaN(Number(v))) return Number(v);
  return v;
}

const envObj = {};
for (const k of Object.keys(parsed)) envObj[k] = coerceValue(parsed[k]);

const content = `// This file is auto-generated from ${envPath}\nexport const environment = ${JSON.stringify(envObj, null, 2)} as const;\n`;

const outDir = path.resolve(__dirname, '../src/environments');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

fs.writeFileSync(path.join(outDir, 'environment.ts'), content);
fs.writeFileSync(path.join(outDir, 'environment.prod.ts'), content); // opcional: gerar o mesmo para prod ou usar .env.prod
console.log('Generated src/environments/environment.ts from', envPath);
// Sets Santa's secret key: node scripts/set-key.mjs "the new key"
// Stores only a SHA-256 hash in src/data/gate.ts, so the key itself is never in the site.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const key = process.argv.slice(2).join(' ');
if (!key) {
    console.error('Usage: node scripts/set-key.mjs "the new key"');
    process.exit(1);
}
// Must match normalize() in src/components/GateGuard.astro
const normalized = key.toLowerCase().replace(/[^a-z0-9]/g, '');
const hash = createHash('sha256').update(normalized).digest('hex');

const file = new URL('../src/data/gate.ts', import.meta.url);
const src = readFileSync(file, 'utf8').replace(/KEY_HASH = '[0-9a-f]*'/, `KEY_HASH = '${hash}'`);
writeFileSync(file, src);
console.log(`Key set (matches "${normalized}").`);

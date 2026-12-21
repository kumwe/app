/** Match every distributed Studio font notice to the unmodified licence in the locked package. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(path, 'utf8');
const { packages } = JSON.parse(read('package-lock.json'));
const policy = JSON.parse(read('resources/release/license-policy.json'));
const notices = read('public/assets/fonts-LICENSES.txt');
const fonts = Object.entries(packages).filter(([path]) => /^node_modules\/@fontsource(?:-variable)?\//u.test(path));
assert.deepEqual(fonts.map(([path, entry]) => `npm:${path}@${entry.version}`), policy.scoped['OFL-1.1']);
for (const [path, entry] of fonts) {
  assert.equal(entry.license, 'OFL-1.1');
  const name = path.slice('node_modules/'.length);
  const license = read(`${path}/LICENSE`).trim();
  assert.ok(license && notices.includes(`${name}@${entry.version}\n${license}`), `Missing or stale notice for ${name}.`);
}
console.log(`Verified ${fonts.length} Studio font licences.`);

/**
 * Refreshes the committed history of npm downloads
 * (src/data/npm-downloads.json): `pnpm update:npm-downloads`.
 */
import path from 'node:path';
import { SNAPSHOT_PATH, updateSnapshot } from '../src/lib/npm-downloads.js';
import { site } from '../src/site.config.js';

const { packages, until, months } = await updateSnapshot(site.npm.username);
const total = Object.values(months).reduce((a, b) => a + b, 0);
console.log(
  `Wrote ${path.relative(process.cwd(), SNAPSHOT_PATH)}: ` +
    `${packages.length} packages, ${total.toLocaleString('en-US')} ` +
    `downloads up to ${until}`
);

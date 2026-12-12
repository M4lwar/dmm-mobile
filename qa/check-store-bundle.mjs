import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

// Check the actual production export (Hermes bytecode), including modules behind unreachable UI.
const [, , directory, platform] = process.argv;
assert.ok(directory && ['ios', 'android'].includes(platform), 'Expected an Expo export directory and ios or android');
const metadata = JSON.parse(readFileSync(join(directory, 'metadata.json'), 'utf8'));
const bundle = readFileSync(join(directory, metadata.fileMetadata[platform].bundle));
for (const marker of ['Try the demo library', '/api/browser-state', 'Search titles']) {
	assert.ok(bundle.includes(marker), `Missing shared library feature: ${marker}`);
}
const discovery = ['/api/info/trakt?browse=', '/api/trakt/search', '/api/search/anime', '/api/handoff', 'Open on DMM'];
const present = discovery.filter((marker) => bundle.includes(marker));
assert.deepEqual(present, platform === 'ios' ? [] : discovery, `Unexpected DMM discovery features in ${platform} export`);

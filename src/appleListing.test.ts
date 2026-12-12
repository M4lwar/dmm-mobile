import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import rejected from './test/fixtures/apple-listing-2026-12-12.json';

it('describes the public demo, library search and server sync without promising signed-in web search on Apple platforms', () => {
	const copy = readFileSync(new URL('../docs/store/apple-description.txt', import.meta.url), 'utf8');
	for (const line of rejected.removedLines) expect(copy).not.toContain(line);
	expect(copy).toContain('Try the demo library');
	expect(copy).toContain('Search your library');
	expect(copy).toContain('syncs logins and settings');
	expect(copy).not.toMatch(/Open on DMM|dmmdemo|search titles and open/i);
});

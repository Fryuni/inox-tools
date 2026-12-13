import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test } from 'vitest';

test('shows source changes since the last tracked translation', ({ onTestFinished }) => {
	const cwd = mkdtempSync(join(tmpdir(), 'velox-luna-'));
	onTestFinished(() => rmSync(cwd, { recursive: true, force: true }));
	const git = (...args: string[]) =>
		execFileSync(
			'git',
			[
				'-c',
				'user.name=Test',
				'-c',
				'user.email=test@example.com',
				'-c',
				'commit.gpgSign=false',
				...args,
			],
			{ cwd }
		);
	git('init', '-q');
	const repository = { name: 'test/docs' };
	const sourceLocale = { label: 'English', lang: 'en' };
	const locales = [{ label: 'French', lang: 'fr' }];
	const config = {
		repository,
		sourceLocale,
		locales,
		files: [
			{
				type: 'universal',
				include: ['intro.md'],
				pattern: { source: '@path', locales: '@lang/@path' },
			},
		],
	};
	writeFileSync(join(cwd, 'lunaria.config.mjs'), 'export default ' + JSON.stringify(config));
	writeFileSync(
		join(cwd, 'legacy.json'),
		JSON.stringify({
			repository,
			defaultLocale: sourceLocale,
			locales,
			files: [{ type: 'universal', location: 'docs/**/*.md', pattern: 'docs/@lang/@path' }],
		})
	);
	mkdirSync(join(cwd, 'docs/en'), { recursive: true });
	mkdirSync(join(cwd, 'docs/fr'));
	writeFileSync(join(cwd, 'docs/en/intro.md'), 'Hello\n');
	writeFileSync(join(cwd, 'docs/fr/intro.md'), 'Bonjour\n');
	mkdirSync(join(cwd, 'fr'));
	writeFileSync(join(cwd, 'intro.md'), 'Hello\n');
	writeFileSync(join(cwd, 'fr/intro.md'), 'Bonjour\n');
	git('add', '.');
	git('commit', '-qm', 'Translate');
	writeFileSync(join(cwd, 'intro.md'), 'Welcome\n');
	writeFileSync(join(cwd, 'docs/en/intro.md'), 'Welcome\n');
	git('commit', '-qam', 'Update source');

	const cli = join(import.meta.dirname, '../dist/index.js');
	for (const args of [['intro.md'], ['docs/intro.md', '--config', 'legacy.json', '--rebuild']]) {
		const diff = execFileSync(process.execPath, [cli, 'fr', ...args], {
			cwd,
			encoding: 'utf8',
		});
		expect(diff).toContain('-Hello\n+Welcome');
	}
});

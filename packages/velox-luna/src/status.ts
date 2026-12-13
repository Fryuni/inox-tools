import { createLunaria, type LunariaUserConfig } from '@lunariajs/core';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import type { parseCommand } from './command.js';

type LegacyFile = { location: string; ignore?: string[]; pattern: string };

async function loadConfig(path: string): Promise<LunariaUserConfig> {
	if (!path.endsWith('.json')) return (await import(pathToFileURL(path).href)).default;

	const config = JSON.parse(await readFile(path, 'utf8'));
	if (!config.defaultLocale) return config;

	// Lunaria 0.1 JSON configs used an optional language segment for the source locale.
	return {
		repository: config.repository,
		sourceLocale: config.defaultLocale,
		locales: config.locales,
		tracking: {
			ignoredKeywords: config.ignoreKeywords,
			localizableProperty: config.localizableProperty,
		},
		files: config.files.map(({ location, ignore, pattern }: LegacyFile) => ({
			type: 'universal',
			include: [location],
			exclude: ignore,
			pattern: { source: pattern.replace('@lang/', '{@lang/}?'), locales: pattern },
		})),
	};
}

export async function getTargetStatus(command: ReturnType<typeof parseCommand>) {
	const { configPath, targetFile, locale, rebuild } = command;
	const path =
		configPath ?? (existsSync('lunaria.config.json') ? 'lunaria.config.json' : undefined);
	const lunaria = await createLunaria({
		config: path ? await loadConfig(path) : undefined,
		force: rebuild,
		logLevel: 'error',
	});
	const sources = await lunaria.getSourcePaths();
	const sourceFile =
		sources.find((file) => file.endsWith(targetFile)) ??
		sources.find((file) => {
			// Legacy callers used the shared path without the source language directory.
			const pattern = lunaria.findFilesEntry(file)?.pattern;
			if (!pattern || typeof pattern === 'string') return false;
			const [prefix, rest] = pattern.source.split('{@lang/}?');
			if (rest === undefined) return false;
			const localized = prefix + lunaria.config.sourceLocale.lang + '/';
			return file.startsWith(localized) && file.replace(localized, prefix).endsWith(targetFile);
		});
	const status = sourceFile && (await lunaria.getFileStatus(sourceFile));

	if (!status) {
		throw new Error(`Could not find status for target file: ${targetFile}`);
	}

	const translation = status.localizations.find((entry) => entry.lang === locale);
	if (!translation || translation.status === 'missing') {
		throw new Error(`Could not find localization for locale: ${locale}`);
	}

	return { sourceFile: status.source.path, sinceCommit: translation.git.latestTrackedCommit.hash };
}

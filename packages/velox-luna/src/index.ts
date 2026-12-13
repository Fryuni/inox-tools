import { parseCommand } from './command.js';
import { showDiffForFile } from './diff.js';
import { getTargetStatus } from './status.js';

async function main() {
	const { sourceFile, sinceCommit } = await getTargetStatus(parseCommand());
	await showDiffForFile(sourceFile, sinceCommit);
}

process.setSourceMapsEnabled(true);

main().catch((error) => {
	// eslint-disable-next-line no-console
	console.error(error);

	process.exit(1);
});

declare module '@it-astro:state' {
	export const getState: (key: string, valueIfMissing?: unknown) => unknown;
	export const hasState: (key: string) => boolean;
	export const setState: (key: string, value: unknown) => void;

	export type ServerStateLoaded = import('./src/events.js').ServerStateLoaded;
	export const ServerStateLoaded: typeof import('./src/events.js').ServerStateLoaded;
}

interface DocumentEventMap {
	'@it-astro:server-state-loaded': import('./src/events.js').ServerStateLoaded;
}

interface Window {
	'__@it-astro:request-state-data'?: import('./src/events.js').State;
}

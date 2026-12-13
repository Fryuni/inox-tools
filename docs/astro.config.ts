import { defineConfig, envField } from 'astro/config';
import starlight from '@astrojs/starlight';
import vercel from '@astrojs/vercel';
import starWarp from '@inox-tools/star-warp';
import starlightLinksValidator from 'starlight-links-validator';
import starlightCoolerCredit from 'starlight-cooler-credit';

process.env.ASTRO_PROJECT_ROOT = new URL('../', import.meta.url).toString();

const NEW_BADGE = {
	text: 'NEW',
	variant: 'success',
} as const;

const SITE =
	process.env.VERCEL_ENV !== 'production' && process.env.VERCEL_URL
		? `https://${process.env.VERCEL_URL}`
		: 'https://inox-tools.fryuni.dev';

// https://astro.build/config
export default defineConfig({
	adapter: vercel({
		skewProtection: true,
	}),
	site: SITE,
	trailingSlash: 'never',
	integrations: [
		starlight({
			title: 'Inox Tools',
			favicon: '/favicon.png',
			credits: true,
			lastUpdated: true,
			editLink: { baseUrl: 'https://github.com/Fryuni/inox-tools/edit/main/docs' },
			pagination: false,
			pagefind: true,
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/Fryuni/inox-tools',
				},
				{
					icon: 'discord',
					label: 'Discord',
					href: 'https://discord.com/channels/830184174198718474/1197638002764152843',
				},
			],
			components: {
				Banner: './src/components/Banner.astro',
				Head: './src/components/Head.astro',
				PageTitle: './src/components/PageTitle.astro',
				Sidebar: './src/components/Sidebar.astro',
				Search: './src/components/Search.astro',
			},
			sidebar: [
				{
					label: 'Tiny and Cute Integrations',
					collapsed: false,
					items: [
						{
							label: 'Custom Astro Routing',
							link: '/custom-routing',
						},
						{
							label: 'Git Redirect',
							link: '/git-redirect',
							badge: NEW_BADGE,
						},
						{
							label: 'Sitemap Extensions',
							link: '/sitemap-ext',
						},
						{
							label: 'Astro When',
							link: '/astro-when',
						},
						{
							label: 'Runtime Logger',
							link: '/runtime-logger',
						},
						{
							label: 'Star Warp',
							link: '/star-warp',
						},
						{
							label: 'Request State',
							link: '/request-state',
						},
						{
							label: 'Request Nanostores',
							link: '/request-nanostores',
						},
						{
							label: 'Cut Short',
							link: '/cut-short',
						},
						{
							label: 'Portal Gun',
							link: '/portal-gun',
						},
						{
							label: 'Server Islands',
							link: '/server-islands',
						},
						{
							label: 'Content Utilities',
							collapsed: false,
							items: [
								{
									autogenerate: {
										directory: 'content-utils',
									},
								},
							],
						},
					],
				},
				{
					label: 'Tools for Authors',
					collapsed: false,
					items: [
						{
							label: 'Every Astro',
							link: '/every-astro',
							badge: NEW_BADGE,
						},
						{
							label: 'Astro Integration Template',
							link: 'https://astro-integration-template.netlify.app',
						},
						{
							label: 'Astro Tests',
							link: '/astro-tests',
						},
						{
							label: 'Modular Station',
							collapsed: false,
							items: [
								{
									autogenerate: {
										directory: 'modular-station',
									},
								},
							],
						},
						{
							label: 'Inline Module',
							collapsed: true,
							items: [{ autogenerate: { directory: 'inline-mod' } }],
						},
					],
				},
			],
			plugins: [
				starlightLinksValidator({
					errorOnRelativeLinks: true,
				}),
				starlightCoolerCredit({
					credit: {
						title: 'Built for Astro',
						description: 'Use these tools on your Astro project',
						href: 'https://docs.astro.build',
					},
				}),
				starWarp(),
			],
		}),
	],
	env: {
		validateSecrets: true,
		schema: {
			ORAMA_CLOUD_PROJECT_ID: envField.string({
				context: 'client',
				access: 'public',
				optional: false,
			}),
			ORAMA_CLOUD_API_KEY: envField.string({
				context: 'client',
				access: 'public',
				optional: false,
			}),
			KROKI_URL: envField.string({
				context: 'server',
				access: 'public',
				optional: true,
				default: 'https://kroki.vps1.fryuni.dev',
			}),
		},
	},
	redirects: {
		'/content-utils/git': '/content-utils',
		'/content-utils/git-time': '/content-utils',
		'/modular-station': '/modular-station/api',
	},
	vite: {
		// Satteri resolves its platform-specific native binding at runtime.
		ssr: { external: ['satteri'] },
		// Orama's search component identifies its client by constructor.name.
		build: {
			rolldownOptions: { output: { keepNames: true } },
		},
	},
});

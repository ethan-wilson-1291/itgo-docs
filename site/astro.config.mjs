// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Homepage-only clone of https://docs.samita.io (English, no i18n).
export default defineConfig({
	integrations: [
		starlight({
			title: 'Samita docs',
			description:
				'Step-by-step guides for installing, setting up and troubleshooting Samita apps on Shopify.',
			favicon: '/favicon.svg',
			credits: false,
			customCss: ['./src/styles/samita.css'],
			components: {
				Header: './src/components/Header.astro',
				Hero: './src/components/Hero.astro',
				Footer: './src/components/Footer.astro',
				PageSidebar: './src/components/PageSidebar.astro',
				PageTitle: './src/components/PageTitle.astro',
				Sidebar: './src/components/Sidebar.astro',
			},
			social: [],
			head: [
				{
					tag: 'script',
					attrs: { type: 'text/javascript' },
					content: `
						window.$crisp = [];
						window.CRISP_WEBSITE_ID = 'd6659010-33c2-45c9-b1fb-757f76328288';
						$crisp.push(['set', 'session:data', [[['site', 'Document page']]]]);
						(function () {
							var d = document;
							var s = d.createElement('script');
							s.src = 'https://client.crisp.chat/l.js';
							s.async = 1;
							d.getElementsByTagName('head')[0].appendChild(s);
						})();
					`,
				},
			],
		}),
	],
});

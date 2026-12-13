// Per-app header strings cloned from the live Samita docs.
export interface AppPageData {
	/** Pagefind/search scope used by the live site's search box. */
	scope: string;
	searchPlaceholder: string;
	searchHint: string;
	installHref: string;
	greetingSubject: string;
}

export const appPages: Record<string, AppPageData | undefined> = {
	'bulk-price-editor-sami': {
		scope: 'bulk-price-editor-sami',
		searchPlaceholder: 'Search Bulk Price Editor',
		searchHint: 'Search guides in Bulk Price Editor.',
		installHref:
			'https://apps.shopify.com/bulk-price-editor-sami?utm_source=samita-docs&utm_medium=header&utm_campaign=bulk-price-editor-sami',
		greetingSubject: 'Bulk Price Editor',
	},
};

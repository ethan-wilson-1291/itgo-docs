// Per-app header strings cloned from the live Samita docs.
export interface AppPageData {
	/** Pagefind/search scope used by the live site's search box. */
	scope: string;
	searchPlaceholder: string;
	searchHint: string;
	installHref: string;
	greetingSubject: string;
}

export const BULK_PRICE_EDITOR_APP = 'bulk-price-editor-sami';
export const PRIVACY_POLICY_PAGE = 'privacy-policy';

export function isBulkPriceEditorPage(entryId: string) {
	return entryId === BULK_PRICE_EDITOR_APP || entryId.startsWith(`${BULK_PRICE_EDITOR_APP}/`);
}

export function isPrivacyPolicyPage(entryId: string) {
	return entryId === PRIVACY_POLICY_PAGE;
}

export function isSamitaDocPage(entryId: string) {
	return isBulkPriceEditorPage(entryId) || isPrivacyPolicyPage(entryId);
}

export function getAppPageData(entryId: string) {
	return appPages[entryId.split('/')[0] ?? ''];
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

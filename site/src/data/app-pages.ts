// Per-app header strings cloned from the live ItGo.
export interface AppPageData {
	/** Pagefind/search scope used by the live site's search box. */
	scope: string;
	searchPlaceholder: string;
	searchHint: string;
	installHref: string;
	greetingSubject: string;
}

export const BULK_PRICE_EDITOR_APP = 'bulk-price-editor-itgo';
export const EU_WITHDRAWAL_FORM_APP = 'eu-withdrawal-form';
export const PRIVACY_POLICY_PAGE = 'privacy-policy';

export function isBulkPriceEditorPage(entryId: string) {
	return entryId === BULK_PRICE_EDITOR_APP || entryId.startsWith(`${BULK_PRICE_EDITOR_APP}/`);
}

export function isEuWithdrawalFormPage(entryId: string) {
	return entryId === EU_WITHDRAWAL_FORM_APP || entryId.startsWith(`${EU_WITHDRAWAL_FORM_APP}/`);
}

export function isPrivacyPolicyPage(entryId: string) {
	return entryId === PRIVACY_POLICY_PAGE;
}

export function isItGoDocPage(entryId: string) {
	return (
		isBulkPriceEditorPage(entryId) ||
		isEuWithdrawalFormPage(entryId) ||
		isPrivacyPolicyPage(entryId)
	);
}

export function getAppPageData(entryId: string) {
	return appPages[entryId.split('/')[0] ?? ''];
}

export const appPages: Record<string, AppPageData | undefined> = {
	'bulk-price-editor-itgo': {
		scope: 'bulk-price-editor-itgo',
		searchPlaceholder: 'Search Bulk Product Editor',
		searchHint: 'Search guides in Bulk Product Editor.',
		installHref:
			'https://apps.shopify.com/bulk-price-editor-itgo?utm_source=itgo-docs&utm_medium=header&utm_campaign=bulk-price-editor-itgo',
		greetingSubject: 'Bulk Product Editor',
	},
	'eu-withdrawal-form': {
		scope: 'eu-withdrawal-form',
		searchPlaceholder: 'Search EU Withdrawal Form',
		searchHint: 'Search guides in EU Withdrawal Form.',
		installHref:
			'https://apps.shopify.com/eu-widerrufsbutton?utm_source=itgo-docs&utm_medium=header&utm_campaign=eu-withdrawal-form',
		greetingSubject: 'EU Withdrawal Form',
	},
};

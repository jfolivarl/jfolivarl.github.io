import { browser } from '$app/environment';
import { getLocale, setLocale, type Locale } from '$lib/paraglide/runtime';

export type { Locale };

export const locales: { id: Locale; label: string; name: string }[] = [
	{ id: 'es', label: 'ES', name: 'Español' },
	{ id: 'en', label: 'EN', name: 'English' },
	{ id: 'it', label: 'IT', name: 'Italiano' }
];

class I18nState {
	locale = $state<Locale>('es');

	init() {
		if (!browser) return;
		const current = getLocale();
		this.locale = current;
		document.documentElement.lang = current;
	}

	set(next: Locale) {
		this.locale = next;
		if (browser) {
			setLocale(next, { reload: false });
			document.documentElement.lang = next;
		}
	}
}

export const i18n = new I18nState();

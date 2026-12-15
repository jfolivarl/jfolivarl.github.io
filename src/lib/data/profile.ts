import * as m from '$lib/paraglide/messages';
import type { Locale } from '$lib/i18n.svelte';

export interface FocusPillar {
	title: string;
	detail: string;
}

export const profileBase = {
	name: 'Juan Felipe Olivar Londoño',
	shortName: 'JF Olivar L',
	role: 'Data & GIS Developer',
	photo: '/avatar.webp',
	coordinates: '41.6488° N, 0.8891° W',
	email: 'juanf.olivarlondono@gmail.com',
	github: 'https://github.com/jfolivarl',
	linkedin: 'https://www.linkedin.com/in/J-F-Olivar-Londo%C3%B1o',
	siteUrl: 'https://jfolivarl.github.io/'
};

export function getProfileContent(locale: Locale): {
	location: string;
	headlineSummary: string;
	pillars: FocusPillar[];
} {
	const opts = { locale };
	return {
		location: m.profile_location({}, opts),
		headlineSummary: m.profile_summary({}, opts),
		pillars: [
			{ title: m.pillar_gis_title({}, opts), detail: m.pillar_gis_detail({}, opts) },
			{ title: m.pillar_data_title({}, opts), detail: m.pillar_data_detail({}, opts) },
			{ title: m.pillar_web_title({}, opts), detail: m.pillar_web_detail({}, opts) }
		]
	};
}

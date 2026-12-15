import * as m from '$lib/paraglide/messages';
import type { Locale } from '$lib/i18n.svelte';

export interface ExperienceEntry {
	id: string;
	organization: string;
	role: string;
	period: string;
	startYear: number;
	endYear: number;
	current?: boolean;
	domain: string;
	link?: string;
	summary: string;
	tags: string;
}

export interface EducationEntry {
	id: string;
	degree: string;
	institution: string;
	period: string;
	level: 'posgrado' | 'grado' | 'tecnica';
}

export const TIMELINE_MIN_YEAR = 2017;
export const TIMELINE_MAX_YEAR = 2026;

export function getExperience(locale: Locale): ExperienceEntry[] {
	const o = { locale };
	return [
		{
			id: 'veci',
			organization: m.exp_veci_org({}, o),
			role: m.exp_veci_role({}, o),
			period: m.exp_veci_period({}, o),
			startYear: 2024.33,
			endYear: 2026,
			current: true,
			domain: m.exp_veci_domain({}, o),
			link: 'https://www.elcorteingles.es/informacioncorporativa/es/quienes-somos/lineas-de-negocio/',
			summary: m.exp_veci_summary({}, o),
			tags: m.exp_veci_tags({}, o)
		},
		{
			id: 'wsr',
			organization: m.exp_wsr_org({}, o),
			role: m.exp_wsr_role({}, o),
			period: '2024',
			startYear: 2024,
			endYear: 2024.75,
			domain: m.exp_wsr_domain({}, o),
			link: 'https://wsrintegral.com/',
			summary: m.exp_wsr_summary({}, o),
			tags: m.exp_wsr_tags({}, o)
		},
		{
			id: 'halcon',
			organization: m.exp_halcon_org({}, o),
			role: m.exp_halcon_role({}, o),
			period: '2023 – 2024',
			startYear: 2023.37,
			endYear: 2024.32,
			domain: m.exp_halcon_domain({}, o),
			link: 'https://www.halconviajes.com/',
			summary: m.exp_halcon_summary({}, o),
			tags: m.exp_halcon_tags({}, o)
		},
		{
			id: 'fedivalca',
			organization: m.exp_fedivalca_org({}, o),
			role: m.exp_fedivalca_role({}, o),
			period: '2022 – 2024',
			startYear: 2022,
			endYear: 2024.2,
			domain: m.exp_fedivalca_domain({}, o),
			link: 'https://www.fedivalca.org/',
			summary: m.exp_fedivalca_summary({}, o),
			tags: m.exp_fedivalca_tags({}, o)
		},
		{
			id: 'ops',
			organization: m.exp_ops_org({}, o),
			role: m.exp_ops_role({}, o),
			period: '2017 – 2023',
			startYear: 2017.88,
			endYear: 2023.37,
			domain: m.exp_ops_domain({}, o),
			summary: m.exp_ops_summary({}, o),
			tags: m.exp_ops_tags({}, o)
		}
	];
}

export function getEducation(locale: Locale): EducationEntry[] {
	const o = { locale };
	return [
		{
			id: 'tig',
			degree: m.edu_tig_degree({}, o),
			institution: m.edu_unizar({}, o),
			period: '2019 – 2020',
			level: 'posgrado'
		},
		{
			id: 'ot',
			degree: m.edu_ot_degree({}, o),
			institution: m.edu_unizar({}, o),
			period: '2018 – 2019',
			level: 'posgrado'
		},
		{
			id: 'tur',
			degree: m.edu_tur_degree({}, o),
			institution: m.edu_unizar({}, o),
			period: '2012 – 2016',
			level: 'grado'
		},
		{
			id: 'mkt',
			degree: m.edu_mkt_degree({}, o),
			institution: m.edu_columbus({}, o),
			period: '2010 – 2011',
			level: 'tecnica'
		}
	];
}

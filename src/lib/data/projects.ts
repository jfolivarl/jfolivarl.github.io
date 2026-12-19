import * as m from '$lib/paraglide/messages';
import type { Locale } from '$lib/i18n.svelte';

export type ProjectDomain = 'gis' | 'data' | 'web';

export interface ProjectItem {
	id: string;
	title: string;
	shortTitle: string;
	domain: ProjectDomain;
	domainLabel: string;
	year: string;
	scope: string;
	lat: number;
	lon: number;
	summary: string;
	deliverables: string[];
	stack: string[];
	url: string;
	featured?: boolean;
	mapVariant: 'contours' | 'route' | 'pins' | 'matrix' | 'grid' | 'cards' | 'hex';
}

export function getProjects(locale: Locale): ProjectItem[] {
	const o = { locale };
	return [
		{
			id: 'geomarketing',
			title: m.proj_geo_title({}, o),
			shortTitle: m.proj_geo_short({}, o),
			domain: 'gis',
			domainLabel: m.proj_geo_domain({}, o),
			year: '2026',
			scope: m.proj_geo_scope({}, o),
			lat: 41.642,
			lon: -0.927,
			summary: m.proj_geo_summary({}, o),
			deliverables: [m.proj_geo_d1({}, o), m.proj_geo_d2({}, o), m.proj_geo_d3({}, o)],
			stack: ['Python', 'Leaflet', 'Quarto', 'GitHub Actions', m.proj_geo_tag_spatial({}, o)],
			url: 'https://jfolivarl.github.io/geomarketing/',
			featured: true,
			mapVariant: 'hex'
		},
		{
			id: 'fedivalca-visor',
			title: m.proj_fedivalca_title({}, o),
			shortTitle: m.proj_fedivalca_short({}, o),
			domain: 'gis',
			domainLabel: m.proj_fedivalca_domain({}, o),
			year: '2023',
			scope: m.proj_fedivalca_scope({}, o),
			lat: 41.477,
			lon: -1.375,
			summary: m.proj_fedivalca_summary({}, o),
			deliverables: [
				m.proj_fedivalca_d1({}, o),
				m.proj_fedivalca_d2({}, o),
				m.proj_fedivalca_d3({}, o)
			],
			stack: ['QGIS', 'Leaflet', 'Web GIS', m.proj_fedivalca_tag_carto({}, o)],
			url: 'https://www.fedivalca.org/',
			featured: true,
			mapVariant: 'contours'
		},
		{
			id: 'mi-ruta',
			title: m.proj_miruta_title({}, o),
			shortTitle: m.proj_miruta_short({}, o),
			domain: 'gis',
			domainLabel: m.proj_miruta_domain({}, o),
			year: '2025',
			scope: m.proj_miruta_scope({}, o),
			lat: 41.65,
			lon: -0.89,
			summary: m.proj_miruta_summary({}, o),
			deliverables: [
				m.proj_miruta_d1({}, o),
				m.proj_miruta_d2({}, o),
				m.proj_miruta_d3({}, o)
			],
			stack: ['JavaScript', 'Geolocation API', 'Web Mapping', 'HTML / CSS'],
			url: 'https://jfolivarl.github.io/mi-ruta/',
			featured: true,
			mapVariant: 'route'
		},
		{
			id: 'mis-viajes',
			title: m.proj_misviajes_title({}, o),
			shortTitle: m.proj_misviajes_short({}, o),
			domain: 'gis',
			domainLabel: m.proj_misviajes_domain({}, o),
			year: '2025',
			scope: m.proj_misviajes_scope({}, o),
			lat: 43.6,
			lon: 1.44,
			summary: m.proj_misviajes_summary({}, o),
			deliverables: [
				m.proj_misviajes_d1({}, o),
				m.proj_misviajes_d2({}, o),
				m.proj_misviajes_d3({}, o)
			],
			stack: ['JavaScript', 'Web Mapping', 'LocalStorage', 'HTML / CSS'],
			url: 'https://jfolivarl.github.io/mis-viajes/',
			featured: true,
			mapVariant: 'pins'
		},
		{
			id: 'buscador-de-viajes',
			title: m.proj_buscador_title({}, o),
			shortTitle: m.proj_buscador_short({}, o),
			domain: 'data',
			domainLabel: m.proj_buscador_domain({}, o),
			year: '2025',
			scope: m.proj_buscador_scope({}, o),
			lat: 40.42,
			lon: -3.7,
			summary: m.proj_buscador_summary({}, o),
			deliverables: [
				m.proj_buscador_d1({}, o),
				m.proj_buscador_d2({}, o),
				m.proj_buscador_d3({}, o)
			],
			stack: ['JavaScript', 'URL Templates', 'LocalStorage', 'HTML / CSS'],
			url: 'https://jfolivarl.github.io/buscador-de-viajes/',
			featured: true,
			mapVariant: 'matrix'
		},
		{
			id: 'mi-espacio',
			title: m.proj_miespacio_title({}, o),
			shortTitle: m.proj_miespacio_short({}, o),
			domain: 'web',
			domainLabel: m.proj_miespacio_domain({}, o),
			year: '2025',
			scope: m.proj_miespacio_scope({}, o),
			lat: 41.65,
			lon: -0.89,
			summary: m.proj_miespacio_summary({}, o),
			deliverables: [
				m.proj_miespacio_d1({}, o),
				m.proj_miespacio_d2({}, o),
				m.proj_miespacio_d3({}, o)
			],
			stack: ['JavaScript', 'LocalStorage', 'PWA', 'HTML / CSS'],
			url: 'https://jfolivarl.github.io/Mi-espacio/',
			mapVariant: 'grid'
		},
		{
			id: 'eng-b1',
			title: m.proj_engb1_title({}, o),
			shortTitle: m.proj_engb1_short({}, o),
			domain: 'web',
			domainLabel: m.proj_engb1_domain({}, o),
			year: '2025',
			scope: m.proj_engb1_scope({}, o),
			lat: 41.65,
			lon: -0.89,
			summary: m.proj_engb1_summary({}, o),
			deliverables: [
				m.proj_engb1_d1({}, o),
				m.proj_engb1_d2({}, o),
				m.proj_engb1_d3({}, o)
			],
			stack: ['JavaScript', 'Spaced Repetition', 'Web Audio', 'HTML / CSS'],
			url: 'https://jfolivarl.github.io/eng-b1/',
			mapVariant: 'cards'
		}
	];
}

export function getProjectFilters(locale: Locale): { id: 'all' | ProjectDomain; label: string }[] {
	const o = { locale };
	return [
		{ id: 'all', label: m.projects_filter_all({}, o) },
		{ id: 'gis', label: m.projects_filter_gis({}, o) },
		{ id: 'data', label: m.projects_filter_data({}, o) },
		{ id: 'web', label: m.projects_filter_web({}, o) }
	];
}

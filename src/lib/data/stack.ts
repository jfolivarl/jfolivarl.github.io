import * as m from '$lib/paraglide/messages';
import type { Locale } from '$lib/i18n.svelte';

export interface StackLayer {
	id: string;
	layer: string;
	focus: string;
	primary: string[];
	applied: string;
}

export function getStackLayers(locale: Locale): StackLayer[] {
	const o = { locale };
	return [
		{
			id: 'gis',
			layer: m.stack_gis_layer({}, o),
			focus: m.stack_gis_focus({}, o),
			primary: [
				'QGIS',
				'PostGIS',
				'GDAL',
				'Google Earth Engine',
				'COG / STAC',
				'Rasterio / Xarray',
				'OGC API',
				'MapLibre GL',
				'Leaflet',
				'GeoParquet',
				'PMTiles',
				'ArcGIS'
			],
			applied: m.stack_gis_applied({}, o)
		},
		{
			id: 'data',
			layer: m.stack_data_layer({}, o),
			focus: m.stack_data_focus({}, o),
			primary: [
				'GeoDCAT-AP',
				'INSPIRE',
				'ISO 19115',
				'CKAN',
				'GeoNetwork',
				'OpenMetadata',
				'JSON-LD'
			],
			applied: m.stack_data_applied({}, o)
		},
		{
			id: 'languages',
			layer: m.stack_lang_layer({}, o),
			focus: m.stack_lang_focus({}, o),
			primary: ['TypeScript', 'Python', 'R', 'Go', 'SQL', 'DuckDB', 'RStudio'],
			applied: m.stack_lang_applied({}, o)
		},
		{
			id: 'web',
			layer: m.stack_web_layer({}, o),
			focus: m.stack_web_focus({}, o),
			primary: [
				'Svelte',
				'SvelteKit',
				'JavaScript',
				'HTML / CSS',
				'Google Cloud',
				'BigQuery GIS',
				'Google Maps Platform',
				'Docker',
				'GitHub Actions'
			],
			applied: m.stack_web_applied({}, o)
		},
		{
			id: 'ai',
			layer: m.stack_ai_layer({}, o),
			focus: m.stack_ai_focus({}, o),
			primary: [
				m.stack_ai_term_agentic({}, o),
				'MCP',
				m.stack_ai_term_assisted({}, o),
				'RAG',
				'Context Engineering'
			],
			applied: m.stack_ai_applied({}, o)
		}
	];
}

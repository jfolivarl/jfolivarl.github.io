export const techLinks: Record<string, string> = {
	QGIS: 'https://qgis.org/',
	PostGIS: 'https://postgis.net/',
	GDAL: 'https://gdal.org/',
	'Google Earth Engine': 'https://earthengine.google.com/',
	'COG / STAC': 'https://stacspec.org/',
	'Rasterio / Xarray': 'https://rasterio.readthedocs.io/',
	'OGC API': 'https://ogcapi.ogc.org/',
	'MapLibre GL': 'https://maplibre.org/',
	Leaflet: 'https://leafletjs.com/',
	GeoParquet: 'https://geoparquet.org/',
	PMTiles: 'https://docs.protomaps.com/pmtiles/',
	ArcGIS: 'https://www.esri.com/en-us/arcgis/about-arcgis/overview',
	'Web GIS': 'https://www.ogc.org/standards/',
	'Web Mapping': 'https://www.ogc.org/standards/',
	Cartografía: 'https://www.ign.es/',
	Cartography: 'https://www.ign.es/',
	Cartografia: 'https://www.ign.es/',

	'GeoDCAT-AP': 'https://semiceu.github.io/GeoDCAT-AP/releases/',
	INSPIRE: 'https://knowledge-base.inspire.ec.europa.eu/',
	'ISO 19115': 'https://www.iso.org/standard/53798.html',
	CKAN: 'https://ckan.org/',
	GeoNetwork: 'https://geonetwork-opensource.org/',
	OpenMetadata: 'https://open-metadata.org/',
	'JSON-LD': 'https://json-ld.org/',

	TypeScript: 'https://www.typescriptlang.org/',
	Python: 'https://www.python.org/',
	R: 'https://www.r-project.org/',
	RStudio: 'https://posit.co/products/open-source/rstudio/',
	Go: 'https://go.dev/',
	SQL: 'https://www.postgresql.org/docs/current/sql.html',
	DuckDB: 'https://duckdb.org/',

	Svelte: 'https://svelte.dev/',
	SvelteKit: 'https://svelte.dev/docs/kit/introduction',
	JavaScript: 'https://developer.mozilla.org/docs/Web/JavaScript',
	HTML: 'https://developer.mozilla.org/docs/Web/HTML',
	CSS: 'https://developer.mozilla.org/docs/Web/CSS',
	'HTML/CSS': 'https://developer.mozilla.org/docs/Web/HTML',
	'HTML / CSS': 'https://developer.mozilla.org/docs/Web/HTML',
	'Google Cloud': 'https://cloud.google.com/',
	'BigQuery GIS': 'https://cloud.google.com/bigquery/docs/geospatial-intro',
	'Google Maps Platform': 'https://developers.google.com/maps',
	Docker: 'https://www.docker.com/',
	'GitHub Actions': 'https://docs.github.com/actions',
	GitHub: 'https://github.com/jfolivarl',

	MCP: 'https://modelcontextprotocol.io/',
	RAG: 'https://en.wikipedia.org/wiki/Retrieval-augmented_generation',

	'Geolocation API': 'https://developer.mozilla.org/docs/Web/API/Geolocation_API',
	LocalStorage: 'https://developer.mozilla.org/docs/Web/API/Window/localStorage',
	'URL Templates': 'https://developer.mozilla.org/docs/Web/API/URLSearchParams',
	PWA: 'https://web.dev/explore/progressive-web-apps',
	'Spaced Repetition': 'https://en.wikipedia.org/wiki/Spaced_repetition',
	'Web Audio': 'https://developer.mozilla.org/docs/Web/API/Web_Audio_API'
};

export function getTechUrl(label: string): string | undefined {
	return techLinks[label];
}

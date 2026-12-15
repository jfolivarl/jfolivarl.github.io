<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import Navbar from '$lib/components/Navbar.svelte';
	import ArtifactDeck from '$lib/components/ArtifactDeck.svelte';
	import TrajectoryLedger from '$lib/components/TrajectoryLedger.svelte';
	import StackMatrix from '$lib/components/StackMatrix.svelte';
	import ProjectCatalog from '$lib/components/ProjectCatalog.svelte';
	import ContactFooter from '$lib/components/ContactFooter.svelte';
	import { profileBase } from '$lib/data/profile';
	import { i18n } from '$lib/i18n.svelte';

	let opts = $derived({ locale: i18n.locale });

	const structuredData = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profileBase.name,
		url: profileBase.siteUrl,
		jobTitle: profileBase.role,
		email: profileBase.email,
		sameAs: [profileBase.linkedin, profileBase.github],
		alumniOf: {
			'@type': 'CollegeOrUniversity',
			name: 'Universidad de Zaragoza'
		},
		knowsAbout: [
			'Geographic Information Systems (GIS)',
			'Web GIS & Cartography',
			'PostGIS',
			'GDAL',
			'Google Earth Engine',
			'Remote Sensing',
			'OGC APIs',
			'MapLibre GL',
			'Leaflet',
			'GeoParquet',
			'STAC',
			'Google Cloud',
			'BigQuery GIS',
			'Google Maps Platform',
			'Data Catalogs',
			'Metadata Standards',
			'GeoDCAT-AP',
			'INSPIRE',
			'ISO 19115',
			'JSON-LD',
			'Open Data',
			'TypeScript',
			'Python',
			'R',
			'Go',
			'SvelteKit',
			'SQL',
			'DuckDB',
			'Agentic AI',
			'Model Context Protocol (MCP)',
			'Territorial Planning'
		]
	});
</script>

<svelte:head>
	<title>{profileBase.name} · {profileBase.role}</title>
	<meta name="description" content={m.meta_description({}, opts)} />
	<meta name="author" content={profileBase.name} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="{profileBase.name} · {profileBase.role}" />
	<meta property="og:description" content={m.og_description({}, opts)} />
	<meta property="og:url" content={profileBase.siteUrl} />
	<meta property="og:image" content="{profileBase.siteUrl}icon-512.png" />
	<link rel="canonical" href={profileBase.siteUrl} />
	{@html `<script type="application/ld+json">${structuredData}</script>`}
</svelte:head>

<a class="skip-link" href="#content">{m.skip_to_content({}, opts)}</a>

<Navbar />

<main id="content">
	<ArtifactDeck />
	<StackMatrix />
	<TrajectoryLedger />
	<ProjectCatalog />
	<ContactFooter />
</main>

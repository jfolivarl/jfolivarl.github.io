<script lang="ts">
	import { onMount } from 'svelte';
	import * as m from '$lib/paraglide/messages';
	import type { ProjectItem } from '$lib/data/projects';
	import { i18n } from '$lib/i18n.svelte';

	let {
		project
	}: {
		project: ProjectItem;
	} = $props();

	let canvasEl: HTMLCanvasElement | undefined = $state();
	let stageEl: HTMLDivElement | undefined = $state();

	let activeCoords = $state('');
	let activeFeature = $state('');

	function formatCoords(lat: number, lon: number): string {
		const latDir = lat >= 0 ? 'N' : 'S';
		const lonDir = lon >= 0 ? 'E' : 'W';
		return `${Math.abs(lat).toFixed(3)}° ${latDir}, ${Math.abs(lon).toFixed(3)}° ${lonDir}`;
	}

	function easeInOutCubic(t: number): number {
		return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
	}

	function easeOutExpo(t: number): number {
		return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
	}

	function cubicBezierPoint(
		p0: [number, number],
		p1: [number, number],
		p2: [number, number],
		p3: [number, number],
		t: number
	): [number, number] {
		const u = 1 - t;
		const tt = t * t;
		const uu = u * u;
		const uuu = uu * u;
		const ttt = tt * t;
		return [
			uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
			uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1]
		];
	}

	function quadBezierPoint(
		p0: [number, number],
		p1: [number, number],
		p2: [number, number],
		t: number
	): [number, number] {
		const u = 1 - t;
		return [
			u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
			u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]
		];
	}

	const fedivalcaNodes = [
		{ name: 'Épila', nx: 0.31, ny: 0.27, popR: 13, dens: 0.55, natura: true, biz: 0.72, lat: 41.599, lon: -1.281 },
		{ name: 'La Muela', nx: 0.58, ny: 0.25, popR: 15, dens: 0.72, natura: false, biz: 0.92, lat: 41.58, lon: -1.117 },
		{ name: 'Botorrita', nx: 0.78, ny: 0.34, popR: 6, dens: 0.35, natura: true, biz: 0.3, lat: 41.506, lon: -1.03 },
		{ name: 'La Almunia', nx: 0.24, ny: 0.52, popR: 18, dens: 1.0, natura: false, biz: 1.0, lat: 41.477, lon: -1.375 },
		{ name: 'Ricla', nx: 0.16, ny: 0.39, popR: 9, dens: 0.48, natura: true, biz: 0.45, lat: 41.506, lon: -1.404 },
		{ name: 'Cariñena', nx: 0.45, ny: 0.67, popR: 12, dens: 0.62, natura: false, biz: 0.8, lat: 41.338, lon: -1.226 },
		{ name: 'Muel', nx: 0.71, ny: 0.46, popR: 7.5, dens: 0.4, natura: true, biz: 0.38, lat: 41.466, lon: -1.084 },
		{ name: 'Vistabella', nx: 0.59, ny: 0.79, popR: 4.5, dens: 0.12, natura: true, biz: 0.14, lat: 41.224, lon: -1.158 },
		{ name: 'Aguarón', nx: 0.36, ny: 0.76, popR: 6, dens: 0.25, natura: true, biz: 0.26, lat: 41.339, lon: -1.271 }
	];

	const fedivalcaComarcas: { name: string; pts: [number, number][] }[] = [
		{
			name: 'Valdejalón',
			pts: [
				[0.1, 0.22],
				[0.44, 0.15],
				[0.64, 0.2],
				[0.52, 0.48],
				[0.28, 0.62],
				[0.12, 0.52]
			]
		},
		{
			name: 'Campo de Cariñena',
			pts: [
				[0.28, 0.62],
				[0.52, 0.48],
				[0.72, 0.58],
				[0.64, 0.86],
				[0.34, 0.84]
			]
		},
		{
			name: 'Comarca Central',
			pts: [
				[0.64, 0.2],
				[0.86, 0.26],
				[0.84, 0.48],
				[0.72, 0.58],
				[0.52, 0.48]
			]
		}
	];

	const opts = { locale: i18n.locale };
	const fedivalcaLayers = [
		{ label: m.stage_layer_pop({}, opts), focusIdx: 3 },
		{ label: m.stage_layer_dens({}, opts), focusIdx: 7 },
		{ label: m.stage_layer_natura({}, opts), focusIdx: 0 },
		{ label: m.stage_layer_biz({}, opts), focusIdx: 1 }
	];
	const levelPrefix = m.stage_level_prefix({}, opts);

	const miRutaStops = [
		{ name: 'Pilar', nx: 0.22, ny: 0.34, lat: 41.656, lon: -0.878 },
		{ name: 'La Seo', nx: 0.44, ny: 0.29, lat: 41.654, lon: -0.875 },
		{ name: 'Puente Piedra', nx: 0.72, ny: 0.36, lat: 41.658, lon: -0.876 },
		{ name: 'El Tubo', nx: 0.64, ny: 0.66, lat: 41.652, lon: -0.879 },
		{ name: 'Mercado', nx: 0.34, ny: 0.7, lat: 41.655, lon: -0.886 },
		{ name: 'Alfonso I', nx: 0.2, ny: 0.54, lat: 41.653, lon: -0.882 }
	];

	const urbanBlocks: [number, number, number, number][] = [
		[0.08, 0.36, 0.1, 0.14],
		[0.12, 0.56, 0.14, 0.18],
		[0.27, 0.4, 0.14, 0.16],
		[0.32, 0.62, 0.16, 0.16],
		[0.46, 0.38, 0.15, 0.18],
		[0.52, 0.62, 0.14, 0.17],
		[0.66, 0.42, 0.14, 0.16],
		[0.74, 0.62, 0.15, 0.16],
		[0.83, 0.36, 0.11, 0.2]
	];

	const europeCoastline: [number, number][] = [
		[0.05, 0.76],
		[0.08, 0.54],
		[0.18, 0.46],
		[0.28, 0.44],
		[0.34, 0.28],
		[0.48, 0.16],
		[0.68, 0.14],
		[0.84, 0.2],
		[0.92, 0.38],
		[0.86, 0.62],
		[0.74, 0.56],
		[0.62, 0.44],
		[0.46, 0.46],
		[0.36, 0.6],
		[0.26, 0.82],
		[0.12, 0.86]
	];

	const travelHome = { name: 'Zaragoza', nx: 0.24, ny: 0.56, lat: 41.649, lon: -0.889 };

	const travelDestinations = [
		{ name: 'Toulouse', country: 'FR', nx: 0.43, ny: 0.34, lat: 43.604, lon: 1.444 },
		{ name: 'Lugano', country: 'CH', nx: 0.69, ny: 0.26, lat: 46.004, lon: 8.951 },
		{ name: 'Como', country: 'IT', nx: 0.75, ny: 0.38, lat: 45.808, lon: 9.085 },
		{ name: 'Milán', country: 'IT', nx: 0.79, ny: 0.5, lat: 45.464, lon: 9.19 },
		{ name: 'Castellón', country: 'ES', nx: 0.31, ny: 0.74, lat: 39.986, lon: -0.051 }
	];


	/* Geomarketing: teselas hexagonales reales del núcleo de Zaragoza.
	   Cada tesela: x, y normalizados y clase 0-4 de población, renta y facturación potencial. */
	const geoAspect = 1.245;
	const geoHexR = 0.0365;
	const geoCells: [number, number, number, number, number][] = [[0.611,0.5,3,4,3],[0.674,0.5,3,1,3],[0.642,0.568,4,3,4],[0.516,0.432,4,2,4],[0.547,0.5,4,0,3],[0.579,0.432,2,0,2],[0.579,0.568,4,4,4],[0.706,0.568,4,0,4],[0.769,0.568,3,0,2],[0.737,0.5,3,3,3],[0.674,0.636,4,1,4],[0.737,0.636,4,0,3],[0.706,0.705,2,3,3],[0.611,0.636,4,4,4],[0.547,0.636,4,4,4],[0.642,0.705,4,0,4],[0.516,0.568,4,3,4],[0.484,0.5,4,1,4],[0.453,0.568,4,0,4],[0.421,0.5,4,0,4],[0.389,0.568,4,0,4],[0.484,0.636,3,3,3],[0.516,0.705,3,4,4],[0.579,0.705,4,3,4],[0.547,0.773,4,0,3],[0.516,0.841,0,0,0],[0.611,0.773,4,0,3],[0.642,0.841,3,1,3],[0.674,0.773,2,1,2],[0.579,0.841,2,0,1],[0.737,0.773,0,3,0],[0.358,0.5,4,1,4],[0.326,0.432,1,2,1],[0.389,0.432,1,3,1],[0.642,0.159,3,2,3],[0.674,0.091,1,0,1],[0.611,0.091,2,0,2],[0.642,0.295,4,1,3],[0.674,0.227,3,0,3],[0.611,0.227,2,2,2],[0.611,0.364,3,3,3],[0.674,0.364,3,1,2],[0.453,0.432,4,2,4],[0.484,0.364,1,3,1],[0.516,0.295,3,1,3],[0.579,0.295,4,3,4],[0.484,0.227,1,0,1],[0.547,0.227,3,2,3],[0.547,0.364,3,3,4],[0.642,0.432,4,1,3],[0.706,0.432,4,3,4],[0.769,0.432,3,2,3],[0.8,0.5,1,2,1],[0.737,0.364,2,0,2],[0.8,0.364,1,1,1],[0.832,0.295,2,0,1],[0.864,0.364,0,0,0],[0.326,0.568,3,2,3],[0.294,0.5,3,0,2],[0.199,0.432,2,3,2],[0.263,0.432,3,3,3],[0.231,0.5,2,3,2],[0.263,0.568,2,2,2],[0.168,0.636,1,2,1],[0.263,0.705,2,1,2],[0.231,0.636,2,0,2],[0.294,0.636,2,1,2],[0.326,0.705,1,4,1],[0.421,0.773,3,3,3],[0.358,0.636,3,4,4],[0.389,0.705,2,4,3],[0.389,0.841,2,3,2],[0.358,0.773,1,4,1],[0.484,0.091,1,2,0],[0.453,0.023,0,2,0],[0.547,0.091,0,2,0],[0.927,0.364,2,2,2],[0.959,0.295,2,3,2],[0.895,0.295,2,2,2],[0.99,0.364,3,2,2],[0.99,0.091,1,1,1],[0.959,0.159,1,1,1],[0.927,0.227,0,1,0],[0.959,0.023,0,1,0],[0.737,0.091,1,2,1],[0.706,0.023,0,2,0],[0.927,0.5,1,1,1],[0.99,0.5,0,2,0],[0.959,0.568,0,0,0],[0.99,0.636,0,0,0],[0.832,0.841,0,2,0],[0.358,0.909,2,3,3],[0.294,0.909,3,2,3],[0.263,0.841,3,3,4],[0.231,0.773,2,4,3],[0.326,0.977,0,1,0],[0.136,0.705,2,2,2],[0.294,0.773,2,4,2],[0.326,0.841,2,1,2],[0.199,0.841,1,4,1],[0.199,0.705,2,3,2],[0.168,0.773,1,4,2],[0.453,0.705,3,4,4],[0.421,0.636,4,4,4],[0.041,0.5,1,2,0],[0.832,0.977,0,2,0],[0.895,0.159,0,1,0],[0.706,0.159,0,3,0],[0.294,0.364,1,4,2],[0.674,0.909,3,3,4],[0.136,0.841,2,2,2],[0.041,0.773,1,1,0],[0.073,0.841,1,1,1],[0.105,0.909,1,1,1],[0.01,0.841,1,1,1],[0.421,0.909,1,4,1],[0.484,0.773,1,4,1],[0.706,0.977,0,3,0],[0.168,0.364,0,4,1],[0.01,0.159,0,4,0],[0.073,0.295,0,4,1],[0.136,0.295,0,4,0],[0.041,0.227,0,4,1],[0.105,0.227,0,4,0],[0.01,0.023,0,0,0],[0.168,0.091,0,0,0],[0.01,0.295,0,4,0]];
	const geoAgencies: [number, number][] = [[0.601,0.535],[0.566,0.544],[0.575,0.599],[0.509,0.656],[0.418,0.455],[0.396,0.641],[0.246,0.434],[0.572,0.993],[0.73,0.574],[0.636,0.681],[0.645,0.623],[0.647,0.592],[0.594,0.59],[0.614,0.527],[0.498,0.676],[0.57,0.556],[0.585,0.507],[0.626,0.531],[0.601,0.582],[0.666,0.634],[0.557,0.6],[0.514,0.441],[0.577,0.552],[0.551,0.299],[0.537,0.315],[0.539,0.315],[0.537,0.312],[0.55,0.624],[0.456,0.676],[0.703,0.423],[0.394,0.608],[0.758,0.416],[0.466,0.519],[0.644,0.449],[0.356,0.583],[0.671,0.559],[0.596,0.607],[0.666,0.614],[0.641,0.544],[0.672,0.421],[0.361,0.613],[0.497,0.555],[0.633,0.512],[0.6,0.559],[0.265,0.377],[0.415,0.521],[0.668,0.233],[0.58,0.522],[0.601,0.712],[0.68,0.423],[0.521,0.581],[0.612,0.554],[0.512,0.613],[0.416,0.658],[0.61,0.519],[0.42,0.496],[0.654,0.548],[0.531,0.69],[0.919,0.359],[0.614,0.592],[0.264,0.783],[0.609,0.586],[0.746,0.602],[0.306,0.915],[0.527,0.461],[0.635,0.547],[0.656,0.53],[0.366,0.544],[0.358,0.859],[0.63,0.544],[0.609,0.48],[0.609,0.602],[0.521,0.608],[0.427,0.721],[0.641,0.806],[0.442,0.575],[0.166,0.743],[0.59,0.544],[0.587,0.681],[0.597,0.799],[0.503,0.683],[0.547,0.365],[0.525,0.604],[0.546,0.585],[0.565,0.597],[0.527,0.606],[0.46,0.5],[0.57,0.62],[0.506,0.557],[0.516,0.577],[0.574,0.654],[0.549,0.563],[0.385,0.532],[0.386,0.569],[0.397,0.623],[0.521,0.636],[0.627,0.532],[0.342,0.856],[0.686,0.649],[0.587,0.651],[0.605,0.549],[0.589,0.641],[0.573,0.751],[0.627,0.693]];
	const geoSites = [
		{ name: "Oliver - Valdefierro", nx: 0.294, ny: 0.636, lat: 41.642, lon: -0.927 },
		{ name: "Actur - Rey Fernando", nx: 0.611, ny: 0.364, lat: 41.666, lon: -0.88 },
		{ name: "Miralbueno", nx: 0.263, ny: 0.432, lat: 41.66, lon: -0.932 }
	];
	const geoLayers = [
		{ label: m.stage_geo_pop({}, opts), cls: 2, focus: { name: "Delicias", nx: 0.444, ny: 0.537, lat: 41.651, lon: -0.905 } },
		{ label: m.stage_geo_income({}, opts), cls: 3, focus: { name: "Centro", nx: 0.614, ny: 0.596, lat: 41.646, lon: -0.88 } },
		{ label: m.stage_geo_comp({}, opts), cls: -1, focus: { name: "Centro", nx: 0.614, ny: 0.596, lat: 41.646, lon: -0.88 } },
		{ label: m.stage_geo_open({}, opts), cls: 4, focus: geoSites[0] }
	];

	const searchProviders = [
		m.stage_provider_flights({}, opts),
		m.stage_provider_lodging({}, opts),
		m.stage_provider_trains({}, opts),
		m.stage_provider_cars({}, opts),
		m.stage_provider_transfers({}, opts),
		m.stage_provider_cruises({}, opts)
	];
	const queryPrefix = m.stage_query_prefix({}, opts);

	onMount(() => {
		const canvas = canvasEl;
		const container = stageEl;
		if (!canvas || !container) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let width = 600;
		let height = 220;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);

		let hoverActive = false;
		let hoverX = 0.5;
		let hoverY = 0.5;
		let smoothHover = 0;

		let isVisible = true;
		let rafId = 0;
		let startTime = performance.now();
		let lastHudUpdate = 0;

		function resize() {
			if (!container || !canvas || !ctx) return;
			const rect = container.getBoundingClientRect();
			width = Math.max(280, Math.round(rect.width));
			height = Math.max(160, Math.round(rect.height));
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		}

		function drawGraticule(alphaBoost: number) {
			if (!ctx) return;
			const cols = 6;
			const rows = 4;
			ctx.strokeStyle = `rgba(241, 245, 249, ${0.045 + alphaBoost * 0.035})`;
			ctx.lineWidth = 1;
			ctx.beginPath();
			for (let i = 1; i < cols; i++) {
				const x = Math.round((width / cols) * i) + 0.5;
				ctx.moveTo(x, 0);
				ctx.lineTo(x, height);
			}
			for (let j = 1; j < rows; j++) {
				const y = Math.round((height / rows) * j) + 0.5;
				ctx.moveTo(0, y);
				ctx.lineTo(width, y);
			}
			ctx.stroke();

			ctx.strokeStyle = `rgba(214, 173, 85, ${0.14 + alphaBoost * 0.1})`;
			for (let i = 1; i < cols; i++) {
				for (let j = 1; j < rows; j++) {
					const x = Math.round((width / cols) * i) + 0.5;
					const y = Math.round((height / rows) * j) + 0.5;
					ctx.beginPath();
					ctx.moveTo(x - 3, y);
					ctx.lineTo(x + 3, y);
					ctx.moveTo(x, y - 3);
					ctx.lineTo(x, y + 3);
					ctx.stroke();
				}
			}
		}

		function drawContours(elapsed: number) {
			if (!ctx) return;
			const t = reducedMotion ? 1.5 : elapsed * 0.001;
			const layerCycle = (t * 0.24) % fedivalcaLayers.length;
			const layerIdx = Math.floor(layerCycle);
			const layerProgress = easeOutExpo(Math.min(1, (layerCycle - layerIdx) * 2.4));
			const currentLayer = fedivalcaLayers[layerIdx];
			const focusNode = fedivalcaNodes[currentLayer.focusIdx];

			if (elapsed - lastHudUpdate > 160 || !activeCoords) {
				activeCoords = formatCoords(focusNode.lat, focusNode.lon);
				activeFeature = `${currentLayer.label} · ${focusNode.name}`;
				lastHudUpdate = elapsed;
			}

			// Draw the 3 GAL FEDIVALCA comarcas polygons
			fedivalcaComarcas.forEach((comarca, cIdx) => {
				ctx.beginPath();
				comarca.pts.forEach(([nx, ny], i) => {
					const x = nx * width;
					const y = ny * height;
					if (i === 0) ctx.moveTo(x, y);
					else ctx.lineTo(x, y);
				});
				ctx.closePath();

				const densityTint = layerIdx === 1 ? 0.07 + cIdx * 0.035 : 0.04;
				const naturaTint = layerIdx === 2 && cIdx !== 2 ? 0.08 : densityTint;
				ctx.fillStyle = `rgba(29, 160, 171, ${naturaTint + smoothHover * 0.03})`;
				ctx.fill();
				ctx.strokeStyle = `rgba(79, 209, 220, ${0.22 + smoothHover * 0.16})`;
				ctx.lineWidth = 1.1;
				ctx.stroke();
			});

			// Subtle municipal network links inside the territory
			ctx.strokeStyle = `rgba(241, 245, 249, ${0.06 + smoothHover * 0.04})`;
			ctx.lineWidth = 0.85;
			const links: [number, number][] = [
				[0, 1],
				[0, 3],
				[0, 4],
				[1, 2],
				[1, 6],
				[2, 6],
				[3, 4],
				[3, 5],
				[5, 6],
				[5, 7],
				[5, 8],
				[3, 8]
			];
			ctx.beginPath();
			for (const [a, b] of links) {
				ctx.moveTo(fedivalcaNodes[a].nx * width, fedivalcaNodes[a].ny * height);
				ctx.lineTo(fedivalcaNodes[b].nx * width, fedivalcaNodes[b].ny * height);
			}
			ctx.stroke();

			// Draw thematic municipal symbols according to the active GIS layer
			fedivalcaNodes.forEach((node, idx) => {
				const x = node.nx * width;
				const y = node.ny * height;
				const isFocus = idx === currentLayer.focusIdx;
				const hoverDist = Math.hypot(hoverX * width - x, hoverY * height - y);
				const near = smoothHover * Math.max(0, 1 - hoverDist / 95);

				let radius = 4;
				let fillColor = 'rgba(79, 209, 220, 0.3)';
				let strokeColor = 'rgba(79, 209, 220, 0.8)';

				if (layerIdx === 0) {
					// Proportional population spheres
					radius = 3 + (node.popR - 3) * layerProgress;
					fillColor = isFocus ? 'rgba(214, 173, 85, 0.26)' : 'rgba(29, 160, 171, 0.22)';
					strokeColor = isFocus ? '#ebc874' : 'rgba(79, 209, 220, 0.72)';
				} else if (layerIdx === 1) {
					// Density classes
					radius = 5 + node.dens * 11 * layerProgress;
					fillColor =
						node.dens > 0.65
							? 'rgba(214, 173, 85, 0.32)'
							: node.dens < 0.2
								? 'rgba(142, 165, 188, 0.22)'
								: 'rgba(29, 160, 171, 0.26)';
					strokeColor = node.dens > 0.65 ? '#ebc874' : '#4fd1dc';
				} else if (layerIdx === 2) {
					// Red Natura 2000 protected zones
					radius = node.natura ? 6 + 7 * layerProgress : 3;
					fillColor = node.natura ? 'rgba(79, 209, 220, 0.28)' : 'rgba(142, 165, 188, 0.12)';
					strokeColor = node.natura ? '#4fd1dc' : 'rgba(142, 165, 188, 0.4)';
				} else {
					// Business clusters (2.576 companies)
					radius = 4 + node.biz * 13 * layerProgress;
					fillColor = isFocus ? 'rgba(235, 200, 116, 0.28)' : 'rgba(79, 209, 220, 0.2)';
					strokeColor = isFocus ? '#ebc874' : 'rgba(79, 209, 220, 0.68)';
				}

				ctx.fillStyle = fillColor;
				ctx.strokeStyle = near > 0.25 ? '#ebc874' : strokeColor;
				ctx.lineWidth = isFocus || near > 0.25 ? 1.6 : 1.1;
				ctx.beginPath();
				ctx.arc(x, y, radius + near * 2.5, 0, Math.PI * 2);
				ctx.fill();
				ctx.stroke();

				ctx.fillStyle = isFocus ? '#ebc874' : '#4fd1dc';
				ctx.beginPath();
				ctx.arc(x, y, 2.2, 0, Math.PI * 2);
				ctx.fill();

				if (isFocus && !reducedMotion) {
					const pulse = (t * 0.7) % 1;
					ctx.strokeStyle = `rgba(235, 200, 116, ${(1 - pulse) * 0.65})`;
					ctx.lineWidth = 1.1;
					ctx.beginPath();
					ctx.arc(x, y, radius + easeOutExpo(pulse) * 14, 0, Math.PI * 2);
					ctx.stroke();
				}

				if (node.popR >= 10 || isFocus || near > 0.25) {
					ctx.font = '500 10px "JetBrains Mono", monospace';
					ctx.fillStyle =
						isFocus || near > 0.25 ? 'rgba(241, 245, 249, 0.94)' : 'rgba(142, 165, 188, 0.72)';
					ctx.fillText(node.name, x + radius + 5, y + 3);
				}
			});
		}

		function drawRoute(elapsed: number) {
			if (!ctx) return;
			const t = reducedMotion ? 3.2 : elapsed * 0.001;

			// Meandering river band along the northern edge
			ctx.strokeStyle = `rgba(29, 160, 171, ${0.15 + smoothHover * 0.08})`;
			ctx.lineWidth = 14;
			ctx.lineCap = 'round';
			ctx.beginPath();
			ctx.moveTo(-12, height * 0.19);
			ctx.bezierCurveTo(
				width * 0.28,
				height * 0.08,
				width * 0.62,
				height * 0.28,
				width + 12,
				height * 0.14
			);
			ctx.stroke();

			// Dark urban city blocks with subtle hover illumination
			for (const [bx, by, bw, bh] of urbanBlocks) {
				const rx = bx * width;
				const ry = by * height;
				const rw = bw * width;
				const rh = bh * height;
				const dist = Math.hypot(hoverX * width - (rx + rw / 2), hoverY * height - (ry + rh / 2));
				const near = smoothHover * Math.max(0, 1 - dist / 140);
				ctx.fillStyle = `rgba(20, 38, 57, ${0.38 + near * 0.32})`;
				ctx.strokeStyle = `rgba(241, 245, 249, ${0.05 + near * 0.09})`;
				ctx.lineWidth = 1;
				ctx.beginPath();
				ctx.roundRect(rx, ry, rw, rh, 3);
				ctx.fill();
				ctx.stroke();
			}

			// Closed curved walking loop using smooth quadratic midpoint splines
			const pts = miRutaStops.map((s) => [s.nx * width, s.ny * height] as [number, number]);
			const n = pts.length;

			function loopPoint(segIdx: number, u: number): [number, number] {
				const p0 = pts[(segIdx - 1 + n) % n];
				const p1 = pts[segIdx % n];
				const p2 = pts[(segIdx + 1) % n];
				const m0: [number, number] = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
				const m1: [number, number] = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2];
				return quadBezierPoint(m0, p1, m1, u);
			}

			// Draw full dashed loop
			ctx.strokeStyle = 'rgba(79, 209, 220, 0.24)';
			ctx.lineWidth = 1.6;
			ctx.setLineDash([4, 4]);
			ctx.beginPath();
			for (let s = 0; s < n; s++) {
				for (let k = 0; k <= 12; k++) {
					const [x, y] = loopPoint(s, k / 12);
					if (s === 0 && k === 0) ctx.moveTo(x, y);
					else ctx.lineTo(x, y);
				}
			}
			ctx.closePath();
			ctx.stroke();
			ctx.setLineDash([]);

			// Walker smoothly looping around checkpoints with natural pause at each stop
			const cycle = (t * 0.34) % n;
			const activeSeg = Math.floor(cycle);
			const rawLocal = cycle - activeSeg;
			const easedU = easeInOutCubic(Math.min(1, rawLocal / 0.8));

			const [curX, curY] = loopPoint(activeSeg, easedU);
			const [aheadX, aheadY] = loopPoint(activeSeg, Math.min(1, easedU + 0.05));
			const heading = Math.atan2(aheadY - curY, aheadX - curX);

			// Trailing illuminated tail behind the walker
			ctx.strokeStyle = '#4fd1dc';
			ctx.lineWidth = 2.4;
			ctx.beginPath();
			const trailSteps = 22;
			for (let k = 0; k <= trailSteps; k++) {
				const back = (activeSeg + easedU - (k / trailSteps) * 1.15 + n * 2) % n;
				const sIdx = Math.floor(back);
				const u = back - sIdx;
				const [tx, ty] = loopPoint(sIdx, u);
				if (k === 0) ctx.moveTo(tx, ty);
				else ctx.lineTo(tx, ty);
			}
			ctx.stroke();

			const activeStop = miRutaStops[activeSeg % n];
			if (elapsed - lastHudUpdate > 120 || !activeCoords) {
				const nextStop = miRutaStops[(activeSeg + 1) % n];
				activeCoords = formatCoords(
					activeStop.lat + (nextStop.lat - activeStop.lat) * easedU,
					activeStop.lon + (nextStop.lon - activeStop.lon) * easedU
				);
				activeFeature = `${levelPrefix} ${activeSeg + 1}/${n} · ${activeStop.name}`;
				lastHudUpdate = elapsed;
			}

			// Geofence checkpoints
			miRutaStops.forEach((stop, idx) => {
				const [x, y] = pts[idx];
				const isCurrent = idx === activeSeg;
				const hoverDist = Math.hypot(hoverX * width - x, hoverY * height - y);
				const near = smoothHover * Math.max(0, 1 - hoverDist / 90);

				// Geofence circle
				ctx.strokeStyle =
					isCurrent || near > 0.25
						? 'rgba(235, 200, 116, 0.55)'
						: 'rgba(79, 209, 220, 0.2)';
				ctx.lineWidth = 1;
				ctx.beginPath();
				ctx.arc(x, y, 11 + near * 3, 0, Math.PI * 2);
				ctx.stroke();

				if (isCurrent && !reducedMotion) {
					const ringT = (t * 0.85) % 1;
					ctx.strokeStyle = `rgba(235, 200, 116, ${(1 - ringT) * 0.7})`;
					ctx.beginPath();
					ctx.arc(x, y, 11 + easeOutExpo(ringT) * 14, 0, Math.PI * 2);
					ctx.stroke();
				}

				ctx.fillStyle = isCurrent ? '#ebc874' : '#0b1622';
				ctx.strokeStyle = isCurrent ? '#ebc874' : '#4fd1dc';
				ctx.lineWidth = 1.5;
				ctx.beginPath();
				ctx.arc(x, y, 4.2, 0, Math.PI * 2);
				ctx.fill();
				ctx.stroke();

				ctx.font = '500 10px "JetBrains Mono", monospace';
				ctx.fillStyle =
					isCurrent || near > 0.25 ? 'rgba(241, 245, 249, 0.94)' : 'rgba(142, 165, 188, 0.65)';
				ctx.fillText(`0${idx + 1} ${stop.name}`, x + 15, y + 3);
			});

			// GPS directional heading cone + live walker dot
			ctx.save();
			ctx.translate(curX, curY);
			ctx.rotate(heading);
			const coneGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 28);
			coneGrad.addColorStop(0, 'rgba(79, 209, 220, 0.45)');
			coneGrad.addColorStop(1, 'rgba(79, 209, 220, 0)');
			ctx.fillStyle = coneGrad;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.arc(0, 0, 28, -0.45, 0.45);
			ctx.closePath();
			ctx.fill();
			ctx.restore();

			ctx.fillStyle = '#f1f5f9';
			ctx.beginPath();
			ctx.arc(curX, curY, 3.8, 0, Math.PI * 2);
			ctx.fill();
		}

		function drawPins(elapsed: number) {
			if (!ctx) return;
			const t = reducedMotion ? 2.5 : elapsed * 0.001;

			// Stylized Western-Europe / Mediterranean coastline silhouette
			ctx.beginPath();
			europeCoastline.forEach(([nx, ny], i) => {
				const x = nx * width;
				const y = ny * height;
				if (i === 0) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			});
			ctx.closePath();
			ctx.fillStyle = `rgba(20, 38, 57, ${0.42 + smoothHover * 0.14})`;
			ctx.fill();
			ctx.strokeStyle = `rgba(79, 209, 220, ${0.18 + smoothHover * 0.12})`;
			ctx.lineWidth = 1;
			ctx.stroke();

			const homePt: [number, number] = [travelHome.nx * width, travelHome.ny * height];
			const count = travelDestinations.length;
			const cycle = (t * 0.28) % count;
			const activeIdx = Math.floor(cycle);
			const legT = easeOutExpo(Math.min(1, (cycle - activeIdx) * 1.45));
			const activeDest = travelDestinations[activeIdx];

			if (elapsed - lastHudUpdate > 140 || !activeCoords) {
				activeCoords = formatCoords(activeDest.lat, activeDest.lon);
				activeFeature = `${activeDest.name}, ${activeDest.country}`;
				lastHudUpdate = elapsed;
			}

			// Radial great-circle arcs from Zaragoza to each destination
			travelDestinations.forEach((dest, idx) => {
				const endPt: [number, number] = [dest.nx * width, dest.ny * height];
				const ctrlPt: [number, number] = [
					(homePt[0] + endPt[0]) / 2,
					Math.min(homePt[1], endPt[1]) - 34 - (idx % 2) * 14
				];

				const hoverDist = Math.hypot(hoverX * width - endPt[0], hoverY * height - endPt[1]);
				const near = smoothHover * Math.max(0, 1 - hoverDist / 100);
				const isActive = idx === activeIdx;

				// Quiet base arc
				ctx.strokeStyle =
					isActive || near > 0.25
						? 'rgba(79, 209, 220, 0.34)'
						: 'rgba(79, 209, 220, 0.14)';
				ctx.lineWidth = 1;
				ctx.beginPath();
				ctx.moveTo(homePt[0], homePt[1]);
				ctx.quadraticCurveTo(ctrlPt[0], ctrlPt[1], endPt[0], endPt[1]);
				ctx.stroke();

				// Progressive animated gold arc on the active destination
				if (isActive) {
					ctx.strokeStyle = 'rgba(235, 200, 116, 0.85)';
					ctx.lineWidth = 1.8;
					ctx.beginPath();
					const steps = 28;
					for (let k = 0; k <= steps; k++) {
						const u = (k / steps) * legT;
						const [ax, ay] = quadBezierPoint(homePt, ctrlPt, endPt, u);
						if (k === 0) ctx.moveTo(ax, ay);
						else ctx.lineTo(ax, ay);
					}
					ctx.stroke();

					const [px, py] = quadBezierPoint(homePt, ctrlPt, endPt, legT);
					ctx.fillStyle = '#f1f5f9';
					ctx.beginPath();
					ctx.arc(px, py, 3, 0, Math.PI * 2);
					ctx.fill();
				}

				// Destination pin
				ctx.fillStyle = isActive || near > 0.25 ? '#ebc874' : '#4fd1dc';
				ctx.beginPath();
				ctx.arc(endPt[0], endPt[1], isActive ? 4 : 2.8 + near * 1.4, 0, Math.PI * 2);
				ctx.fill();

				if (!isActive) {
					ctx.font = '500 10px "JetBrains Mono", monospace';
					ctx.fillStyle =
						near > 0.25 ? 'rgba(241, 245, 249, 0.92)' : 'rgba(142, 165, 188, 0.62)';
					ctx.fillText(dest.name, endPt[0] + 7, endPt[1] + 3);
				}
			});

			// Home hub node (Zaragoza)
			ctx.fillStyle = '#d6ad55';
			ctx.beginPath();
			ctx.arc(homePt[0], homePt[1], 4.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.strokeStyle = 'rgba(214, 173, 85, 0.45)';
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.arc(homePt[0], homePt[1], 9, 0, Math.PI * 2);
			ctx.stroke();
			ctx.font = '500 10px "JetBrains Mono", monospace';
			ctx.fillStyle = 'rgba(235, 200, 116, 0.9)';
			ctx.fillText(travelHome.name, homePt[0] - 58, homePt[1] + 4);

			// Minimalist floating destination album card next to active pin
			const destX = activeDest.nx * width;
			const destY = activeDest.ny * height;
			const cardW = 112;
			const cardH = 42;
			const cardX = destX + 12 + cardW > width - 10 ? destX - cardW - 12 : destX + 12;
			const cardY = Math.max(12, Math.min(height - cardH - 34, destY - cardH / 2));

			ctx.save();
			ctx.globalAlpha = 0.25 + legT * 0.75;
			ctx.fillStyle = 'rgba(11, 22, 34, 0.92)';
			ctx.strokeStyle = 'rgba(235, 200, 116, 0.55)';
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.roundRect(cardX, cardY, cardW, cardH, 4);
			ctx.fill();
			ctx.stroke();

			// Tiny album thumbnail placeholder frame inside card
			ctx.fillStyle = 'rgba(29, 160, 171, 0.22)';
			ctx.strokeStyle = 'rgba(79, 209, 220, 0.45)';
			ctx.beginPath();
			ctx.roundRect(cardX + 7, cardY + 7, 26, 28, 2);
			ctx.fill();
			ctx.stroke();

			ctx.font = '600 10.5px "Public Sans", sans-serif';
			ctx.fillStyle = '#f1f5f9';
			ctx.fillText(activeDest.name, cardX + 40, cardY + 19);

			ctx.font = '400 9px "JetBrains Mono", monospace';
			ctx.fillStyle = '#8ea5bc';
			ctx.fillText(`${activeDest.country} · ${activeDest.lat.toFixed(1)}°N`, cardX + 40, cardY + 32);
			ctx.restore();
		}

		function drawMatrix(elapsed: number) {
			if (!ctx) return;
			const t = reducedMotion ? 1.8 : elapsed * 0.001;
			const origin: [number, number] = [width * 0.14, height * 0.48];
			const targetX = width * 0.78;
			const activeProvider = Math.floor((t * 0.65) % searchProviders.length);

			if (elapsed - lastHudUpdate > 160 || !activeCoords) {
				activeCoords = formatCoords(project.lat, project.lon);
				activeFeature = `${queryPrefix} → ${searchProviders[activeProvider]}`;
				lastHudUpdate = elapsed;
			}

			searchProviders.forEach((label, idx) => {
				const ny = 0.16 + (idx / (searchProviders.length - 1)) * 0.64;
				const end: [number, number] = [targetX, height * ny];
				const cp1: [number, number] = [width * 0.42, origin[1]];
				const cp2: [number, number] = [width * 0.5, end[1]];

				const hoverDist = Math.abs(hoverY * height - end[1]);
				const near = smoothHover * Math.max(0, 1 - hoverDist / 34);
				const isFocus = idx === activeProvider;

				ctx.strokeStyle =
					isFocus || near > 0.3
						? 'rgba(79, 209, 220, 0.72)'
						: `rgba(79, 209, 220, ${0.18 + smoothHover * 0.08})`;
				ctx.lineWidth = isFocus || near > 0.3 ? 1.65 : 1;
				ctx.beginPath();
				ctx.moveTo(origin[0], origin[1]);
				ctx.bezierCurveTo(cp1[0], cp1[1], cp2[0], cp2[1], end[0], end[1]);
				ctx.stroke();

				// Eased packet traveling along curve
				const phase = (t * 0.55 + idx * 0.17) % 1;
				const pt = cubicBezierPoint(origin, cp1, cp2, end, easeInOutCubic(phase));
				ctx.fillStyle = isFocus ? '#ebc874' : 'rgba(79, 209, 220, 0.85)';
				ctx.beginPath();
				ctx.arc(pt[0], pt[1], isFocus ? 3.2 : 2.3, 0, Math.PI * 2);
				ctx.fill();

				// Endpoint node + label
				ctx.fillStyle = isFocus || near > 0.3 ? '#ebc874' : '#4fd1dc';
				ctx.beginPath();
				ctx.arc(end[0], end[1], isFocus ? 3.5 : 2.5, 0, Math.PI * 2);
				ctx.fill();

				ctx.font = '500 10px "JetBrains Mono", monospace';
				ctx.fillStyle =
					isFocus || near > 0.3 ? 'rgba(241, 245, 249, 0.94)' : 'rgba(142, 165, 188, 0.65)';
				ctx.fillText(label, end[0] + 10, end[1] + 3);
			});

			// Origin query node
			ctx.fillStyle = '#d6ad55';
			ctx.beginPath();
			ctx.arc(origin[0], origin[1], 5.5, 0, Math.PI * 2);
			ctx.fill();
			ctx.strokeStyle = 'rgba(235, 200, 116, 0.45)';
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			ctx.arc(origin[0], origin[1], 11 + Math.sin(t * 2.2) * 2, 0, Math.PI * 2);
			ctx.stroke();
		}

		function drawHex(elapsed: number) {
			if (!ctx) return;
			const t = reducedMotion ? 11 : elapsed * 0.001;
			const layerCycle = (t * 0.24) % geoLayers.length;
			const layerIdx = Math.floor(layerCycle);
			const layerProgress = easeOutExpo(Math.min(1, (layerCycle - layerIdx) * 2.4));
			const layer = geoLayers[layerIdx];

			// El mapa ocupa el alto libre por encima del pie con los datos
			const free = height - 34;
			let mh = free * 0.94;
			let mw = mh * geoAspect;
			if (mw > width * 0.9) {
				mw = width * 0.9;
				mh = mw / geoAspect;
			}
			const ox = (width - mw) / 2;
			const oy = (free - mh) / 2;
			const R = geoHexR * mw;
			const px = (nx: number) => ox + nx * mw;
			const py = (ny: number) => oy + ny * mh;

			if (elapsed - lastHudUpdate > 160 || !activeCoords) {
				activeCoords = formatCoords(layer.focus.lat, layer.focus.lon);
				activeFeature = `${layer.label} · ${layer.focus.name}`;
				lastHudUpdate = elapsed;
			}

			// Teselas hexagonales: contorno fino y relleno suave según la capa activa
			geoCells.forEach((cell) => {
				const [nx, ny] = cell;
				const k = layer.cls >= 0 ? cell[layer.cls] : 0;
				const cx = px(nx);
				const cy = py(ny);
				const hoverDist = Math.hypot(hoverX * width - cx, hoverY * height - cy);
				const near = smoothHover * Math.max(0, 1 - hoverDist / 70);
				ctx.beginPath();
				for (let i = 0; i < 6; i++) {
					const ang = (Math.PI / 180) * (60 * i - 30);
					const vx = cx + R * 0.96 * Math.cos(ang);
					const vy = cy + R * 0.96 * Math.sin(ang);
					if (i === 0) ctx.moveTo(vx, vy);
					else ctx.lineTo(vx, vy);
				}
				ctx.closePath();
				const top = layer.cls >= 0 && k === 4;
				ctx.fillStyle = top
					? `rgba(214, 173, 85, ${(0.1 + 0.16 * layerProgress).toFixed(3)})`
					: `rgba(29, 160, 171, ${(0.03 + (layer.cls >= 0 ? k * 0.045 * layerProgress : 0) + near * 0.08).toFixed(3)})`;
				ctx.fill();
				ctx.strokeStyle = top
					? `rgba(235, 200, 116, ${(0.3 + near * 0.4).toFixed(3)})`
					: `rgba(79, 209, 220, ${(0.16 + near * 0.4 + smoothHover * 0.06).toFixed(3)})`;
				ctx.lineWidth = 0.8;
				ctx.stroke();
			});

			// Competencia: agencias existentes
			if (layerIdx === 2) {
				geoAgencies.forEach(([nx, ny], i) => {
					const a = Math.min(1, layerProgress * 1.4 - (i % 10) * 0.04);
					if (a <= 0) return;
					ctx.fillStyle = `rgba(79, 209, 220, ${(0.85 * a).toFixed(3)})`;
					ctx.beginPath();
					ctx.arc(px(nx), py(ny), 1.9, 0, Math.PI * 2);
					ctx.fill();
				});
			}

			// Punto de la capa activa (o las ubicaciones propuestas en «Dónde abrir»)
			const marks = layerIdx === 3 ? geoSites : [layer.focus];
			marks.forEach((mk, idx) => {
				const x = px(mk.nx);
				const y = py(mk.ny);
				const isFocus = idx === 0;
				const radius = (isFocus ? 9 : 6) * (0.4 + 0.6 * layerProgress);
				ctx.fillStyle = isFocus ? 'rgba(214, 173, 85, 0.26)' : 'rgba(29, 160, 171, 0.24)';
				ctx.strokeStyle = isFocus ? '#ebc874' : 'rgba(79, 209, 220, 0.8)';
				ctx.lineWidth = isFocus ? 1.6 : 1.1;
				ctx.beginPath();
				ctx.arc(x, y, radius, 0, Math.PI * 2);
				ctx.fill();
				ctx.stroke();
				ctx.fillStyle = isFocus ? '#ebc874' : '#4fd1dc';
				ctx.beginPath();
				ctx.arc(x, y, 2.2, 0, Math.PI * 2);
				ctx.fill();

				if (isFocus && !reducedMotion) {
					const pulse = (t * 0.7) % 1;
					ctx.strokeStyle = `rgba(235, 200, 116, ${(0.45 * (1 - pulse)).toFixed(3)})`;
					ctx.lineWidth = 1;
					ctx.beginPath();
					ctx.arc(x, y, radius + 4 + pulse * 14, 0, Math.PI * 2);
					ctx.stroke();
				}

				// Nombre solo en el punto principal; las alternativas llevan su número
				ctx.font = '500 11px "JetBrains Mono", monospace';
				if (isFocus) {
					ctx.fillStyle = 'rgba(241, 245, 249, 0.94)';
					const label = layerIdx === 3 ? `1 ${mk.name}` : mk.name;
					const lw = ctx.measureText(label).width;
					const lx = x + radius + 6 + lw > width - 6 ? x - radius - 6 - lw : x + radius + 6;
					ctx.fillText(label, lx, y + 4);
				} else {
					ctx.fillStyle = 'rgba(142, 165, 188, 0.9)';
					ctx.fillText(String(idx + 1), x + radius + 4, y + 4);
				}
			});
		}

		function render(now: number) {
			if (!ctx) return;
			const elapsed = Math.max(0, now - startTime);
			smoothHover += ((hoverActive ? 1 : 0) - smoothHover) * 0.08;

			ctx.clearRect(0, 0, width, height);
			drawGraticule(smoothHover);

			if (project.mapVariant === 'contours') drawContours(elapsed);
			else if (project.mapVariant === 'route') drawRoute(elapsed);
			else if (project.mapVariant === 'pins') drawPins(elapsed);
			else if (project.mapVariant === 'hex') drawHex(elapsed);
			else drawMatrix(elapsed);

			if (!reducedMotion && isVisible && !document.hidden) {
				rafId = requestAnimationFrame(render);
			}
		}

		function startLoop() {
			cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(render);
		}

		const ro = new ResizeObserver(() => {
			resize();
			if (reducedMotion) render(performance.now());
		});
		ro.observe(container);

		const io = new IntersectionObserver(
			(entries) => {
				isVisible = entries[0]?.isIntersecting ?? true;
				if (isVisible && !reducedMotion) startLoop();
			},
			{ threshold: 0.05 }
		);
		io.observe(container);

		const onVis = () => {
			if (!document.hidden && isVisible && !reducedMotion) startLoop();
		};
		document.addEventListener('visibilitychange', onVis);

		const onMove = (e: PointerEvent) => {
			const rect = container.getBoundingClientRect();
			hoverX = (e.clientX - rect.left) / rect.width;
			hoverY = (e.clientY - rect.top) / rect.height;
			hoverActive = true;
		};
		const onLeave = () => {
			hoverActive = false;
		};

		container.addEventListener('pointermove', onMove);
		container.addEventListener('pointerleave', onLeave);

		resize();
		startLoop();

		return () => {
			cancelAnimationFrame(rafId);
			ro.disconnect();
			io.disconnect();
			document.removeEventListener('visibilitychange', onVis);
			container.removeEventListener('pointermove', onMove);
			container.removeEventListener('pointerleave', onLeave);
		};
	});
</script>

<div class="spatial-stage" bind:this={stageEl} aria-hidden="true">
	<canvas bind:this={canvasEl} class="stage-canvas"></canvas>

	<div class="stage-caption">
		<span class="stage-scope">
			{activeFeature || project.scope}
		</span>
		<span class="mono-data stage-coords">
			{activeCoords || formatCoords(project.lat, project.lon)}
		</span>
	</div>
</div>

<style>
	.spatial-stage {
		position: relative;
		height: 224px;
		background-color: #08121c;
		border-bottom: 1px solid var(--line-subtle);
		overflow: hidden;
	}

	.stage-canvas {
		display: block;
		width: 100%;
		height: 100%;
	}

	.stage-caption {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 12px 16px;
		background: linear-gradient(to top, rgba(8, 18, 28, 0.94) 24%, rgba(8, 18, 28, 0));
		font-size: 0.78rem;
		color: var(--ink-body);
		pointer-events: none;
	}

	.stage-scope {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.stage-coords {
		color: var(--accent-gold-bright);
		font-size: 0.75rem;
		white-space: nowrap;
	}

	@media (max-width: 640px) {
		.spatial-stage {
			height: 192px;
		}
	}
</style>

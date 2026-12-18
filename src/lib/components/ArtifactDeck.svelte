<script lang="ts">
	import { base } from '$app/paths';
	import Icons from './Icons.svelte';
	import CartographicStage from './CartographicStage.svelte';
	import * as m from '$lib/paraglide/messages';
	import { profileBase, getProfileContent } from '$lib/data/profile';
	import { getProjects, type ProjectItem } from '$lib/data/projects';
	import { getTechUrl } from '$lib/data/techLinks';
	import { i18n } from '$lib/i18n.svelte';

	let opts = $derived({ locale: i18n.locale });
	let localizedProfile = $derived(getProfileContent(i18n.locale));
	let featuredProjects = $derived(getProjects(i18n.locale).filter((p) => p.featured));
	let photoFailed = $state(false);
	let photoSrc = $derived(profileBase.photo ? `${base}${profileBase.photo}` : '');

	let activeId = $state('fedivalca-visor');
	let activeProject: ProjectItem = $derived(
		featuredProjects.find((p) => p.id === activeId) ?? featuredProjects[0]
	);

	function selectProject(id: string) {
		activeId = id;
	}

	function handleTabKeydown(event: KeyboardEvent, index: number) {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
		event.preventDefault();
		const delta = event.key === 'ArrowRight' ? 1 : -1;
		const nextIndex = (index + delta + featuredProjects.length) % featuredProjects.length;
		const nextProj = featuredProjects[nextIndex];
		activeId = nextProj.id;
		const nextEl = document.getElementById(`tab-${nextProj.id}`);
		nextEl?.focus();
	}
</script>

<section id="home" class="deck-section">
	<div class="container deck-grid">
		<div class="identity-col">
			<div class="identity-head">
				<div class="identity-titles">
					<h1>{profileBase.name}</h1>
					<p class="role-line">{profileBase.role}</p>
				</div>
				<div class="portrait-frame">
					{#if photoSrc && !photoFailed}
						<img
							src={photoSrc}
							alt={profileBase.name}
							width="96"
							height="96"
							loading="eager"
							decoding="async"
							onerror={() => (photoFailed = true)}
						/>
					{:else}
						<div class="portrait-fallback" aria-hidden="true">
							<Icons name="logo" size={44} />
						</div>
					{/if}
				</div>
			</div>
			<p class="summary">{localizedProfile.headlineSummary}</p>

			<ul class="pillars" aria-label={m.hero_pillars_aria({}, opts)}>
				{#each localizedProfile.pillars as pillar (pillar.title)}
					<li>
						<strong>{pillar.title}</strong>
						<span>{pillar.detail}</span>
					</li>
				{/each}
			</ul>

			<div class="actions">
				<a href="#projects" class="btn-primary">
					<span>{m.hero_view_projects({}, opts)}</span>
					<Icons name="arrow-down" size={16} />
				</a>
				<div class="action-links">
					<a
						href={profileBase.github}
						target="_blank"
						rel="noopener noreferrer"
						class="action-link"
					>
						<Icons name="github" size={16} />
						<span>GitHub</span>
					</a>
					<a
						href={profileBase.linkedin}
						target="_blank"
						rel="noopener noreferrer"
						class="action-link"
					>
						<Icons name="linkedin" size={16} />
						<span>LinkedIn</span>
					</a>
				</div>
			</div>

			<p class="datum-line mono-data">
				<span class="datum-coords">{profileBase.coordinates}</span>
				<span class="datum-sep" aria-hidden="true">·</span>
				<span>{localizedProfile.location}</span>
			</p>
		</div>

		<div class="inspector-col" aria-label={m.hero_inspector_aria({}, opts)}>
			<div class="inspector-frame">
				<div
					class="inspector-tabs"
					role="tablist"
					aria-label={m.hero_tabs_aria({}, opts)}
					style="--tabs: {featuredProjects.length}"
				>
					{#each featuredProjects as proj, idx (proj.id)}
						<button
							type="button"
							role="tab"
							aria-selected={activeProject.id === proj.id}
							aria-controls="inspector-panel"
							id="tab-{proj.id}"
							tabindex={activeProject.id === proj.id ? 0 : -1}
							class="tab-btn"
							class:active={activeProject.id === proj.id}
							onclick={() => selectProject(proj.id)}
							onkeydown={(e) => handleTabKeydown(e, idx)}
						>
							<span class="tab-title">{proj.shortTitle}</span>
							<span class="tab-year mono-data">{proj.year}</span>
						</button>
					{/each}
				</div>

				<div
					id="inspector-panel"
					role="tabpanel"
					aria-labelledby="tab-{activeProject.id}"
					class="inspector-body"
				>
					{#key `${activeProject.id}-${i18n.locale}`}
						<CartographicStage project={activeProject} />
					{/key}

					<div class="spec-content">
						<div class="spec-head">
							<h2>{activeProject.title}</h2>
							<a
								href={activeProject.url}
								target="_blank"
								rel="noopener noreferrer"
								class="launch-link"
							>
								<span>{m.hero_open_project({}, opts)}</span>
								<Icons name="arrow-up-right" size={16} />
							</a>
						</div>

						<p class="spec-summary">{activeProject.summary}</p>

						<ul class="deliverables">
							{#each activeProject.deliverables as item (item)}
								<li>{item}</li>
							{/each}
						</ul>

						<ul class="spec-stack mono-data" aria-label={m.hero_tech_aria({}, opts)}>
							{#each activeProject.stack as tech, i (tech)}
								{@const href = getTechUrl(tech)}
								<li>
									{#if href}
										<a {href} target="_blank" rel="noopener noreferrer" class="tech-link">{tech}</a>
									{:else}
										<span>{tech}</span>
									{/if}
									{#if i < activeProject.stack.length - 1}
										<span class="tech-sep" aria-hidden="true">·</span>
									{/if}
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.deck-section {
		padding-block: clamp(40px, 5vw, 64px) clamp(56px, 6.5vw, 88px);
	}

	.deck-grid {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: clamp(32px, 4.5vw, 56px);
		align-items: center;
	}

	.identity-col {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.identity-head {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 20px;
		align-items: center;
	}

	.portrait-frame {
		position: relative;
		width: 96px;
		aspect-ratio: 1 / 1;
		padding: 4px;
		border-radius: 50%;
		background-color: var(--bg-ground);
		border: 1px solid rgba(214, 173, 85, 0.45);
		flex: none;
		transition: border-color 0.25s var(--ease-out-expo);
	}

	.portrait-frame:hover {
		border-color: rgba(235, 200, 116, 0.8);
	}

	.portrait-frame::after {
		content: '';
		position: absolute;
		inset: 4px;
		border-radius: 50%;
		box-shadow: inset 0 0 14px rgba(11, 22, 34, 0.32);
		pointer-events: none;
	}

	.portrait-frame img {
		display: block;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		object-fit: cover;
		object-position: center 22%;
		filter: brightness(0.93) contrast(1.04) saturate(0.94);
		transition: filter 0.3s var(--ease-out-expo);
	}

	.portrait-frame:hover img {
		filter: brightness(1) contrast(1.02) saturate(1);
	}

	.portrait-fallback {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		display: grid;
		place-items: center;
		color: var(--ink-primary);
		background-color: var(--bg-panel);
	}

	.identity-titles {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-width: 0;
	}

	.identity-col h1 {
		font-size: clamp(2rem, 3.6vw, 2.85rem);
		font-weight: 500;
		letter-spacing: -0.03em;
		line-height: 1.06;
	}

	.role-line {
		font-family: var(--font-display);
		font-size: clamp(1.04rem, 1.6vw, 1.22rem);
		font-weight: 500;
		color: var(--accent-teal-bright);
		padding-bottom: 8px;
		border-bottom: 2px solid var(--accent-gold);
		width: fit-content;
	}

	@media (max-width: 640px) {
		.identity-head {
			grid-template-columns: minmax(0, 1fr) auto;
			gap: 16px;
		}
		.portrait-frame {
			width: 80px;
		}
	}

	.summary {
		color: var(--ink-body);
		font-size: 0.98rem;
		line-height: 1.62;
	}

	.pillars {
		list-style: none;
		margin: 4px 0 0;
		padding: 0;
		border-top: 1px solid var(--line-subtle);
	}

	.pillars li {
		padding: 12px 0;
		border-bottom: 1px solid var(--line-subtle);
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.pillars strong {
		color: var(--ink-primary);
		font-size: 0.94rem;
		font-weight: 500;
	}

	.pillars span {
		color: var(--ink-muted);
		font-size: 0.88rem;
		line-height: 1.45;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px 20px;
		margin-top: 4px;
	}

	.btn-primary {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 12px 20px;
		border-radius: var(--radius-sm);
		font-size: 0.92rem;
		font-weight: 600;
		text-decoration: none;
		background-color: var(--accent-teal);
		color: #07131d;
		border: 1px solid var(--accent-teal);
		transition:
			background-color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo),
			transform 0.16s var(--ease-out-expo);
	}

	.btn-primary:hover {
		background-color: var(--accent-teal-bright);
		border-color: var(--accent-teal-bright);
	}

	.btn-primary:active {
		transform: scale(0.98);
	}

	.action-links {
		display: inline-flex;
		align-items: center;
		gap: 16px;
	}

	.action-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 8px 0;
		color: var(--ink-body);
		font-size: 0.92rem;
		font-weight: 500;
		text-decoration: none;
		border-bottom: 1px solid transparent;
		transition:
			color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo);
	}

	.action-link:hover {
		color: var(--ink-primary);
		border-bottom-color: var(--line-strong);
	}

	.datum-line {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		font-size: 0.78rem;
		color: var(--ink-muted);
		margin-top: 2px;
	}

	.datum-coords {
		color: var(--accent-gold-bright);
	}

	.datum-sep {
		color: var(--line-strong);
	}

	.inspector-frame {
		background-color: var(--bg-surface);
		border: 1px solid var(--line-strong);
		border-radius: var(--radius-md);
		overflow: hidden;
	}

	.inspector-tabs {
		display: grid;
		grid-template-columns: repeat(var(--tabs, 4), minmax(0, 1fr));
		border-bottom: 1px solid var(--line-subtle);
		background-color: var(--bg-panel);
	}

	.tab-btn {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 4px;
		padding: 12px 16px;
		background: transparent;
		border: 0;
		border-right: 1px solid var(--line-subtle);
		border-bottom: 2px solid transparent;
		cursor: pointer;
		text-align: left;
		transition:
			background-color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo);
	}

	.tab-btn:last-child {
		border-right: 0;
	}

	.tab-btn:hover {
		background-color: rgba(20, 38, 57, 0.7);
	}

	.tab-btn.active {
		background-color: var(--bg-surface);
		border-bottom-color: var(--accent-teal-bright);
	}

	.tab-title {
		font-size: 0.86rem;
		font-weight: 500;
		color: var(--ink-muted);
		line-height: 1.25;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		width: 100%;
	}

	.tab-btn.active .tab-title {
		color: var(--ink-primary);
	}

	.tab-year {
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.tab-btn.active .tab-year {
		color: var(--accent-gold-bright);
	}

	.spec-content {
		padding: 24px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.spec-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.spec-head h2 {
		font-size: 1.32rem;
		font-weight: 500;
	}

	.launch-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 8px 12px;
		border-radius: var(--radius-sm);
		background-color: transparent;
		border: 1px solid var(--line-strong);
		color: var(--ink-primary);
		font-size: 0.86rem;
		font-weight: 500;
		text-decoration: none;
		transition:
			background-color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo),
			color 0.16s var(--ease-out-expo);
	}

	.launch-link:hover {
		border-color: var(--accent-teal-bright);
		color: var(--accent-teal-bright);
	}

	.spec-summary {
		color: var(--ink-body);
		font-size: 0.95rem;
		line-height: 1.6;
	}

	.deliverables {
		margin: 0;
		padding-left: 18px;
		display: flex;
		flex-direction: column;
		gap: 6px;
		color: var(--ink-muted);
		font-size: 0.9rem;
	}

	.deliverables li::marker {
		color: var(--accent-gold);
	}

	.spec-stack {
		list-style: none;
		margin: 0;
		padding: 16px 0 0;
		border-top: 1px solid var(--line-subtle);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 8px;
		font-size: 0.8rem;
		color: var(--ink-muted);
	}

	.spec-stack li {
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}

	.tech-link {
		color: var(--ink-body);
		text-decoration: none;
		border-bottom: 1px solid rgba(241, 245, 249, 0.14);
		padding-bottom: 1px;
		transition:
			color 0.2s var(--ease-out-expo),
			border-color 0.2s var(--ease-out-expo);
	}

	.tech-link:hover {
		color: var(--accent-teal-bright);
		border-bottom-color: var(--accent-teal-bright);
	}

	.tech-sep {
		color: rgba(241, 245, 249, 0.3);
	}

	@media (max-width: 980px) {
		.deck-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 640px) {
		.inspector-tabs {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.tab-btn:last-child:nth-child(odd) {
			grid-column: 1 / -1;
		}
		.tab-btn {
			border-bottom: 1px solid var(--line-subtle);
		}
		.spec-content {
			padding: 20px;
		}
	}
</style>

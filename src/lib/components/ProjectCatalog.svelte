<script lang="ts">
	import Icons from './Icons.svelte';
	import * as m from '$lib/paraglide/messages';
	import { getProjects, getProjectFilters, type ProjectDomain } from '$lib/data/projects';
	import { getTechUrl } from '$lib/data/techLinks';
	import { i18n } from '$lib/i18n.svelte';

	let opts = $derived({ locale: i18n.locale });
	let projects = $derived(getProjects(i18n.locale));
	let projectFilters = $derived(getProjectFilters(i18n.locale));

	let selectedFilter: 'all' | ProjectDomain = $state('all');
	let expandedId: string | null = $state(null);

	let filteredProjects = $derived(
		selectedFilter === 'all' ? projects : projects.filter((p) => p.domain === selectedFilter)
	);

	function toggleExpand(id: string) {
		expandedId = expandedId === id ? null : id;
	}
</script>

<section id="projects" class="section section-alt">
	<div class="container">
		<div class="section-header">
			<div>
				<h2>{m.projects_title({}, opts)}</h2>
				<p class="section-lead">{m.projects_lead({}, opts)}</p>
			</div>

			<div class="filter-bar" role="group" aria-label={m.projects_filter_aria({}, opts)}>
				{#each projectFilters as filter (filter.id)}
					<button
						type="button"
						class="filter-btn"
						class:active={selectedFilter === filter.id}
						aria-pressed={selectedFilter === filter.id}
						onclick={() => (selectedFilter = filter.id)}
					>
						<span>{filter.label}</span>
						<span class="filter-count mono-data">
							{filter.id === 'all'
								? projects.length
								: projects.filter((p) => p.domain === filter.id).length}
						</span>
					</button>
				{/each}
			</div>
		</div>

		<div class="ledger" role="list">
			{#each filteredProjects as project (project.id)}
				<article class="ledger-row" role="listitem">
					<div class="row-meta">
						<span class="row-year mono-data">{project.year}</span>
						<span class="row-domain" data-domain={project.domain}>{project.domainLabel}</span>
					</div>

					<div class="row-main">
						<div class="row-title-line">
							<h3>{project.title}</h3>
							<span class="row-scope">{project.scope}</span>
						</div>
						<p class="row-summary">{project.summary}</p>
						<ul class="row-stack mono-data" aria-label={project.title}>
							{#each project.stack as tech, i (tech)}
								{@const href = getTechUrl(tech)}
								<li>
									{#if href}
										<a {href} target="_blank" rel="noopener noreferrer" class="tech-link">{tech}</a>
									{:else}
										<span>{tech}</span>
									{/if}
									{#if i < project.stack.length - 1}
										<span class="tech-sep" aria-hidden="true">·</span>
									{/if}
								</li>
							{/each}
						</ul>

						{#if expandedId === project.id}
							<div class="row-details" id="details-{project.id}">
								<ul>
									{#each project.deliverables as item (item)}
										<li>{item}</li>
									{/each}
								</ul>
							</div>
						{/if}
					</div>

					<div class="row-actions">
						<button
							type="button"
							class="btn-row"
							aria-expanded={expandedId === project.id}
							aria-controls="details-{project.id}"
							onclick={() => toggleExpand(project.id)}
						>
							<span>{expandedId === project.id ? m.projects_hide({}, opts) : m.projects_details({}, opts)}</span>
							<Icons
								name="chevron"
								size={16}
								class={expandedId === project.id ? 'chev rotated' : 'chev'}
							/>
						</button>

						<a
							href={project.url}
							target="_blank"
							rel="noopener noreferrer"
							class="btn-row btn-visit"
						>
							<span>{m.projects_open({}, opts)}</span>
							<Icons name="arrow-up-right" size={16} />
							<span class="sr-only"> {project.title} {m.projects_opens_new_tab({}, opts)}</span>
						</a>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.filter-btn {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 8px 12px;
		background-color: transparent;
		border: 1px solid var(--line-subtle);
		border-radius: var(--radius-sm);
		color: var(--ink-muted);
		font-size: 0.88rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			background-color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo),
			color 0.16s var(--ease-out-expo);
	}

	.filter-btn:hover {
		border-color: var(--line-strong);
		color: var(--ink-primary);
	}

	.filter-btn.active {
		background-color: var(--bg-elevated);
		border-color: var(--accent-teal);
		color: var(--ink-primary);
	}

	.filter-count {
		font-size: 0.76rem;
		color: var(--ink-muted);
	}

	.filter-btn.active .filter-count {
		color: var(--accent-teal-bright);
	}

	.ledger {
		border-top: 1px solid var(--line-strong);
	}

	.ledger-row {
		display: grid;
		grid-template-columns: minmax(128px, 156px) minmax(0, 1fr) auto;
		gap: 16px 32px;
		padding: 24px 8px;
		border-bottom: 1px solid var(--line-subtle);
		align-items: start;
		transition: background-color 0.2s var(--ease-out-expo);
	}

	.ledger-row:hover {
		background-color: rgba(20, 38, 57, 0.35);
	}

	.row-meta {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding-top: 4px;
	}

	.row-year {
		font-size: 0.84rem;
		color: var(--ink-primary);
	}

	.row-domain {
		font-size: 0.8rem;
		color: var(--accent-teal-bright);
	}

	.row-domain[data-domain='web'] {
		color: var(--ink-muted);
	}

	.row-main {
		display: flex;
		flex-direction: column;
		gap: 8px;
		min-width: 0;
	}

	.row-title-line {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 4px 16px;
	}

	.row-title-line h3 {
		font-size: 1.18rem;
		font-weight: 500;
	}

	.row-scope {
		font-size: 0.86rem;
		color: var(--ink-muted);
	}

	.row-summary {
		color: var(--ink-body);
		font-size: 0.94rem;
		line-height: 1.58;
	}

	.row-stack {
		list-style: none;
		margin: 2px 0 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 8px;
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.row-stack li {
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

	.row-details {
		margin-top: 12px;
		padding-top: 12px;
		border-top: 1px solid var(--line-subtle);
	}

	.row-details ul {
		margin: 0;
		padding-left: 18px;
		display: flex;
		flex-direction: column;
		gap: 6px;
		color: var(--ink-muted);
		font-size: 0.9rem;
	}

	.row-details li::marker {
		color: var(--accent-gold);
	}

	.row-actions {
		display: flex;
		align-items: center;
		gap: 8px;
		padding-top: 2px;
	}

	.btn-row {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 8px 12px;
		border-radius: var(--radius-sm);
		background-color: transparent;
		border: 1px solid var(--line-subtle);
		color: var(--ink-muted);
		font-size: 0.85rem;
		font-weight: 500;
		text-decoration: none;
		cursor: pointer;
		white-space: nowrap;
		transition:
			background-color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo),
			color 0.16s var(--ease-out-expo);
	}

	.btn-row:hover {
		border-color: var(--line-strong);
		color: var(--ink-primary);
		background-color: var(--bg-elevated);
	}

	.btn-visit {
		color: var(--ink-primary);
		border-color: var(--line-strong);
	}

	.btn-visit:hover {
		border-color: var(--accent-teal-bright);
		color: var(--accent-teal-bright);
	}

	:global(.chev) {
		transition: transform 0.2s var(--ease-out-expo);
	}

	:global(.chev.rotated) {
		transform: rotate(180deg);
	}

	@media (max-width: 860px) {
		.ledger-row {
			grid-template-columns: minmax(0, 1fr);
			gap: 12px;
			padding-inline: 0;
		}
		.row-meta {
			flex-direction: row;
			align-items: center;
			gap: 12px;
		}
	}
</style>

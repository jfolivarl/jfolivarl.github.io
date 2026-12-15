<script lang="ts">
	import * as m from '$lib/paraglide/messages';
	import { getStackLayers } from '$lib/data/stack';
	import { getTechUrl } from '$lib/data/techLinks';
	import { i18n } from '$lib/i18n.svelte';

	let opts = $derived({ locale: i18n.locale });
	let stackLayers = $derived(getStackLayers(i18n.locale));
</script>

<section id="stack" class="section section-alt">
	<div class="container">
		<div class="section-header">
			<div>
				<h2>{m.stack_title({}, opts)}</h2>
				<p class="section-lead">{m.stack_lead({}, opts)}</p>
			</div>
		</div>

		<ol class="layer-list">
			{#each stackLayers as item (item.id)}
				<li class="layer-row">
					<div class="layer-head">
						<h3>{item.layer}</h3>
						<p class="layer-focus">{item.focus}</p>
					</div>

					<div class="layer-body">
						<ul class="layer-tools" aria-label={item.layer}>
							{#each item.primary as tech, i (tech)}
								{@const href = getTechUrl(tech)}
								<li>
									{#if href}
										<a {href} target="_blank" rel="noopener noreferrer" class="layer-link">{tech}</a>
									{:else}
										<span>{tech}</span>
									{/if}
									{#if i < item.primary.length - 1}
										<span class="layer-sep" aria-hidden="true">·</span>
									{/if}
								</li>
							{/each}
						</ul>
						<p class="layer-applied">{item.applied}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.layer-list {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--line-strong);
	}

	.layer-row {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 16px 48px;
		padding: 24px 8px;
		border-bottom: 1px solid var(--line-subtle);
		align-items: baseline;
		transition: background-color 0.16s var(--ease-out-expo);
	}

	.layer-row:hover {
		background-color: rgba(20, 38, 57, 0.32);
	}

	.layer-head {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.layer-head h3 {
		font-size: 1.12rem;
		font-weight: 500;
		color: var(--ink-primary);
	}

	.layer-focus {
		font-size: 0.9rem;
		color: var(--ink-muted);
	}

	.layer-body {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.layer-tools {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 4px 8px;
		font-family: var(--font-display);
		font-size: 1rem;
		font-weight: 500;
		color: var(--ink-primary);
		line-height: 1.45;
	}

	.layer-tools li {
		display: inline-flex;
		align-items: center;
		gap: 8px;
	}

	.layer-link {
		color: var(--ink-primary);
		text-decoration: none;
		border-bottom: 1px solid rgba(241, 245, 249, 0.16);
		padding-bottom: 1px;
		transition:
			color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo);
	}

	.layer-link:hover {
		color: var(--accent-teal-bright);
		border-bottom-color: var(--accent-teal-bright);
	}

	.layer-sep {
		color: rgba(241, 245, 249, 0.24);
	}

	.layer-applied {
		font-size: 0.92rem;
		color: var(--ink-body);
		line-height: 1.55;
		max-width: none;
	}

	@media (max-width: 780px) {
		.layer-row {
			grid-template-columns: minmax(0, 1fr);
			gap: 12px;
			padding: 24px 0;
		}
	}
</style>

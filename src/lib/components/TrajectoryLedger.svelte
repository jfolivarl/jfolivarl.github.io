<script lang="ts">
	import Icons from './Icons.svelte';
	import * as m from '$lib/paraglide/messages';
	import {
		getExperience,
		getEducation,
		TIMELINE_MIN_YEAR,
		TIMELINE_MAX_YEAR
	} from '$lib/data/trajectory';
	import { i18n } from '$lib/i18n.svelte';

	let opts = $derived({ locale: i18n.locale });
	let experience = $derived(getExperience(i18n.locale));
	let education = $derived(getEducation(i18n.locale));

	let activeId = $state('veci');

	const yearTicks = [2017, 2020, 2023, 2026];
	const spanTotal = TIMELINE_MAX_YEAR - TIMELINE_MIN_YEAR;

	function spanLeft(start: number): string {
		const pct = Math.max(0, ((start - TIMELINE_MIN_YEAR) / spanTotal) * 100);
		return `${pct.toFixed(2)}%`;
	}

	function spanWidth(start: number, end: number): string {
		const pct = Math.max(7, ((end - start) / spanTotal) * 100);
		return `${pct.toFixed(2)}%`;
	}
</script>

<section id="experience" class="section">
	<div class="container">
		<div class="section-header">
			<div>
				<h2>{m.trajectory_title({}, opts)}</h2>
				<p class="section-lead">{m.trajectory_lead({}, opts)}</p>
			</div>
		</div>

		<div class="trajectory-grid">
			<div class="exp-col">
				<h3 class="col-heading">{m.trajectory_experience_heading({}, opts)}</h3>

				<div class="course-chart" aria-hidden="true">
					<div class="course-axis mono-data">
						{#each yearTicks as year (year)}
							<span>{year}</span>
						{/each}
					</div>
					<div class="course-tracks">
						{#each experience as entry (entry.id)}
							<button
								type="button"
								class="course-row"
								class:active={activeId === entry.id}
								onmouseenter={() => (activeId = entry.id)}
								onfocus={() => (activeId = entry.id)}
								onclick={() => (activeId = entry.id)}
								tabindex="-1"
							>
								<span class="course-label">{entry.organization}</span>
								<span class="course-lane">
									<span
										class="course-bar"
										class:current={entry.current}
										style="left: {spanLeft(entry.startYear)}; width: {spanWidth(
											entry.startYear,
											entry.endYear
										)};"
									></span>
								</span>
							</button>
						{/each}
					</div>
				</div>

				<ol class="timeline">
					{#each experience as entry (entry.id)}
						<li
							class="tl-item"
							class:active={activeId === entry.id}
							class:current={entry.current}
							onmouseenter={() => (activeId = entry.id)}
						>
							<span class="tl-node" aria-hidden="true">
								<span class="tl-dot"></span>
							</span>

							<div class="tl-card">
								<div class="tl-top">
									<div class="tl-org-wrap">
										<h4>
											{#if entry.link}
												<a
													href={entry.link}
													target="_blank"
													rel="noopener noreferrer"
													onfocus={() => (activeId = entry.id)}
												>
													{entry.organization}
													<Icons name="arrow-up-right" size={16} />
												</a>
											{:else}
												<button
													type="button"
													class="tl-title-btn"
													onfocus={() => (activeId = entry.id)}
													onclick={() => (activeId = entry.id)}
												>
													{entry.organization}
												</button>
											{/if}
										</h4>
										<span class="tl-role">{entry.role}</span>
									</div>

									<div class="tl-meta mono-data">
										<span class="tl-period">{entry.period}</span>
										<span class="tl-domain">{entry.domain}</span>
									</div>
								</div>

								<p class="tl-summary">{entry.summary}</p>
								<p class="tl-tags mono-data">{entry.tags}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>

			<div class="edu-col">
				<h3 class="col-heading">{m.trajectory_education_heading({}, opts)}</h3>
				<ol class="edu-timeline">
					{#each education as item (item.id)}
						<li class="edu-item" class:postgrad={item.level === 'posgrado'}>
							<span class="edu-node" aria-hidden="true"></span>
							<div class="edu-body">
								<span class="edu-period mono-data">{item.period}</span>
								<h4>{item.degree}</h4>
								<p class="edu-inst">{item.institution}</p>
							</div>
						</li>
					{/each}
				</ol>
			</div>
		</div>
	</div>
</section>

<style>
	.trajectory-grid {
		display: grid;
		grid-template-columns: minmax(0, 7.2fr) minmax(0, 4.3fr);
		gap: clamp(36px, 4.5vw, 64px);
		align-items: start;
	}

	.col-heading {
		font-size: 1rem;
		font-weight: 500;
		color: var(--accent-gold-bright);
		padding-bottom: 12px;
		border-bottom: 1px solid var(--line-strong);
		margin-bottom: 20px;
	}

	.course-chart {
		background-color: var(--bg-surface);
		border: 1px solid var(--line-subtle);
		border-radius: var(--radius-md);
		padding: 16px;
		margin-bottom: 24px;
	}

	.course-axis {
		display: flex;
		justify-content: space-between;
		padding-left: 152px;
		margin-bottom: 8px;
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.course-tracks {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.course-row {
		display: grid;
		grid-template-columns: 144px minmax(0, 1fr);
		align-items: center;
		gap: 8px;
		padding: 4px 8px;
		margin-inline: -8px;
		background: transparent;
		border: 0;
		border-radius: 4px;
		cursor: pointer;
		text-align: left;
		transition: background-color 0.16s var(--ease-out-expo);
	}

	.course-row:hover,
	.course-row.active {
		background-color: rgba(20, 38, 57, 0.75);
	}

	.course-label {
		font-size: 0.78rem;
		color: var(--ink-muted);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		transition: color 0.16s var(--ease-out-expo);
	}

	.course-row.active .course-label {
		color: var(--ink-primary);
		font-weight: 500;
	}

	.course-lane {
		position: relative;
		height: 8px;
		border-radius: 2px;
		background-color: rgba(241, 245, 249, 0.06);
		overflow: hidden;
	}

	.course-bar {
		position: absolute;
		top: 1px;
		bottom: 1px;
		border-radius: 2px;
		background-color: rgba(79, 209, 220, 0.42);
		transition: background-color 0.16s var(--ease-out-expo);
	}

	.course-bar.current {
		background-color: rgba(214, 173, 85, 0.65);
	}

	.course-row.active .course-bar {
		background-color: var(--accent-teal-bright);
	}

	.course-row.active .course-bar.current {
		background-color: var(--accent-gold-bright);
	}

	.timeline {
		position: relative;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.timeline::before {
		content: '';
		position: absolute;
		left: 14px;
		top: 20px;
		bottom: 20px;
		width: 1px;
		transform: translateX(-0.5px);
		background-color: var(--line-strong);
	}

	.tl-item {
		position: relative;
		display: grid;
		grid-template-columns: 28px minmax(0, 1fr);
		gap: 12px;
		padding-bottom: 12px;
	}

	.tl-item:last-child {
		padding-bottom: 0;
	}

	.tl-node {
		position: relative;
		display: flex;
		justify-content: center;
		padding-top: 16px;
	}

	.tl-dot {
		position: relative;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background-color: var(--bg-ground);
		border: 1.5px solid var(--ink-muted);
		transition:
			border-color 0.16s var(--ease-out-expo),
			background-color 0.16s var(--ease-out-expo);
	}

	.tl-item.current .tl-dot {
		border-color: var(--accent-gold-bright);
		background-color: var(--accent-gold-bright);
	}

	.tl-item.current .tl-dot::after {
		content: '';
		position: absolute;
		inset: -4px;
		border-radius: 50%;
		border: 1px solid rgba(214, 173, 85, 0.55);
	}

	.tl-item.active .tl-dot {
		border-color: var(--accent-teal-bright);
		background-color: var(--accent-teal-bright);
	}

	.tl-item.current.active .tl-dot {
		border-color: var(--accent-gold-bright);
		background-color: var(--accent-gold-bright);
	}

	.tl-card {
		padding: 12px 16px;
		border-radius: var(--radius-sm);
		border: 1px solid transparent;
		transition:
			background-color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo);
	}

	.tl-item.active .tl-card {
		background-color: var(--bg-surface);
		border-color: var(--line-strong);
	}

	.tl-top {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: start;
		gap: 8px 16px;
	}

	.tl-org-wrap {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 4px 12px;
	}

	.tl-org-wrap h4 {
		font-size: 1.02rem;
		font-weight: 500;
	}

	.tl-org-wrap h4 a,
	.tl-title-btn {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--ink-primary);
		text-decoration: none;
		background: transparent;
		border: 0;
		padding: 0;
		font: inherit;
		cursor: pointer;
	}

	.tl-org-wrap h4 a:hover {
		color: var(--accent-teal-bright);
	}

	.tl-role {
		font-size: 0.88rem;
		color: var(--ink-muted);
	}

	.tl-meta {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 2px;
		font-size: 0.75rem;
		white-space: nowrap;
	}

	.tl-period {
		color: var(--ink-body);
	}

	.tl-domain {
		color: var(--accent-teal-bright);
		font-size: 0.75rem;
	}

	.tl-summary {
		margin-top: 8px;
		color: var(--ink-body);
		font-size: 0.9rem;
		line-height: 1.5;
	}

	.tl-tags {
		margin-top: 8px;
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.edu-timeline {
		position: relative;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.edu-timeline::before {
		content: '';
		position: absolute;
		left: 5px;
		top: 12px;
		bottom: 16px;
		width: 1px;
		background-color: var(--line-subtle);
	}

	.edu-item {
		position: relative;
		display: grid;
		grid-template-columns: 20px minmax(0, 1fr);
		gap: 12px;
		padding-bottom: 24px;
	}

	.edu-item:last-child {
		padding-bottom: 0;
	}

	.edu-node {
		width: 7px;
		height: 7px;
		margin-top: 6px;
		margin-left: 2px;
		border-radius: 50%;
		background-color: var(--line-strong);
	}

	.edu-item.postgrad .edu-node {
		background-color: var(--accent-teal-bright);
	}

	.edu-body {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.edu-period {
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.edu-item.postgrad .edu-period {
		color: var(--accent-teal-bright);
	}

	.edu-item h4 {
		font-size: 0.95rem;
		font-weight: 500;
		line-height: 1.38;
		color: var(--ink-body);
	}

	.edu-item.postgrad h4 {
		color: var(--ink-primary);
	}

	.edu-inst {
		color: var(--ink-muted);
		font-size: 0.86rem;
	}

	@media (max-width: 900px) {
		.trajectory-grid {
			grid-template-columns: minmax(0, 1fr);
		}
		.tl-top {
			grid-template-columns: minmax(0, 1fr);
		}
		.tl-meta {
			flex-direction: row;
			align-items: center;
			gap: 10px;
		}
	}

	@media (max-width: 600px) {
		.course-axis {
			padding-left: 112px;
		}
		.course-row {
			grid-template-columns: 104px minmax(0, 1fr);
		}
	}
</style>

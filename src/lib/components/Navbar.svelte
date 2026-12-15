<script lang="ts">
	import { onMount } from 'svelte';
	import Icons from './Icons.svelte';
	import * as m from '$lib/paraglide/messages';
	import { profileBase } from '$lib/data/profile';
	import { i18n, locales } from '$lib/i18n.svelte';

	type SectionId = 'home' | 'stack' | 'experience' | 'projects' | 'contact';

	const trackedIds: Exclude<SectionId, 'home'>[] = ['stack', 'experience', 'projects', 'contact'];

	let opts = $derived({ locale: i18n.locale });
	let progress = $state(0);
	let activeSection = $state<SectionId>('home');
	let sectionTicks = $state<{ id: Exclude<SectionId, 'home'>; pct: number }[]>([]);

	onMount(() => {
		let rafId = 0;

		function measureAndSync() {
			rafId = 0;
			const doc = document.documentElement;
			const scrollY = window.scrollY;
			const viewportH = window.innerHeight;
			const maxScroll = Math.max(1, doc.scrollHeight - viewportH);

			progress = Math.min(1, Math.max(0, scrollY / maxScroll));

			const triggerOffset = Math.min(180, viewportH * 0.28);
			const ticks: { id: Exclude<SectionId, 'home'>; pct: number }[] = [];
			let current: SectionId = 'home';

			for (const id of trackedIds) {
				const el = document.getElementById(id);
				if (!el) continue;
				const top = el.getBoundingClientRect().top + scrollY;
				const pct = Math.min(0.985, Math.max(0.02, (top - triggerOffset) / maxScroll));
				ticks.push({ id, pct });

				if (scrollY + triggerOffset >= top) {
					current = id;
				}
			}

			if (scrollY + viewportH >= doc.scrollHeight - 24) {
				current = 'contact';
				progress = 1;
			}

			activeSection = current;
			sectionTicks = ticks;
		}

		function scheduleSync() {
			if (rafId) return;
			rafId = requestAnimationFrame(measureAndSync);
		}

		const ro = new ResizeObserver(scheduleSync);
		ro.observe(document.body);

		window.addEventListener('scroll', scheduleSync, { passive: true });
		window.addEventListener('resize', scheduleSync, { passive: true });
		measureAndSync();

		return () => {
			if (rafId) cancelAnimationFrame(rafId);
			ro.disconnect();
			window.removeEventListener('scroll', scheduleSync);
			window.removeEventListener('resize', scheduleSync);
		};
	});
</script>

<header class="site-header">
	<div class="container nav-inner">
		<a
			href="#home"
			class="brand"
			aria-label={m.nav_home_aria({}, opts)}
			aria-current={activeSection === 'home' ? 'location' : undefined}
		>
			<Icons name="logo" size={32} class="brand-mark" />
			<span class="brand-name">{profileBase.shortName}</span>
		</a>

		<div class="nav-right">
			<nav aria-label={m.nav_aria({}, opts)} class="nav-links">
				<a
					href="#stack"
					class:active={activeSection === 'stack'}
					aria-current={activeSection === 'stack' ? 'location' : undefined}
				>
					{m.nav_stack({}, opts)}
				</a>
				<a
					href="#experience"
					class:active={activeSection === 'experience'}
					aria-current={activeSection === 'experience' ? 'location' : undefined}
				>
					{m.nav_trajectory({}, opts)}
				</a>
				<a
					href="#projects"
					class:active={activeSection === 'projects'}
					aria-current={activeSection === 'projects' ? 'location' : undefined}
				>
					{m.nav_projects({}, opts)}
				</a>
				<a
					href="#contact"
					class="nav-contact"
					class:active={activeSection === 'contact'}
					aria-current={activeSection === 'contact' ? 'location' : undefined}
				>
					{m.nav_contact({}, opts)}
				</a>
			</nav>

			<div class="lang-switch" role="group" aria-label={m.nav_language_aria({}, opts)}>
				{#each locales as item (item.id)}
					<button
						type="button"
						class="lang-btn mono-data"
						class:active={i18n.locale === item.id}
						aria-pressed={i18n.locale === item.id}
						title={item.name}
						onclick={() => i18n.set(item.id)}
					>
						{item.label}
					</button>
				{/each}
			</div>
		</div>
	</div>

	<div class="scroll-track" aria-hidden="true">
		<div class="scroll-fill" style="transform: scaleX({progress.toFixed(4)});"></div>
		{#each sectionTicks as tick (tick.id)}
			<span
				class="scroll-tick"
				class:passed={progress >= tick.pct - 0.005}
				class:current={activeSection === tick.id}
				style="left: {(tick.pct * 100).toFixed(2)}%;"
			></span>
		{/each}
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		background-color: rgba(11, 22, 34, 0.92);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid var(--line-subtle);
	}

	.nav-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		min-height: var(--nav-h);
		padding-block: 8px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--ink-primary);
		text-decoration: none;
		font-family: var(--font-display);
		font-weight: 500;
		font-size: 1rem;
		letter-spacing: -0.015em;
		white-space: nowrap;
	}

	.brand:hover {
		color: #ffffff;
	}

	.nav-right {
		display: flex;
		align-items: center;
		gap: 16px;
		flex-wrap: wrap;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 4px;
		flex-wrap: wrap;
	}

	.nav-links a {
		position: relative;
		color: var(--ink-body);
		text-decoration: none;
		font-size: 0.92rem;
		font-weight: 500;
		padding: 6px 12px;
		border-radius: var(--radius-sm);
		border: 1px solid transparent;
		transition:
			color 0.16s var(--ease-out-expo),
			background-color 0.16s var(--ease-out-expo),
			border-color 0.16s var(--ease-out-expo);
	}

	.nav-links a:hover {
		color: var(--ink-primary);
		background-color: var(--bg-elevated);
	}

	.nav-links a.active:not(.nav-contact) {
		color: var(--ink-primary);
		background-color: var(--bg-elevated);
		border-color: var(--line-strong);
	}

	.nav-links a.active:not(.nav-contact)::after {
		content: '';
		position: absolute;
		left: 12px;
		right: 12px;
		bottom: -1px;
		height: 2px;
		background-color: var(--accent-teal-bright);
		border-radius: 1px;
	}

	.nav-links a.nav-contact {
		color: var(--accent-gold-bright);
		border-color: rgba(214, 173, 85, 0.45);
		margin-left: 4px;
	}

	.nav-links a.nav-contact:hover,
	.nav-links a.nav-contact.active {
		background-color: var(--accent-gold);
		border-color: var(--accent-gold);
		color: #0b1622;
	}

	.lang-switch {
		display: inline-flex;
		align-items: center;
		border: 1px solid var(--line-subtle);
		border-radius: var(--radius-sm);
		padding: 2px;
		gap: 2px;
	}

	.lang-btn {
		background: transparent;
		border: 0;
		border-radius: 4px;
		padding: 4px 8px;
		font-size: 0.75rem;
		color: var(--ink-muted);
		cursor: pointer;
		transition:
			background-color 0.16s var(--ease-out-expo),
			color 0.16s var(--ease-out-expo);
	}

	.lang-btn:hover {
		color: var(--ink-primary);
	}

	.lang-btn.active {
		background-color: var(--bg-elevated);
		color: var(--accent-teal-bright);
	}

	.scroll-track {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -1px;
		height: 2px;
		pointer-events: none;
	}

	.scroll-fill {
		width: 100%;
		height: 100%;
		background-color: var(--accent-teal-bright);
		transform-origin: left center;
		will-change: transform;
	}

	.scroll-tick {
		position: absolute;
		bottom: 0;
		width: 1px;
		height: 7px;
		background-color: rgba(241, 245, 249, 0.2);
		transform-origin: bottom center;
		transform: translateX(-0.5px) scaleY(0.65);
		transition:
			background-color 0.16s var(--ease-out-expo),
			transform 0.16s var(--ease-out-expo);
	}

	.scroll-tick.passed {
		background-color: var(--accent-gold);
	}

	.scroll-tick.current {
		background-color: var(--accent-gold-bright);
		transform: translateX(-0.5px) scaleY(1);
	}

	@media (max-width: 720px) {
		.nav-inner {
			flex-wrap: wrap;
			padding-block: 8px;
		}
		.nav-right {
			width: 100%;
			justify-content: space-between;
			gap: 8px;
		}
		.nav-links {
			gap: 4px;
		}
		.nav-links a {
			font-size: 0.85rem;
			padding: 4px 8px;
		}
		.nav-links a.active:not(.nav-contact)::after {
			left: 8px;
			right: 8px;
		}
		.nav-links a.nav-contact {
			margin-left: 0;
		}
	}
</style>

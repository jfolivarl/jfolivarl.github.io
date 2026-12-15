<script lang="ts">
	import Icons from './Icons.svelte';
	import * as m from '$lib/paraglide/messages';
	import { profileBase, getProfileContent } from '$lib/data/profile';
	import { i18n } from '$lib/i18n.svelte';

	const currentYear = new Date().getFullYear();
	let opts = $derived({ locale: i18n.locale });
	let localizedProfile = $derived(getProfileContent(i18n.locale));
	let copied = $state(false);

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profileBase.email);
			copied = true;
			setTimeout(() => {
				copied = false;
			}, 2200);
		} catch {
			window.location.href = `mailto:${profileBase.email}`;
		}
	}
</script>

<section id="contact" class="section contact-section">
	<div class="container contact-layout">
		<div class="contact-lead">
			<h2>{m.contact_title({}, opts)}</h2>
			<p class="contact-summary">{m.contact_lead({}, opts)}</p>
			<div class="email-block">
				<a href="mailto:{profileBase.email}" class="email-primary">{profileBase.email}</a>
				<button type="button" class="copy-btn" onclick={copyEmail}>
					<Icons name={copied ? 'check' : 'copy'} size={16} />
					<span>{copied ? m.contact_copied({}, opts) : m.contact_copy_email({}, opts)}</span>
				</button>
			</div>
		</div>

		<dl class="channel-ledger" aria-label={m.contact_channels_aria({}, opts)}>
			<div class="channel-row">
				<dt>GitHub</dt>
				<dd>
					<a href={profileBase.github} target="_blank" rel="noopener noreferrer">
						<span>github.com/jfolivarl</span>
						<Icons name="arrow-up-right" size={16} />
					</a>
				</dd>
			</div>
			<div class="channel-row">
				<dt>LinkedIn</dt>
				<dd>
					<a href={profileBase.linkedin} target="_blank" rel="noopener noreferrer">
						<span>JF Olivar L</span>
						<Icons name="arrow-up-right" size={16} />
					</a>
				</dd>
			</div>
			<div class="channel-row">
				<dt>{m.contact_location_label({}, opts)}</dt>
				<dd class="channel-static">
					<span>{localizedProfile.location}</span>
					<span class="mono-data channel-coords">{profileBase.coordinates}</span>
				</dd>
			</div>
		</dl>
	</div>
</section>

<footer class="site-footer">
	<div class="container footer-inner">
		<div class="footer-brand">
			<Icons name="logo" size={24} />
			<span>{profileBase.name}</span>
		</div>
		<div class="footer-meta mono-data">
			<span>{profileBase.coordinates}</span>
			<span class="footer-sep" aria-hidden="true">·</span>
			<span class="footer-year">{currentYear}</span>
		</div>
	</div>
</footer>

<style>
	.contact-section {
		padding-block: clamp(64px, 7.5vw, 96px);
		background-color: var(--bg-ground);
	}

	.contact-layout {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
		gap: clamp(32px, 5vw, 72px);
		align-items: start;
	}

	.contact-lead {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.contact-lead h2 {
		font-size: clamp(1.75rem, 3vw, 2.25rem);
		font-weight: 500;
	}

	.contact-summary {
		color: var(--ink-muted);
		font-size: 0.96rem;
		line-height: 1.58;
		max-width: 48ch;
	}

	.email-block {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px 16px;
	}

	.email-primary {
		font-family: var(--font-display);
		font-size: clamp(1.08rem, 2vw, 1.32rem);
		font-weight: 500;
		color: var(--accent-gold-bright);
		text-decoration: none;
		border-bottom: 1px solid rgba(214, 173, 85, 0.5);
		padding-bottom: 2px;
		word-break: break-word;
		transition:
			color 0.2s var(--ease-out-expo),
			border-color 0.2s var(--ease-out-expo);
	}

	.email-primary:hover {
		color: var(--ink-primary);
		border-color: var(--ink-primary);
	}

	.copy-btn {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 8px 12px;
		border-radius: var(--radius-sm);
		background-color: transparent;
		border: 1px solid var(--line-strong);
		color: var(--ink-body);
		font-size: 0.84rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			border-color 0.16s var(--ease-out-expo),
			color 0.16s var(--ease-out-expo),
			background-color 0.16s var(--ease-out-expo);
	}

	.copy-btn:hover {
		border-color: var(--accent-teal-bright);
		color: var(--accent-teal-bright);
		background-color: var(--bg-surface);
	}

	.channel-ledger {
		margin: 0;
		border-top: 1px solid var(--line-strong);
	}

	.channel-row {
		display: grid;
		grid-template-columns: 112px minmax(0, 1fr);
		gap: 16px;
		padding-block: 16px;
		border-bottom: 1px solid var(--line-subtle);
		align-items: baseline;
	}

	.channel-row dt {
		font-size: 0.88rem;
		color: var(--ink-muted);
	}

	.channel-row dd {
		margin: 0;
	}

	.channel-row a {
		display: inline-flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		width: 100%;
		color: var(--ink-primary);
		text-decoration: none;
		font-size: 0.96rem;
		font-weight: 500;
		transition: color 0.2s var(--ease-out-expo);
	}

	.channel-row a:hover {
		color: var(--accent-teal-bright);
	}

	.channel-static {
		display: flex;
		flex-direction: column;
		gap: 2px;
		color: var(--ink-body);
		font-size: 0.94rem;
	}

	.channel-coords {
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.site-footer {
		border-top: 1px solid var(--line-subtle);
		background-color: #08121c;
		padding-block: 20px;
	}

	.footer-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		color: var(--ink-muted);
		font-size: 0.84rem;
	}

	.footer-brand {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		color: var(--ink-body);
	}

	.footer-meta {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.footer-sep {
		color: var(--line-strong);
	}

	.footer-year {
		color: var(--ink-body);
	}

	@media (max-width: 820px) {
		.contact-layout {
			grid-template-columns: minmax(0, 1fr);
		}
		.channel-row {
			grid-template-columns: 92px minmax(0, 1fr);
		}
	}
</style>

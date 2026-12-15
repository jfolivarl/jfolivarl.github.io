<script lang="ts">
	export type IconName =
		| 'logo'
		| 'arrow-up-right'
		| 'arrow-down'
		| 'layers'
		| 'map-pin'
		| 'database'
		| 'code'
		| 'github'
		| 'linkedin'
		| 'mail'
		| 'chevron'
		| 'copy'
		| 'check';

	let {
		name,
		size = 16,
		class: className = ''
	}: {
		name: IconName;
		size?: number;
		class?: string;
	} = $props();

	const maskId = $props.id();
</script>

{#if name === 'logo'}
	<svg
		class={className}
		viewBox="60 60 1120 1134"
		width={size}
		height={size}
		aria-hidden="true"
		focusable="false"
	>
		<defs>
			<mask id="{maskId}-compass" maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
				<rect width="1254" height="1254" fill="#fff" />
				<rect x="525" y="60" width="200" height="190" fill="#000" />
				<circle cx="155" cy="627" r="52" fill="#000" />
				<circle cx="1083" cy="627" r="52" fill="#000" />
				<circle cx="615" cy="1090" r="52" fill="#000" />
			</mask>
		</defs>
		<circle
			cx="619"
			cy="627"
			r="464"
			fill="none"
			stroke="#d6ad55"
			stroke-width="24"
			mask="url(#{maskId}-compass)"
		/>
		<g fill="#d6ad55">
			<circle cx="155" cy="627" r="38" />
			<circle cx="1083" cy="627" r="38" />
			<circle cx="615" cy="1090" r="38" />
			<path d="M695 238.6H657.7L595.3 144.1V238.6H558V85.4H595.3L657.7 180.3V85.4H695Z" />
		</g>
		<path
			fill="currentColor"
			d="M529.2 470.4V695.5Q529.2 747.8 499.8 776.1Q470.3 804.3 420.4 804.3Q368.1 804.3 336.6 774.7Q305 745 305 690.3H385.1Q385.1 711.1 393.6 721.7Q402 732.3 418.1 732.3Q432.7 732.3 440.7 722.8Q448.7 713.4 448.7 695.5V470.4ZM575.8 634.8Q575.8 586.2 598.7 547.6Q621.5 509 660.4 487.3Q699.3 465.7 745.9 465.7Q792.5 465.7 831.4 487.3Q870.3 509 892.6 547.6Q915 586.2 915 634.8Q915 683.3 892.4 722.1Q869.8 761 831.2 782.7Q792.5 804.3 745.9 804.3Q699.3 804.3 660.4 782.7Q621.5 761 598.7 722.1Q575.8 683.3 575.8 634.8ZM833 634.8Q833 591 809.3 564.8Q785.5 538.7 745.9 538.7Q705.9 538.7 682.1 564.6Q658.3 590.5 658.3 634.8Q658.3 678.6 682.1 704.7Q705.9 730.9 745.9 730.9Q785.5 730.9 809.3 704.5Q833 678.1 833 634.8Z"
		/>
	</svg>
{:else}
	<svg
		class={className}
		viewBox="0 0 24 24"
		width={size}
		height={size}
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
		focusable="false"
	>
		{#if name === 'arrow-up-right'}
			<path d="M7 17 17 7" />
			<path d="M8 7h9v9" />
		{:else if name === 'arrow-down'}
			<path d="M12 5v14" />
			<path d="m6 13 6 6 6-6" />
		{:else if name === 'layers'}
			<path d="M12 3 3 8l9 5 9-5-9-5Z" />
			<path d="m3 12 9 5 9-5" />
			<path d="m3 16 9 5 9-5" />
		{:else if name === 'map-pin'}
			<path d="M12 21s-6.5-5.8-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.2 12 21 12 21Z" />
			<circle cx="12" cy="10.5" r="2.2" />
		{:else if name === 'database'}
			<ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
			<path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
			<path d="M5 11.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
		{:else if name === 'code'}
			<path d="m8 8-4 4 4 4" />
			<path d="m16 8 4 4-4 4" />
			<path d="m13.5 5-3 14" />
		{:else if name === 'github'}
			<path
				d="M9 19c-4.3 1.3-4.3-2.3-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
			/>
		{:else if name === 'linkedin'}
			<rect x="3" y="3" width="18" height="18" rx="2.5" />
			<path d="M8 11v5" />
			<path d="M8 8v.01" />
			<path d="M12 16v-5" />
			<path d="M16 16v-3a2 2 0 0 0-4 0" />
		{:else if name === 'mail'}
			<rect x="3" y="5" width="18" height="14" rx="2" />
			<path d="m4 7 8 6 8-6" />
		{:else if name === 'chevron'}
			<path d="m6 9 6 6 6-6" />
		{:else if name === 'copy'}
			<rect x="9" y="9" width="11" height="11" rx="2" />
			<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
		{:else if name === 'check'}
			<path d="m5 12.5 4.5 4.5L19 7.5" />
		{/if}
	</svg>
{/if}

<script lang="ts">
	import '../app.css';
	import { onMount, type Snippet } from 'svelte';
	import { i18n } from '$lib/i18n.svelte';

	let { children }: { children: Snippet } = $props();

	onMount(() => {
		i18n.init();
	});
</script>

{@render children()}

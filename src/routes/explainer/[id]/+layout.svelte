<script lang="ts">
	import { onDestroy } from 'svelte';
	import { browser } from '$app/environment';

	/*
	 * Every explainer is a fixed page with its own look, so the site-wide
	 * light/dark choice (Jason's top bar, key 'theme') is kept off it for now:
	 * the meta below fades and disables the bar's theme control (it still
	 * shows the choice saved for the rest of the site), stops the bar's pre-paint
	 * script applying the choice and keeps the hub's dark tokens away
	 * (src/lib/theme/tokens.ts). Reach keeps its own toggle.
	 *
	 * Arriving from a hub page without a reload, take the choice off <html>,
	 * so the page (and the bar above it) looks as it does on a full load.
	 * This runs as the layout starts, before Reach mounts and applies its own.
	 *
	 * Leaving for a hub page without a reload, put the shared choice back:
	 * this page never applied it, and Reach takes data-theme off <html> as it
	 * goes. A microtask runs after the whole page has torn down, Reach included.
	 */
	if (browser) delete document.documentElement.dataset.theme;

	onDestroy(() => {
		if (!browser) return;
		queueMicrotask(() => {
			try {
				const choice = localStorage.getItem('theme');
				const root = document.documentElement;
				if (choice === 'light' || choice === 'dark') root.dataset.theme = choice;
				else delete root.dataset.theme;
			} catch {
				// Storage refused: the hub follows the system.
			}
		});
	});

	let { children } = $props();
</script>

<svelte:head>
	<meta name="corridor-theme" content="off" />
</svelte:head>

{@render children()}

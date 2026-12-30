<script lang="ts">
	import { onDestroy } from 'svelte';
	import { browser } from '$app/environment';
	import { page } from '$app/state';

	/*
	 * An explainer is a fixed page with its own look, so the site-wide
	 * light/dark choice (Jason's top bar, key 'theme') is kept off it: the meta
	 * below fades and disables the bar's theme control (it still shows the
	 * choice saved for the rest of the site), stops the bar's pre-paint script
	 * applying the choice and keeps the hub's dark tokens away
	 * (src/lib/theme/tokens.ts).
	 *
	 * Reach and Same Spot, Different World are drawn in both light and dark, so
	 * they leave the meta out and the bar's control works on them.
	 *
	 * Moving between pages without a reload, <html> has to be put right by
	 * hand: the choice comes off on the way into a fixed page, and goes back on
	 * for one of those two or on the way out to a hub page.
	 */
	const DRAWN_IN_BOTH = new Set(['reach', 'same-spot-different-world']);
	const fixedLook = $derived(!DRAWN_IN_BOTH.has(page.params.id ?? ''));

	function applySavedChoice(): void {
		const root = document.documentElement;
		try {
			const choice = localStorage.getItem('theme');
			if (choice === 'light' || choice === 'dark') root.dataset.theme = choice;
			else delete root.dataset.theme;
		} catch {
			// Storage refused: the page follows the system.
		}
	}

	$effect.pre(() => {
		if (fixedLook) delete document.documentElement.dataset.theme;
		else applySavedChoice();
	});

	onDestroy(() => {
		// A microtask runs after the whole page has torn down.
		if (browser) queueMicrotask(applySavedChoice);
	});

	let { children } = $props();
</script>

<svelte:head>
	{#if fixedLook}<meta name="corridor-theme" content="off" />{/if}
</svelte:head>

{@render children()}

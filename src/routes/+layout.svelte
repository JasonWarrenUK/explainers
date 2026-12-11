<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import { googleFonts, rootCss } from '$lib/theme/tokens';
	import '$lib/styles/hub.css';

	let { children } = $props();

	/*
	 * Hub tokens come from .claude/themes/explainers-html.json, the one place
	 * they are defined. Static, author-controlled CSS, so {@html} is safe.
	 */
	const tokenStyle = `<style>${rootCss()}</style>`;
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	{#each googleFonts as href (href)}
		<link rel="stylesheet" {href} />
	{/each}
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html tokenStyle}
</svelte:head>

{@render children()}

<style>
	:global(body) {
		margin: 0;
		background: var(--ex-paper);
		color: var(--ex-ink);
		-webkit-font-smoothing: antialiased;
	}
</style>

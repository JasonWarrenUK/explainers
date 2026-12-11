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

<a class="skip-link" href="#main-content" data-standalone-only>Skip to content</a>

{@render children()}

<style>
	:global(body) {
		margin: 0;
		background: var(--ex-paper);
		color: var(--ex-ink);
		-webkit-font-smoothing: antialiased;
	}
	.skip-link {
		position: absolute;
		top: -100%;
		left: 1rem;
		z-index: 100;
		padding: 0.5rem 1rem;
		font-family: var(--ex-font-mono);
		font-size: 0.8rem;
		letter-spacing: 0.08em;
		color: var(--ex-paper);
		background: var(--ex-ink);
		border-radius: 2px;
		text-decoration: none;
	}
	.skip-link:focus {
		top: 1rem;
	}
	.skip-link:focus-visible {
		outline: 2px solid var(--ex-mark);
		outline-offset: 2px;
	}
	/* Main takes focus from the skip link; the jump itself is the cue. */
	:global(main:focus) {
		outline: none;
	}
</style>

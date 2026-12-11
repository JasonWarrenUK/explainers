<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '$lib/styles/hub.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<!--
		The shared three, loaded once. Same URL the unhurried layer used to
		@import, so explainers that still request it hit the cache.
	-->
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,400&family=IBM+Plex+Mono:wght@400;500&display=swap"
	/>
</svelte:head>

{@render children()}

<style>
	/*
	 * Hub tokens. The unhurried layer is the explainers identity: six of the
	 * twelve explainers already wear it, so the hub adopts its values rather
	 * than inventing a seventh paper. Prefixed --ex- so they never collide
	 * with the bare --paper/--ink names individual explainers define locally.
	 *
	 * Light only, deliberately: every explainer is a fixed paper page, so a
	 * dark hub would put a temperature change at every click.
	 */
	:global(:root) {
		--ex-paper: #f7f4ed;
		--ex-paper-deep: #efeae0;
		--ex-card: #ffffff;
		--ex-ink: #1a2426;
		--ex-ink-mid: #40514f;
		--ex-ink-soft: #5e706e;
		--ex-rule: #d6cec0;
		--ex-rule-soft: #e4ddd1;
		--ex-mark: #9a5b18;
		--ex-mark-soft: #c4915a;

		--ex-font-display: 'Fraunces', Georgia, serif;
		--ex-font-body: 'Newsreader', Georgia, serif;
		--ex-font-mono: 'IBM Plex Mono', ui-monospace, Menlo, monospace;

		--ex-hub-width: 56rem;
		--ex-measure: 38rem;

		color-scheme: light;
	}

	:global(body) {
		margin: 0;
		background: var(--ex-paper);
		color: var(--ex-ink);
		-webkit-font-smoothing: antialiased;
	}
</style>

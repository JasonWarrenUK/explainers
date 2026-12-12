<script lang="ts">
	/*
	 * Any page here that is missing or fails: a mistyped explainer, a retired
	 * tag. It wears the hub's look and keeps the way back out, in the same
	 * words as the core site's own error page, so a wrong turn under
	 * /gallery/explainers/ still looks like Jason's site.
	 */
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import Trail from '$lib/components/shared/Trail.svelte';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{page.status} | Jason Warren</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="hub" id="main-content" tabindex="-1">
	<div class="hub-trail"><Trail /></div>
	<header class="hub-mast">
		<p class="hub-eyebrow">{page.status}</p>
		<h1 class="hub-title">
			{notFound ? 'There is nothing at this address.' : 'That did not go to plan.'}
		</h1>
		<p class="hub-standfirst">
			{#if notFound}
				No explainer, collection or tag lives here. It may have moved, or never existed.
			{:else}
				{page.error?.message ?? 'Something went wrong while building this page.'}
			{/if}
		</p>
	</header>
	<section class="hub-section">
		<a class="back" href="{base}/">See every explainer →</a>
	</section>
</main>

<style>
	.back {
		font-family: var(--ex-font-mono);
		font-size: 0.85rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--ex-mark);
		text-underline-offset: 0.25em;
	}
</style>

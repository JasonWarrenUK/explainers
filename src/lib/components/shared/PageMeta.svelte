<script lang="ts">
	/*
	 * One page's title, description, canonical URL and share card. Every page
	 * here is served to the public at Jason's core domain through its proxy,
	 * so the canonical and share URLs name that domain, never this
	 * deployment's own. The share picture is the core site's default card
	 * until the explainers have their own.
	 */
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { CORE_SITE_ORIGIN } from '$lib/navigation/core-site';

	interface Props {
		title: string;
		description: string;
	}

	let { title, description }: Props = $props();

	/* The path without any query: ?from= and filters are views of one page. */
	const url = $derived(`${CORE_SITE_ORIGIN}${page.url.pathname}`);
	const image = `${CORE_SITE_ORIGIN}/og/default.png`;
	const homePrefix = base;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content={page.url.pathname === `${homePrefix}/` ? 'website' : 'article'} />
	<meta property="og:site_name" content="Jason Warren" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

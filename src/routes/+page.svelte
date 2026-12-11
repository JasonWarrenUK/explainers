<script lang="ts">
	import { base } from '$app/paths';
	import { collections } from '$lib/data/collections';
	import { explainers, getAllTags, getExplainersByTag } from '$lib/data/explainers';

	const tags = getAllTags();
	const byTag = tags.map((tag) => ({ tag, items: getExplainersByTag(tag) }));
</script>

<svelte:head>
	<title>Explainers</title>
</svelte:head>

<main class="hub">
	<header class="hub-mast">
		<p class="hub-eyebrow">Everything I've made</p>
		<h1 class="hub-title">Explainers</h1>
	</header>

	<section class="hub-section" aria-labelledby="collections-heading">
		<div class="hub-section-head">
			<h2 id="collections-heading" class="hub-eyebrow">Collections</h2>
			<p class="hub-section-note">Curated sets, put together on purpose.</p>
		</div>
		<div class="collection-list">
			{#each collections as collection (collection.id)}
				<a class="collection-card" href="{base}/collection/{collection.id}">
					<p class="hub-eyebrow count">{collection.explainerIds.length} explainers</p>
					<h3 class="hub-entry-title">{collection.title}</h3>
					<p class="hub-entry-blurb">{collection.description}</p>
				</a>
			{/each}
		</div>
	</section>

	<section class="hub-section" aria-labelledby="tags-heading">
		<div class="hub-section-head">
			<h2 id="tags-heading" class="hub-eyebrow">Browse by tag</h2>
			<p class="hub-section-note">Computed groupings. Grows automatically as explainers are added.</p>
		</div>
		<ul class="tag-list">
			{#each byTag as { tag, items } (tag)}
				<li>
					<a class="tag-chip" href="{base}/tag/{tag}">
						<span class="tag-name">{tag}</span>
						<span class="tag-count">{items.length}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<section class="hub-section" aria-labelledby="all-heading">
		<div class="hub-section-head">
			<h2 id="all-heading" class="hub-eyebrow">All explainers</h2>
			<p class="hub-section-note">{explainers.length} so far</p>
		</div>
		<ul class="all-list">
			{#each explainers as e (e.id)}
				<li>
					<a href="{base}/explainer/{e.id}">
						<span class="entry">
							<span class="hub-entry-title">{e.title}</span>
							<span class="hub-entry-blurb">{e.blurb}</span>
						</span>
						<span class="tags-inline">{e.tags.join(' · ')}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>
</main>

<style>
	.collection-list {
		display: grid;
		gap: 1rem;
	}
	.collection-card {
		display: block;
		background: var(--ex-card);
		border: 1px solid var(--ex-rule);
		border-left: 3px solid var(--ex-mark);
		border-radius: 2px;
		padding: 1.5rem 1.75rem 1.6rem;
		text-decoration: none;
		color: inherit;
		transition: border-color 120ms ease;
	}
	.collection-card:hover {
		border-color: var(--ex-mark-soft);
		border-left-color: var(--ex-mark);
	}
	.collection-card .count {
		margin-bottom: 0.6rem;
		color: var(--ex-mark);
	}
	.collection-card .hub-entry-title {
		font-size: 1.9rem;
	}

	.tag-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.tag-chip {
		display: inline-flex;
		align-items: baseline;
		gap: 0.6rem;
		font-family: var(--ex-font-mono);
		font-size: 0.82rem;
		color: var(--ex-ink-mid);
		background: var(--ex-paper-deep);
		border: 1px solid transparent;
		border-radius: 2px;
		padding: 0.4rem 0.75rem;
		text-decoration: none;
		transition:
			border-color 120ms ease,
			color 120ms ease;
	}
	.tag-chip:hover {
		border-color: var(--ex-mark-soft);
		color: var(--ex-ink);
	}
	.tag-count {
		font-size: 0.72rem;
		color: var(--ex-mark);
	}

	.all-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.all-list li + li {
		border-top: 1px solid var(--ex-rule-soft);
	}
	.all-list a {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 2rem;
		padding: 1.25rem 0;
		text-decoration: none;
		color: inherit;
	}
	.entry {
		display: block;
	}
	.entry .hub-entry-title,
	.entry .hub-entry-blurb {
		display: block;
	}
	.entry .hub-entry-title {
		font-size: 1.35rem;
	}
	.entry .hub-entry-blurb {
		font-size: 1rem;
	}
	.tags-inline {
		flex: none;
		font-family: var(--ex-font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--ex-ink-soft);
		text-align: right;
	}

	@media (max-width: 40rem) {
		.all-list a {
			flex-direction: column;
			gap: 0.5rem;
		}
		.tags-inline {
			text-align: left;
		}
	}
</style>

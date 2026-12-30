<script lang="ts">
	/**
	 * One explainer on a hub listing, dressed in that explainer's livery.
	 *
	 * Collapsed (the default) it shows tags, title, strapline and two controls: "Expand"
	 * opens it to show the blurb, and "Read" goes straight to the explainer
	 * without opening anything. Read and the tags are real links in the
	 * server-rendered HTML, so the card works with no script, can be opened in
	 * a new tab and can be followed by a crawler.
	 *
	 * A link cannot sit inside a button, so the expand button is a sibling of
	 * the links, and its ::after is stretched over the whole card: clicking
	 * anywhere that is not a link still opens it, as the whole face used to.
	 * The links are lifted above that layer.
	 */
	import { base } from '$app/paths';
	import { tick } from 'svelte';
	import { slide } from 'svelte/transition';
	import { getLivery, liveryStyle } from '$lib/components/explainers/livery';
	import { explainerHref, type EntryRoute } from '$lib/navigation/entry-route';
	import type { ExplainerMeta } from '$lib/data/types';

	let {
		explainer,
		from,
		currentTag
	}: {
		explainer: ExplainerMeta;
		/** The hub this card sits on, when that hub is a route worth remembering. */
		from?: EntryRoute;
		/** On a tag page, that tag: printed, not linked, since it is this page. */
		currentTag?: string;
	} = $props();

	const livery = $derived(getLivery(explainer.id));
	let open = $state(false);
	let card: HTMLElement | undefined = $state();

	const reducedMotion = (): boolean =>
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* Slide is the only motion, and none at all under reduced motion. */
	function slideDuration(): number {
		if (typeof window === 'undefined') return 0;
		return reducedMotion() ? 0 : 200;
	}

	/*
	 * An opened card takes the whole row (hub.css), so it can drop below
	 * where it was clicked; bring it back into view.
	 */
	async function toggle(): Promise<void> {
		open = !open;
		if (!open) return;
		await tick();
		card?.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
	}

	const detailId = $derived(`explainer-card-${explainer.id}`);
	const titleId = $derived(`explainer-card-title-${explainer.id}`);
</script>

<article
	bind:this={card}
	class="card {livery.motif ? `card--${livery.motif}` : ''}"
	class:card--open={open}
	style={liveryStyle(explainer.id)}
	aria-labelledby={titleId}
>
	<div class="sheet">
		<ul class="tags" aria-label="Tags">
			{#each explainer.tags as tag (tag)}
				<li>
					{#if tag === currentTag}
						<span aria-current="page">{tag}</span>
					{:else}
						<a href="{base}/tag/{tag}">{tag}</a>
					{/if}
				</li>
			{/each}
		</ul>
		<h3 class="title" id={titleId}><span class="title-ink">{explainer.title}</span></h3>
		<p class="strapline">{explainer.strapline}</p>

		{#if open}
			<div class="detail" id={detailId} transition:slide={{ duration: slideDuration() }}>
				<p class="blurb">{explainer.blurb}</p>
			</div>
		{/if}

		<div class="actions">
			<button
				type="button"
				class="toggle"
				aria-expanded={open}
				aria-controls={detailId}
				aria-label="{open ? 'Hide' : 'Show'} what {explainer.title} is about"
				onclick={toggle}
			>
				{open ? 'Collapse −' : 'Expand +'}
			</button>
			<a class="go" href="{base}{explainerHref(explainer.id, from)}" aria-label="Read {explainer.title}">
				Read <span aria-hidden="true">→</span>
			</a>
		</div>
	</div>
</article>

<style>
	.card {
		position: relative;
		background: var(--livery-panel);
		color: var(--livery-ink);
		border: 1px solid var(--livery-rule);
		border-top: 3px solid var(--livery-accent);
		border-radius: 2px;
		transition:
			transform 160ms ease,
			box-shadow 160ms ease;
	}
	.card:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 18px -10px rgb(0 0 0 / 0.35);
	}

	.sheet {
		padding: 1.2rem 1.4rem 1.25rem;
	}

	/* The assessment sheet: a white page on graph paper. */
	.card--graph-paper {
		border-top-width: 1px;
		background:
			linear-gradient(var(--livery-grid-line) 1px, transparent 1px) 0 0 / 14px 14px,
			linear-gradient(90deg, var(--livery-grid-line) 1px, transparent 1px) 0 0 / 14px 14px,
			var(--livery-ground);
		padding: 0.75rem;
	}
	.card--graph-paper .sheet {
		background: var(--livery-panel);
		border: 1px solid var(--livery-rule);
	}

	/* The manuscript: an inset hairline frame, centred like a title page. */
	.card--frame {
		border-top-width: 1px;
		padding: 5px;
	}
	.card--frame .sheet {
		border: 1px solid var(--livery-rule);
		text-align: center;
	}

	/* The reconstructed form: an asterisk, because nobody wrote it down. */
	.card--asterisk .title-ink::before {
		content: '*';
		color: var(--livery-accent);
	}

	/* Two faces of one stone: a strip of the dark one down the edge. */
	.card--diptych {
		border-right: 0.9rem solid var(--livery-ink);
	}

	/* A crack through the clay. */
	.card--crack {
		background:
			linear-gradient(
				118deg,
				transparent calc(100% - 3.1rem),
				var(--livery-rule) calc(100% - 3.1rem) calc(100% - 3rem),
				transparent calc(100% - 3rem)
			),
			var(--livery-panel);
	}

	/* A register card, the template slot showing through. */
	.card--template {
		background:
			repeating-linear-gradient(transparent 0 1.6rem, var(--livery-grid-line) 1.6rem calc(1.6rem + 1px)),
			var(--livery-panel);
	}
	.card--template .title-ink::before {
		content: '{';
		color: var(--livery-accent);
	}
	.card--template .title-ink::after {
		content: '}';
		color: var(--livery-accent);
	}

	/* A form: the title sits on a comb of letter boxes. */
	.card--comb .title-ink {
		padding-bottom: 0.2em;
		background:
			linear-gradient(90deg, var(--livery-rule) 1.5px, transparent 1.5px) 0 100% / 0.9em 0.35em repeat-x,
			linear-gradient(var(--livery-rule), var(--livery-rule)) 0 100% / 100% 1.5px no-repeat;
	}

	/* A palimpsest: the scraped under-text, at right angles. */
	.card--ghost {
		position: relative;
		overflow: hidden;
	}
	.card--ghost::after {
		content: 'and his asherah · the one who rides on the clouds';
		position: absolute;
		top: 0.4rem;
		right: 0.5rem;
		bottom: 0.4rem;
		writing-mode: vertical-rl;
		font-family: var(--livery-body);
		font-style: italic;
		font-size: 0.85rem;
		color: var(--livery-accent);
		opacity: 0.22;
		overflow: hidden;
		pointer-events: none;
	}

	/* A punched card: the clipped corner. */
	.card--clipped {
		clip-path: polygon(1.1rem 0, 100% 0, 100% 100%, 0 100%, 0 1.1rem);
		border-top-width: 1px;
		background:
			linear-gradient(135deg, var(--livery-rule) 0.78rem, transparent 0.78rem),
			var(--livery-panel);
	}

	/* A verification stamp. */
	.card--stamp::after {
		content: 'Verified';
		position: absolute;
		bottom: 1.35rem;
		right: 7rem;
		transform: rotate(6deg);
		border: 3px double var(--livery-accent);
		color: var(--livery-accent);
		font-family: var(--livery-display);
		font-size: 0.6rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		padding: 0.15rem 0.4rem;
		opacity: 0.85;
		pointer-events: none;
	}

	/*
	 * Reach: its controls sit on a red frieze with parchment lettering, so the
	 * card's tags do too, run edge to edge across the head of the card.
	 */
	.card--frieze {
		border-top-width: 1px;
	}

	/* The four places, in the colours of their buttons on the title page. */
	.card--four-places {
		border-width: 0 0 0.6rem;
		border-style: solid;
		border-image: linear-gradient(
				90deg,
				#1f5135 25%,
				#7d2b22 25% 50%,
				#1f3f63 50% 75%,
				#0b5458 75%
			)
			1;
	}
	.sheet {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.45rem;
	}
	.card--frame .sheet {
		align-items: center;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		list-style: none;
		margin: 0;
		padding: 0;
		font-family: var(--livery-label);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--livery-ink-soft);
	}
	.tags li:not(:last-child)::after {
		content: '·';
		margin: 0 0.5em;
	}
	.tags a {
		position: relative;
		z-index: 1;
		color: inherit;
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 3px;
		transition: text-decoration-color 120ms ease;
	}
	.tags a:hover {
		text-decoration-color: currentColor;
	}
	.card--frieze .tags {
		align-self: stretch;
		margin: -1.2rem -1.4rem 0.35rem;
		padding: 0.55rem 1.4rem;
		background: var(--livery-accent);
		color: var(--livery-panel);
	}

	.title {
		margin: 0;
		font-family: var(--livery-display);
		font-style: var(--livery-display-style);
		font-weight: var(--livery-display-weight);
		letter-spacing: var(--livery-display-tracking);
		font-size: 1.7rem;
		line-height: 1.12;
	}
	/* Highlighter stroke across the lower half, where the explainer uses one. */
	.title-ink {
		background: linear-gradient(transparent 58%, var(--livery-highlight) 58%);
		box-decoration-break: clone;
		-webkit-box-decoration-break: clone;
	}

	.strapline {
		margin: 0;
		font-family: var(--livery-body);
		font-size: 0.98rem;
		line-height: 1.4;
		color: var(--livery-ink-soft);
	}

	/* Clear of the under-text down the edge, and of the comb under the title. */
	.card--ghost .strapline {
		padding-right: 1.75rem;
	}
	.card--comb .strapline {
		margin-top: 0.2rem;
	}

	/* Lifted over the toggle's layer so the blurb can be selected and copied. */
	.detail {
		position: relative;
		z-index: 1;
		align-self: stretch;
		padding-top: 0.75rem;
		margin-top: 0.3rem;
		border-top: 1px solid var(--livery-rule);
	}
	.card--graph-paper .detail {
		border-top-color: var(--livery-grid-line);
	}

	.blurb {
		font-family: var(--livery-body);
		font-size: 0.98rem;
		line-height: 1.55;
		color: var(--livery-ink-soft);
		margin: 0;
	}

	.actions {
		align-self: stretch;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 0.35rem;
	}

	.toggle {
		padding: 0.35rem 0;
		border: 0;
		background: none;
		font-family: var(--livery-label);
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--livery-accent);
		cursor: pointer;
	}
	/* The whole card opens it, as the whole face did before Read existed. */
	.toggle::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.go {
		position: relative;
		z-index: 1;
		flex: none;
		font-family: var(--livery-label);
		font-size: 0.74rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		text-decoration: none;
		color: var(--livery-panel);
		background: var(--livery-accent);
		border: 1px solid var(--livery-accent);
		border-radius: 2px;
		padding: 0.4rem 0.8rem;
		white-space: nowrap;
		transition:
			background 120ms ease,
			color 120ms ease;
	}
	.go:hover {
		background: var(--livery-panel);
		color: var(--livery-accent);
	}

	.toggle:focus-visible,
	.go:focus-visible,
	.tags a:focus-visible {
		outline: 2px solid var(--livery-accent);
		outline-offset: 4px;
	}

	/*
	 * Open across a whole row (hub.css), the card reads left to right:
	 * tags across the top, title and controls on the left, the blurb on the
	 * right behind a rule. Narrow grids keep the stacked card.
	 */
	@container explainer-grid (min-width: 42rem) {
		.card--open .sheet {
			display: grid;
			grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
			grid-template-rows: auto auto auto 1fr;
			grid-template-areas:
				'tags tags'
				'title detail'
				'strapline detail'
				'actions detail';
			column-gap: 1.75rem;
			row-gap: 0.45rem;
			align-items: start;
		}
		.card--open .tags {
			grid-area: tags;
		}
		.card--open .title {
			grid-area: title;
		}
		.card--open .strapline {
			grid-area: strapline;
		}
		.card--open .detail {
			grid-area: detail;
			align-self: stretch;
			margin-top: 0;
			padding: 0.1rem 0 0 1.75rem;
			border-top: 0;
			border-left: 1px solid var(--livery-rule);
		}
		.card--graph-paper.card--open .detail {
			border-left-color: var(--livery-grid-line);
		}
		.card--open .actions {
			grid-area: actions;
			align-self: end;
		}
		.card--frame.card--open .sheet {
			text-align: left;
		}
		/* Up into the tag row, clear of the blurb. */
		.card--stamp.card--open::after {
			top: 0.9rem;
			bottom: auto;
			right: 1rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.card {
			transition: none;
		}
		.card:hover {
			transform: none;
		}
	}
</style>

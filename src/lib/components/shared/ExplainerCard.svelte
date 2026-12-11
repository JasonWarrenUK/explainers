<script lang="ts">
	/**
	 * One explainer on a hub listing, dressed in that explainer's livery.
	 *
	 * Collapsed (the default) it shows tags and title, and the whole face is
	 * one button that opens it. Open, it adds the blurb and a link into the
	 * explainer. Same shape as the portfolio's project cards on jason-warren.
	 */
	import { base } from '$app/paths';
	import { slide } from 'svelte/transition';
	import { getLivery, liveryStyle } from '$lib/components/explainers/livery';
	import { explainerHref, type EntryRoute } from '$lib/navigation/entry-route';
	import type { ExplainerMeta } from '$lib/data/types';

	/** `from` is the hub this card sits on, when that hub is a route worth remembering. */
	let { explainer, from }: { explainer: ExplainerMeta; from?: EntryRoute } = $props();

	const livery = $derived(getLivery(explainer.id));
	let open = $state(false);

	/* Slide is the only motion, and none at all under reduced motion. */
	function slideDuration(): number {
		if (typeof window === 'undefined') return 0;
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200;
	}

	const detailId = $derived(`explainer-card-${explainer.id}`);
</script>

<article
	class="card {livery.motif ? `card--${livery.motif}` : ''}"
	class:card--open={open}
	style={liveryStyle(explainer.id)}
>
	<div class="sheet">
		<button
			type="button"
			class="face"
			aria-expanded={open}
			aria-controls={detailId}
			onclick={() => (open = !open)}
		>
			<span class="tags">{explainer.tags.join(' · ')}</span>
			<span class="title"><span class="title-ink">{explainer.title}</span></span>
			<span class="toggle" aria-hidden="true">{open ? 'Collapse −' : 'Expand +'}</span>
		</button>

		{#if open}
			<div class="detail" id={detailId} transition:slide={{ duration: slideDuration() }}>
				<p class="blurb">{explainer.blurb}</p>
				<a class="go" href="{base}{explainerHref(explainer.id, from)}" aria-label="Read {explainer.title}">
					Read the explainer <span aria-hidden="true">→</span>
				</a>
			</div>
		{/if}
	</div>
</article>

<style>
	.card {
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
	.card--frame .face {
		align-items: center;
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
	.card--stamp {
		position: relative;
	}
	.card--stamp::after {
		content: 'Verified';
		position: absolute;
		bottom: 1rem;
		right: 1rem;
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
	.card--frieze .tags {
		align-self: stretch;
		margin: -1.2rem -1.4rem 0.35rem;
		padding: 0.55rem 1.4rem;
		background: var(--livery-accent);
		color: var(--livery-panel);
	}

	.face {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.45rem;
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		text-align: inherit;
		cursor: pointer;
	}

	.tags {
		font-family: var(--livery-label);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--livery-ink-soft);
	}

	.title {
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

	.toggle {
		font-family: var(--livery-label);
		font-size: 0.66rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--livery-accent);
	}

	.detail {
		padding-top: 0.75rem;
		margin-top: 0.75rem;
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
		margin: 0 0 0.9rem;
	}

	.go {
		font-family: var(--livery-label);
		font-size: 0.74rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--livery-accent);
		text-decoration: underline;
		text-underline-offset: 4px;
		text-decoration-thickness: 1px;
		white-space: nowrap;
	}
	.go:hover {
		text-decoration-thickness: 2px;
	}

	.face:focus-visible,
	.go:focus-visible {
		outline: 2px solid var(--livery-accent);
		outline-offset: 4px;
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

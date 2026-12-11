<script lang="ts">
	/**
	 * The way forward at the foot of an explainer: what to read next, given
	 * how the reader arrived (forward.ts holds the table), plus the tags it
	 * shares with other explainers and the way to all of them.
	 *
	 * Dressed in the explainer's livery through the --livery-* properties the
	 * page wrapper sets, like the sticky nav at the top.
	 */
	import { base } from '$app/paths';
	import type { ForwardPlan } from '$lib/navigation/forward';

	let { plan }: { plan: ForwardPlan } = $props();
</script>

<nav class="read-on" aria-labelledby="read-on-heading">
	<div class="inner">
		<h2 class="heading" id="read-on-heading">
			{#if plan.ended}
				{plan.ended.label}.
				<a href="{base}{plan.ended.href}">{plan.ended.linkLabel}</a>
			{:else}
				Read on
			{/if}
		</h2>

		<ul class="next">
			{#each plan.next as link (link.href)}
				<li>
					<a href="{base}{link.href}">
						<span class="kicker">
							{link.kicker}{#if link.position}<span class="position">{` · ${link.position}`}</span>{/if}
						</span>
						<span class="title">{link.explainer.title} <span aria-hidden="true">→</span></span>
						<span class="blurb">{link.explainer.blurb}</span>
					</a>
				</li>
			{/each}
		</ul>

		<p class="more">
			{#if plan.sharedTags.length > 0}
				<span class="more-label">More on</span>
				{#each plan.sharedTags as tag (tag)}
					<a class="tag" href="{base}/tag/{tag}">{tag.replace(/-/g, ' ')}</a>
				{/each}
				<span class="sep" aria-hidden="true">/</span>
			{/if}
			<a href="{base}/">All explainers</a>
		</p>
	</div>
</nav>

<style>
	.read-on {
		background: var(--livery-panel);
		color: var(--livery-ink);
		border-top: 1px solid var(--livery-rule);
	}
	.inner {
		box-sizing: border-box;
		max-width: 46rem;
		margin: 0 auto;
		padding: 2.75rem 1.6rem 4rem;
	}

	.heading,
	.kicker,
	.more {
		font-family: var(--livery-label);
		font-size: 0.74rem;
		font-weight: 400;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--livery-ink-soft);
	}
	.heading {
		margin: 0 0 1.25rem;
	}
	.heading a {
		margin-left: 0.6em;
	}

	.next {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		gap: 0.75rem;
	}
	.next a {
		display: grid;
		gap: 0.35rem;
		padding: 1.1rem 1.25rem 1.2rem;
		border: 1px solid var(--livery-rule);
		border-left: 3px solid var(--livery-accent);
		border-radius: 2px;
		background: var(--livery-ground);
		color: inherit;
		text-decoration: none;
		transition: border-color 120ms ease;
	}
	.next a:hover {
		border-color: var(--livery-accent);
	}
	.kicker {
		color: var(--livery-accent);
	}
	.position {
		color: var(--livery-ink-soft);
	}
	.title {
		font-family: var(--livery-display);
		font-style: var(--livery-display-style);
		font-weight: var(--livery-display-weight);
		letter-spacing: var(--livery-display-tracking);
		font-size: 1.6rem;
		line-height: 1.15;
	}
	.blurb {
		font-family: var(--livery-body);
		font-size: 1rem;
		line-height: 1.55;
		color: var(--livery-ink-soft);
	}

	.more {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.4rem 1rem;
		margin: 1.75rem 0 0;
	}
	.more-label {
		margin-right: -0.25rem;
	}
	.more a,
	.heading a {
		color: var(--livery-accent);
		text-decoration: underline;
		text-underline-offset: 3px;
		text-decoration-thickness: 1px;
	}
	.more a:hover,
	.heading a:hover {
		text-decoration-thickness: 2px;
	}
	.sep {
		color: var(--livery-rule);
	}

	a:focus-visible {
		outline: 2px solid var(--livery-accent);
		outline-offset: 3px;
	}

	@media (prefers-reduced-motion: reduce) {
		.next a {
			transition: none;
		}
	}
</style>

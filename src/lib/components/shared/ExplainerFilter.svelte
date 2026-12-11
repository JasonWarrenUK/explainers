<script lang="ts">
	/**
	 * The index's filter menu, collapsed by default: the same rule as
	 * jason-warren's gallery (PR 61). A native <details>, so it works without
	 * script. It opens itself once on load if a filter is already active
	 * (someone followed a filtered link) and is left to the reader after that.
	 * The status line stays outside so the count is always visible.
	 *
	 * Two rows, like the games page's separate Players row: tags (any match)
	 * and a standalone switch (only explainers in no collection). The rows
	 * combine: a standalone explainer that also carries a selected tag.
	 *
	 * Counts come from facetCounts (tag-filter.ts): what each chip would show
	 * alongside the other row's selection. A chip that would show nothing is
	 * disabled unless it is already on, so it can always be switched off.
	 */
	import { onMount } from 'svelte';
	import type { TagCount } from '$lib/data/tag-filter';

	interface Props {
		tags: TagCount[];
		active: ReadonlySet<string>;
		ontoggle: (tag: string) => void;
		/** Show only explainers that belong to no collection. */
		standalone: boolean;
		standaloneCount: number;
		onstandalone: () => void;
		onclear: () => void;
		shown: number;
		total: number;
	}

	let {
		tags,
		active,
		ontoggle,
		standalone,
		standaloneCount,
		onstandalone,
		onclear,
		shown,
		total
	}: Props = $props();
	let open = $state(false);
	const activeCount = $derived(active.size + (standalone ? 1 : 0));

	onMount(() => {
		if (activeCount > 0) open = true;
	});
</script>

<div class="tag-filter" role="group" aria-label="Filter explainers">
	<details class="disclosure" bind:open>
		<summary>
			<span class="chevron" aria-hidden="true"></span>
			Filters
			{#if activeCount > 0}
				<span class="count">{activeCount} selected</span>
			{/if}
		</summary>
		<div class="row">
			<span class="row-label" aria-hidden="true">Tags</span>
			<ul class="chips" aria-label="Filter by tag">
			{#each tags as { tag, count } (tag)}
				<li>
					<button
						type="button"
						class="chip"
						aria-pressed={active.has(tag)}
						disabled={count === 0 && !active.has(tag)}
						onclick={() => ontoggle(tag)}
					>
						<span>{tag}</span>
						<span class="chip-count">{count}</span>
					</button>
				</li>
			{/each}
		</ul>
		</div>
		<div class="row">
			<span class="row-label" aria-hidden="true">Collections</span>
			<ul class="chips" aria-label="Filter by collection">
				<li>
					<button
						type="button"
						class="chip"
						aria-pressed={standalone}
						disabled={standaloneCount === 0 && !standalone}
						onclick={onstandalone}
					>
						<span>not in a collection</span>
						<span class="chip-count">{standaloneCount}</span>
					</button>
				</li>
			</ul>
		</div>
	</details>

	<p class="status" aria-live="polite">
		{#if activeCount === 0}
			All {total} explainers
		{:else}
			{shown} of {total}{#if standalone},
				not in a collection{/if}{#if active.size > 0},
				matching any selected tag{/if}
			<button type="button" class="clear" onclick={onclear}>Clear</button>
		{/if}
	</p>
</div>

<style>
	.tag-filter {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		margin-bottom: 1.5rem;
	}

	summary {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		font-family: var(--ex-font-mono);
		font-size: 0.74rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--ex-ink-mid);
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary:hover {
		color: var(--ex-mark);
	}
	summary:focus-visible {
		outline: 2px solid var(--ex-mark);
		outline-offset: 3px;
	}

	/* A triangle that turns from pointing right to pointing down. */
	.chevron {
		width: 0;
		height: 0;
		border-block: 0.32em solid transparent;
		border-inline-start: 0.48em solid currentColor;
		transition: transform 120ms ease;
	}
	.disclosure[open] .chevron {
		transform: rotate(90deg);
	}

	.count {
		color: var(--ex-mark);
	}

	.row {
		display: flex;
		align-items: baseline;
		gap: 1rem;
		padding-top: 0.9rem;
	}
	.row-label {
		flex: none;
		width: 6.5rem;
		font-family: var(--ex-font-mono);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--ex-ink-soft);
	}
	@media (max-width: 40rem) {
		.row {
			flex-direction: column;
			gap: 0.5rem;
		}
	}

	.chips {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.chip {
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
		cursor: pointer;
		transition:
			border-color 120ms ease,
			color 120ms ease;
	}
	.chip:hover:not(:disabled) {
		border-color: var(--ex-mark-soft);
		color: var(--ex-ink);
	}
	.chip[aria-pressed='true'] {
		background: var(--ex-ink);
		color: var(--ex-paper);
	}
	.chip[aria-pressed='true'] .chip-count {
		color: var(--ex-paper-deep);
	}
	.chip:disabled {
		cursor: default;
		color: var(--ex-ink-soft);
		background: none;
		border-color: var(--ex-rule-soft);
		text-decoration: line-through;
		text-decoration-color: var(--ex-rule);
	}
	.chip:disabled .chip-count {
		color: var(--ex-ink-soft);
	}
	.chip:focus-visible {
		outline: 2px solid var(--ex-mark);
		outline-offset: 2px;
	}
	.chip-count {
		font-size: 0.72rem;
		color: var(--ex-mark);
	}

	.status {
		margin: 0;
		font-style: italic;
		font-size: 0.95rem;
		color: var(--ex-ink-soft);
	}

	.clear {
		margin-left: 0.6rem;
		font: inherit;
		font-style: normal;
		color: var(--ex-mark);
		background: none;
		border: 0;
		padding: 0;
		text-decoration: underline;
		text-underline-offset: 3px;
		cursor: pointer;
	}
	.clear:focus-visible {
		outline: 2px solid var(--ex-mark);
		outline-offset: 2px;
	}

	@media (prefers-reduced-motion: reduce) {
		.chevron {
			transition: none;
		}
	}
</style>

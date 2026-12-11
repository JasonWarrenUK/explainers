<script lang="ts">
	/**
	 * "Filter by tag", collapsed by default: the same rule as jason-warren's
	 * gallery (PR 61). A native <details>, so it works without script. It opens
	 * itself once on load if a filter is already active (someone followed a
	 * filtered link) and is left to the reader after that. The status line
	 * stays outside so the count is always visible.
	 */
	import { onMount } from 'svelte';
	import type { TagCount } from '$lib/data/tag-filter';

	interface Props {
		tags: TagCount[];
		active: ReadonlySet<string>;
		ontoggle: (tag: string) => void;
		onclear: () => void;
		shown: number;
		total: number;
	}

	let { tags, active, ontoggle, onclear, shown, total }: Props = $props();
	let open = $state(false);

	onMount(() => {
		if (active.size > 0) open = true;
	});
</script>

<div class="tag-filter" role="group" aria-label="Filter by tag">
	<details class="disclosure" bind:open>
		<summary>
			<span class="chevron" aria-hidden="true"></span>
			Filter by tag
			{#if active.size > 0}
				<span class="count">{active.size} selected</span>
			{/if}
		</summary>
		<ul class="chips">
			{#each tags as { tag, count } (tag)}
				<li>
					<button
						type="button"
						class="chip"
						aria-pressed={active.has(tag)}
						onclick={() => ontoggle(tag)}
					>
						<span>{tag}</span>
						<span class="chip-count">{count}</span>
					</button>
				</li>
			{/each}
		</ul>
	</details>

	<p class="status" aria-live="polite">
		{#if active.size === 0}
			All {total} explainers
		{:else}
			{shown} of {total}, matching any selected tag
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

	.chips {
		list-style: none;
		margin: 0;
		padding: 0.9rem 0 0;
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
	.chip:hover {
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

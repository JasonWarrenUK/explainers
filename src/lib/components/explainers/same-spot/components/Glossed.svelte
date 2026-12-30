<script lang="ts">
	/** A paragraph whose hard words open their own meaning, in the sentence, when pressed. */
	import type { Segment } from '../gloss';

	let { segments }: { segments: Segment[] } = $props();

	let open: Record<string, boolean> = $state({});
</script>

<p>
	{#each segments as segment, index (index)}{#if segment.kind === 'text'}{segment.text}{:else}<button
				type="button"
				aria-expanded={open[segment.text] ?? false}
				onclick={() => (open[segment.text] = !open[segment.text])}>{segment.text}</button
			>{#if open[segment.text]}<span class="meaning">{` (${segment.meaning})`}</span>{/if}{/if}{/each}
</p>

<style>
	p {
		margin: 0 0 0.8em;
	}
	button {
		display: inline;
		margin: -9px 0;
		padding: 9px 0;
		font: inherit;
		text-decoration: underline dotted 2px;
		text-underline-offset: 4px;
	}
	.meaning {
		color: var(--place-text);
	}
</style>

<script lang="ts">
	/** All four places in the same year. Choosing one goes there. */
	import { placeIds, places } from '../data/places';
	import type { PlaceId } from '../data/types';
	import { drawScene } from '../scenes';
	import { stopAt } from '../timeline';

	let { year, onopen }: { year: number; onopen: (place: PlaceId) => void } = $props();
</script>

<div class="grid">
	{#each placeIds as id (id)}
		{@const stop = stopAt(id, year)}
		<button type="button" onclick={() => onopen(id)}>
			<svg viewBox="0 0 400 250" aria-hidden="true">
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html drawScene(id, stop.stage)}
			</svg>
			<b>{places[id].name} <small>{stop.years}</small></b>
			<span>{stop.since}</span>
		</button>
	{/each}
</div>

<style>
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
	}
	button {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border-radius: 3px;
		background: var(--same-spot-paper);
		color: var(--same-spot-ink);
		text-align: left;
	}
	svg {
		display: block;
		width: 100%;
	}
	b {
		padding: 7px 9px 0;
	}
	small {
		font-size: 14px;
		font-weight: 400;
		white-space: nowrap;
	}
	span {
		padding: 1px 9px 9px;
		font-size: 15px;
		font-weight: 400;
		line-height: 1.25;
	}
	@media (min-width: 900px) {
		.grid {
			gap: 14px;
		}
		b {
			padding: 12px 16px 0;
			font-size: 18px;
		}
		span {
			padding: 2px 16px 14px;
			font-size: 17px;
			line-height: 1.35;
		}
	}
</style>

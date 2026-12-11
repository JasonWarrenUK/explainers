<script lang="ts">
	import type { PathLeg } from "../routing/dijkstra";
	import { SEA_MODES, PACE } from "../data/travellers";
	import { NODE_LABEL } from "../data/node-label";
	import { formatKm, formatDays } from "../format";

	interface Props {
		legs: PathLeg[];
	}

	let { legs }: Props = $props();
</script>

<ol>
	{#each legs as leg, i (i)}
		<li>
			<span class="route-mode" style:color={SEA_MODES.has(leg.m) ? "var(--reach-sea-leg)" : "var(--reach-ochre)"}>{PACE[leg.m].label}</span>
			: {NODE_LABEL[leg.from] || leg.from} to {NODE_LABEL[leg.to] || leg.to}, {formatKm(leg.km)}, {formatDays(leg.days - leg.wait)}
			{#if leg.wait > 0}, after about {leg.wait} days waiting for a ship{/if}
		</li>
	{/each}
</ol>

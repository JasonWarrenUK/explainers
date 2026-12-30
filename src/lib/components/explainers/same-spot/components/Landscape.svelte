<!--
	@component
	One place, kept on the page while the date changes, so that only what is
	different moves. Buildings and trees come up out of the ground and go back into
	it, people and fields fade, and smoke arrives after the chimneys.
-->
<script lang="ts">
	import { cubicInOut, cubicOut } from 'svelte/easing';
	import type { TransitionConfig } from 'svelte/transition';
	import type { PlaceId } from '../data/types';
	import { drawParts, mirrored, reflections, type Layer, type Part } from '../scenes';

	let {
		place,
		stage,
		label,
		pace
	}: {
		place: PlaceId;
		stage: number;
		label: string;
		/** `build` shows the change happening, `swap` is a quick fade and `cut` is instant. */
		pace: 'build' | 'swap' | 'cut';
	} = $props();

	const uid = $props.id();
	const parts = $derived(drawParts(place, stage));
	const ids = $derived(new Set(parts.map(({ id }) => id)));
	const on = (...layers: Layer[]): Part[] => parts.filter(({ layer }) => layers.includes(layer));
	const water = $derived(on('water'));
	const reflection = $derived(reflections[place]);

	/* What was here at the last date, read as the next one arrives. */
	let earlier = new Set<string>();
	$effect(() => {
		earlier = ids;
	});

	const SWEEP = 500;
	const SWAP = 280;

	/** How far down a thing has to go to be out of sight. */
	function depthOf(node: SVGGraphicsElement, ground: number): number {
		return Math.max(0, ground + 6 - node.getBBox().y);
	}

	function arrive(node: SVGGraphicsElement, part: Part): TransitionConfig {
		if (pace === 'cut') return { duration: 0 };
		if (pace === 'swap') return { duration: SWAP, css: (t) => `opacity: ${t}` };
		const isNew = !earlier.has(part.id);
		const delay = (part.x / 400) * SWEEP;
		if (part.layer === 'smoke') return { delay: 800 + delay / 2, duration: 600, css: (t) => `opacity: ${t}` };
		if (!isNew) return { duration: 600, css: (t) => `opacity: ${t}` };
		if (part.ground === undefined) return { delay, duration: 500, css: (t) => `opacity: ${t}` };
		const depth = depthOf(node, part.ground);
		return { delay, duration: 900, easing: cubicOut, css: (_t, u) => `transform: translateY(${u * depth}px)` };
	}

	function leave(node: SVGGraphicsElement, part: Part): TransitionConfig {
		if (pace === 'cut') return { duration: 0 };
		/* Stays solid until whatever replaces it has mostly faded in on top. */
		const linger = (t: number): string => `opacity: ${Math.min(1, t * 2)}`;
		if (pace === 'swap') return { duration: SWAP, css: linger };
		if (ids.has(part.id)) return { duration: part.layer === 'smoke' ? 1400 : 700, css: linger };
		const delay = (part.x / 400) * SWEEP * 0.6;
		if (part.ground === undefined) return { delay, duration: 400, css: (t) => `opacity: ${t}` };
		const depth = depthOf(node, part.ground);
		return { delay, duration: 700, easing: cubicInOut, css: (_t, u) => `transform: translateY(${u * depth}px)` };
	}
</script>

{#snippet drawn(shown: Part[])}
	{#each shown as part (part.id + part.art)}
		<g clip-path={part.ground === undefined ? undefined : `url(#${uid}-ground-${part.id})`}>
			{#if part.ground !== undefined}
				<clipPath id="{uid}-ground-{part.id}">
					<rect x="-500" y="-700" width="1400" height={part.ground + 706} />
				</clipPath>
			{/if}
			<g in:arrive={part} out:leave={part}>
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html part.art}
			</g>
		</g>
	{/each}
{/snippet}

<svg viewBox="0 0 400 250" role="img" aria-label={label}>
	{@render drawn(on('sky'))}
	<g id="{uid}-land">{@render drawn(on('land'))}</g>
	{@render drawn(on('smoke'))}
	{@render drawn(on('haze'))}
	{@render drawn(water.slice(0, 1))}
	{#if reflection}
		<clipPath id="{uid}-water"><rect x="-10" y={reflection.shore} width="420" height="70" /></clipPath>
		<g clip-path="url(#{uid}-water)" opacity={reflection.opacity}>
			<use href="#{uid}-land" transform={mirrored(reflection)} />
		</g>
	{/if}
	{@render drawn(water.slice(1))}
	{@render drawn(on('near'))}
</svg>

<style>
	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}
</style>

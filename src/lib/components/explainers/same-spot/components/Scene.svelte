<script lang="ts">
	/**
	 * The picture: one place at one date, with a numbered pin on each thing
	 * worth noticing. Tap a pin to zoom to it; swipe to move through time.
	 */
	import { fade } from 'svelte/transition';
	import { prefersReducedMotion } from 'svelte/motion';
	import type { Snippet } from 'svelte';
	import { places } from '../data/places';
	import type { PlaceId, Stop } from '../data/types';
	import Landscape from './Landscape.svelte';

	let {
		place,
		stop,
		before,
		zoomed,
		numbered,
		still,
		onzoom,
		onswipe,
		children
	}: {
		place: PlaceId;
		stop: Stop;
		/** The stop to show in place of this one, while comparing. */
		before: Stop | null;
		/** Which mark is zoomed in on. */
		zoomed: number | null;
		/** Whether the pins show. One that is zoomed in on always does. */
		numbered: boolean;
		/** Change picture without any movement, while the timeline is being dragged. */
		still: boolean;
		onzoom: (mark: number | null) => void;
		onswipe: (direction: -1 | 1) => void;
		children: Snippet;
	} = $props();

	const ZOOM = 2.5;

	const pictured = $derived(before ?? stop);
	const instant = $derived(still || prefersReducedMotion.current);

	/* Flicking back to compare is a quick swap. Only moving through time is acted out. */
	let lastStop = '';
	const pace = $derived(instant ? 'cut' : before || stop.id === lastStop ? 'swap' : 'build');
	$effect(() => {
		lastStop = stop.id;
	});

	/* Percentages of the view, so the camera needs no measuring. */
	const camera = $derived.by(() => {
		if (zoomed === null) return { x: 0, y: 0, scale: 1 };
		const mark = stop.marks[zoomed];
		const within = (offset: number): number => Math.max(100 - 100 * ZOOM, Math.min(0, offset));
		return {
			x: within(50 - (ZOOM * mark.x) / 4),
			y: within(58 - (ZOOM * mark.y) / 2.5),
			scale: ZOOM
		};
	});
	const pinPosition = (x: number, y: number): string =>
		`left: ${camera.x + (camera.scale * x) / 4}%; top: ${camera.y + (camera.scale * y) / 2.5}%`;

	function hold(_node: Element, options: { duration: number }) {
		return { duration: options.duration, css: () => 'z-index: 0' };
	}

	let view: HTMLElement | undefined = $state();
	let pressedAt: { x: number; y: number } | null = null;

	/*
	 * Pins are close together on a phone, so a tap goes to the nearest rather
	 * than whichever happens to be on top. They are still buttons, for the
	 * keyboard and for screen readers.
	 */
	function nearestMark(x: number, y: number): number | null {
		if (!view) return null;
		const box = view.getBoundingClientRect();
		let nearest: number | null = null;
		let distance = 30;
		stop.marks.forEach((mark, index) => {
			const away = Math.hypot(
				box.left + (mark.x / 400) * box.width - x,
				box.top + (mark.y / 250) * box.height + (mark.below ? 14 : -14) - y
			);
			if (away < distance) [nearest, distance] = [index, away];
		});
		return nearest;
	}

	function press(event: PointerEvent): void {
		if ((event.target as Element).closest('[data-over-picture]')) return;
		pressedAt = { x: event.clientX, y: event.clientY };
	}

	function release(event: PointerEvent): void {
		if (!pressedAt) return;
		const across = event.clientX - pressedAt.x;
		const down = event.clientY - pressedAt.y;
		pressedAt = null;
		if (Math.abs(across) > 36 && Math.abs(across) > Math.abs(down)) return onswipe(across < 0 ? 1 : -1);
		if (before || Math.hypot(across, down) > 12) return;
		if (zoomed !== null) return onzoom(null);
		if (!numbered) return;
		const mark = nearestMark(event.clientX, event.clientY);
		if (mark !== null) onzoom(mark);
	}
</script>

<svelte:window onpointerup={release} onpointercancel={() => (pressedAt = null)} />

<!-- Touch and mouse shortcuts only: the pins and the timeline do the same jobs from the keyboard. -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="stage" class:comparing={before !== null} class:zoomed={zoomed !== null} onpointerdown={press}>
	<div class="view" bind:this={view}>
		<div class="camera" style:transform="translate({camera.x}%, {camera.y}%) scale({camera.scale})">
			<!-- A drag starts from a clean picture, without the last change still finishing. -->
			{#key `${place} ${still}`}
				<div class="picture" in:fade={{ duration: instant ? 0 : 450 }} out:hold={{ duration: instant ? 0 : 450 }}>
					<Landscape
						{place}
						stage={pictured.stage}
						{pace}
						label="{places[place].name}, {pictured.years}. {pictured.title}. {pictured.since}"
					/>
				</div>
			{/key}
		</div>
		{#if !before}
			{#key stop.id}
				<div class="pins" class:arriving={!still}>
					{#each stop.marks as mark, index (index)}
						{#if zoomed === null ? numbered : zoomed === index}
							<button
								type="button"
								class:below={mark.below}
								style={pinPosition(mark.x, mark.y)}
								aria-label="{index + 1}: {mark.text} {zoomed === index ? 'Zoom out' : 'Zoom in'}"
								onclick={() => onzoom(zoomed === index ? null : index)}
							>
								<i class="pin-number {mark.status}">{index + 1}</i>
							</button>
						{/if}
					{/each}
				</div>
			{/key}
		{/if}
	</div>
	{@render children()}
	{#if zoomed !== null}
		<button type="button" class="zoom-out" data-over-picture onclick={() => onzoom(null)}>Zoom out</button>
	{/if}
</div>

<style>
	.stage {
		position: relative;
		overflow: hidden;
		padding-top: 22px;
		/* Sideways is ours, for moving through time; the page keeps up and down. */
		touch-action: pan-y pinch-zoom;
		user-select: none;
		-webkit-user-select: none;
	}
	.stage.comparing::after {
		content: '';
		position: absolute;
		inset: 0;
		border: 4px solid var(--same-spot-black);
		pointer-events: none;
	}
	.view {
		position: relative;
		width: 100%;
		aspect-ratio: 400 / 250;
	}
	.camera {
		position: absolute;
		inset: 0;
		transform-origin: 0 0;
		transition: transform 0.55s cubic-bezier(0.3, 0.7, 0.2, 1);
	}
	.picture {
		position: absolute;
		inset: 0;
		z-index: 1;
	}

	.pins {
		position: absolute;
		inset: 0;
		z-index: 2;
		pointer-events: none;
	}
	.pins button {
		position: absolute;
		width: 44px;
		height: 44px;
		margin: -34px 0 0 -22px;
		display: grid;
		place-items: start center;
	}
	/* The stick, and the dot on the thing itself. */
	.pins button::before,
	.pins button::after {
		content: '';
		position: absolute;
		left: 50%;
	}
	.pins button::before {
		top: 20px;
		width: 2px;
		height: 14px;
		margin-left: -1px;
		background: var(--same-spot-black);
	}
	.pins button::after {
		top: 31px;
		width: 7px;
		height: 7px;
		margin-left: -3.5px;
		box-sizing: border-box;
		border: 2px solid var(--same-spot-black);
		border-radius: 50%;
		background: var(--same-spot-white);
	}
	.pins .below {
		margin-top: -6px;
		padding-top: 20px;
	}
	.pins .below::before {
		top: 8px;
	}
	.pins .below::after {
		top: 1px;
	}
	.arriving .new,
	.arriving .changed,
	.arriving .gone {
		animation: same-spot-arrive 0.7s 0.35s ease-out;
	}
	@keyframes -global-same-spot-arrive {
		40% {
			transform: scale(1.6);
		}
	}

	.zoom-out {
		position: absolute;
		left: 16px;
		bottom: 8px;
		z-index: 3;
		min-height: 44px;
		padding: 10px 12px;
		border-radius: 3px;
		background: var(--same-spot-black);
		color: var(--same-spot-white);
	}

	@media (min-width: 900px), (orientation: landscape) and (min-width: 640px) {
		.stage {
			flex: 1 1 0;
			display: flex;
			flex-direction: column;
			justify-content: flex-end;
			padding-top: 0;
		}
		.view {
			flex: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.camera {
			transition: none;
		}
		.arriving i {
			animation: none !important;
		}
	}
</style>

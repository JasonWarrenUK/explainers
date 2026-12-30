<script lang="ts">
	/** The timeline under the picture: drag it, step along it or use the arrow keys. */
	import { places } from '../data/places';
	import { eraBands, indexAt, stopAt, yearLabels, yearsFor, type View } from '../timeline';

	let {
		view,
		year,
		dragging = $bindable(false),
		onstep
	}: {
		view: View;
		year: number;
		dragging?: boolean;
		onstep: (index: number) => void;
	} = $props();

	let width = $state(480);
	let strip: HTMLElement | undefined = $state();

	const years = $derived(yearsFor(view));
	const index = $derived(indexAt(years, year));
	const last = $derived(years.length - 1);
	const stop = $derived(view === 'all' ? null : stopAt(view, year));
	const bands = $derived(eraBands(years));
	const labels = $derived(yearLabels(years, width));
	const isTurningPoint = (i: number): boolean =>
		view !== 'all' && places[view].stops[i].turningPoint !== undefined;
	const centreOf = (i: number): number => ((i + 0.5) / years.length) * 100;

	/** Follows the finger, without leaving the strip or the screen. */
	const bubbleLeft = $derived(
		Math.max(-40, Math.min(width - 170, (centreOf(index) / 100) * width - 105))
	);

	function scrub(event: PointerEvent): void {
		if (!strip) return;
		const box = strip.getBoundingClientRect();
		const under = Math.floor(((event.clientX - box.left) / box.width) * years.length);
		const next = Math.max(0, Math.min(last, under));
		if (next !== index) onstep(next);
	}

	function startDrag(event: PointerEvent): void {
		dragging = true;
		strip?.setPointerCapture(event.pointerId);
		scrub(event);
	}

	/* The page handles left and right wherever the focus is. */
	function jump(event: KeyboardEvent): void {
		if (event.key !== 'Home' && event.key !== 'End') return;
		event.preventDefault();
		onstep(event.key === 'Home' ? 0 : last);
	}
</script>

<div class="time">
	<button
		type="button"
		class="step"
		aria-label="Previous date"
		disabled={index === 0}
		onclick={() => onstep(index - 1)}
	>
		<svg viewBox="0 0 14 22" aria-hidden="true"><path d="M11 2L3 11l8 9" /></svg>
	</button>

	<div
		class="strip"
		class:dragging
		role="slider"
		tabindex="0"
		aria-label="Time"
		aria-valuemin={0}
		aria-valuemax={last}
		aria-valuenow={index}
		aria-valuetext={stop ? `${year}, ${stop.title}` : String(year)}
		bind:this={strip}
		bind:clientWidth={width}
		onpointerdown={startDrag}
		onpointermove={(event) => dragging && scrub(event)}
		onpointerup={() => (dragging = false)}
		onpointercancel={() => (dragging = false)}
		onkeydown={jump}
	>
		{#each bands as band (band.name)}
			<b style:left="{band.start * 100}%" style:width="{band.width * 100}%">
				{band.width * width > band.name.length * 7 + 10 ? band.name : ''}
			</b>
		{/each}
		<div class="line"></div>
		{#each years as stopYear, i (stopYear)}
			<span class={isTurningPoint(i) ? 'turning-point' : 'tick'} style:left="{centreOf(i)}%"></span>
		{/each}
		{#each labels as label (label.year)}
			<span class="year" class:first={label.at === 0} class:last={label.at === 1} style:left="{label.at * 100}%">
				{label.year}
			</span>
		{/each}
		<div class="thumb" style:left="{centreOf(index)}%"></div>
		{#if dragging}
			<div class="bubble" style:left="{bubbleLeft}px">
				<strong>{stop?.years ?? year}</strong>
				{stop?.title ?? stopAt('village', year).reign}
			</div>
		{/if}
	</div>

	<button
		type="button"
		class="step"
		aria-label="Next date"
		disabled={index === last}
		onclick={() => onstep(index + 1)}
	>
		<svg viewBox="0 0 14 22" aria-hidden="true"><path d="M3 2l8 9-8 9" /></svg>
	</button>
</div>

<style>
	.time {
		position: relative;
		z-index: 4;
		display: grid;
		grid-template-columns: 44px minmax(0, 1fr) 44px;
		align-items: center;
		padding: 7px 2px 4px;
		background: var(--place);
		color: var(--same-spot-white);
		transition: background 0.4s;
	}
	.step {
		height: 44px;
		display: grid;
		place-items: center;
	}
	.step:disabled {
		opacity: 0.3;
		cursor: default;
	}
	.step svg {
		width: 14px;
		height: 22px;
		fill: none;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.strip {
		position: relative;
		height: 56px;
		margin: 0 6px;
		cursor: pointer;
		touch-action: pan-y;
		user-select: none;
		-webkit-user-select: none;
	}
	.strip:focus-visible {
		outline-offset: 2px;
	}
	.strip b {
		position: absolute;
		top: 0;
		height: 19px;
		box-sizing: border-box;
		overflow: hidden;
		padding-left: 5px;
		border-left: 2px solid currentColor;
		font-size: 14px;
		font-weight: 600;
		line-height: 17px;
		white-space: nowrap;
	}
	.line {
		position: absolute;
		inset: 28px 0 auto;
		height: 2px;
		background: currentColor;
		opacity: 0.55;
	}
	.tick,
	.turning-point {
		position: absolute;
		top: 24px;
		width: 2px;
		height: 10px;
		margin-left: -1px;
		background: currentColor;
	}
	.turning-point {
		width: 10px;
		margin-left: -5px;
		background: var(--same-spot-key);
		transform: rotate(45deg);
	}
	.year {
		position: absolute;
		top: 41px;
		transform: translateX(-50%);
		font-size: 13px;
		line-height: 15px;
	}
	.year.first {
		transform: none;
	}
	.year.last {
		transform: translateX(-100%);
	}
	.thumb {
		position: absolute;
		top: 18px;
		width: 22px;
		height: 22px;
		margin-left: -11px;
		box-sizing: border-box;
		border: 5px solid var(--place);
		border-radius: 50%;
		background: var(--same-spot-white);
		box-shadow: 0 0 0 3px var(--same-spot-white);
		transition: left 0.3s;
	}
	.dragging .thumb {
		transition: none;
	}
	.bubble {
		position: absolute;
		bottom: 62px;
		width: 210px;
		box-sizing: border-box;
		padding: 6px 11px;
		border-radius: 3px;
		background: var(--same-spot-white);
		color: var(--same-spot-black);
		box-shadow: 0 0 0 2px var(--same-spot-black);
		font-size: 15px;
		line-height: 1.25;
	}
	.bubble strong {
		display: block;
		font: 700 22px/1.2 var(--same-spot-display);
	}
	@media (prefers-reduced-motion: reduce) {
		.time,
		.thumb {
			transition: none;
		}
	}
</style>

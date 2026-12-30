<script lang="ts">
	/**
	 * The way in: one place's picture cut into five dates, and the four places
	 * to choose from. Pointing at a place, or tabbing to it, cuts its picture.
	 */
	import { prefersReducedMotion } from 'svelte/motion';
	import { placeIds, places } from '../data/places';
	import type { PlaceId } from '../data/types';
	import { drawCutOut, SKY } from '../scenes';
	import { FIRST_YEAR, stopAt, type View } from '../timeline';

	let {
		year,
		initialPlace,
		onopen,
		onreset
	}: {
		/** The date a place will open at: 1485 unless the reader has already been in. */
		year: number;
		initialPlace: PlaceId;
		onopen: (view: View) => void;
		onreset: () => void;
	} = $props();

	// svelte-ignore state_referenced_locally
	let shown: PlaceId = $state(initialPlace);

	/* A guess for the server; the browser measures. */
	let width = $state(1280);
	let height = $state(540);
	let titleHeight = $state(110);

	const SLICES = 5;
	const portrait = $derived(width / height < 1.35);

	/* The part of the 400 by 250 picture that fills this box. */
	const crop = $derived.by(() => {
		const w = portrait ? Math.min(400, Math.max(270, (width / height) * 300)) : 400;
		const h = (height / width) * w;
		const x = Math.max(0, Math.min(400 - w, places[shown].titleCentre - w / 2));
		const bottom = h > 232 ? 250 : Math.max(places[shown].titleGround, h + 14);
		return { x, y: bottom - h, w, h };
	});
	const sliceWidth = $derived(crop.w / SLICES);
	const pictures = $derived(
		places[shown].titleYears.map((sliceYear) => ({
			year: sliceYear,
			art: drawCutOut(shown, stopAt(shown, sliceYear).stage, portrait)
		}))
	);
	const slices = $derived(pictures.map((picture, index) => ({ ...picture, x: crop.x + index * sliceWidth })));
	const dividerTop = $derived(crop.y + ((titleHeight + 10) * crop.h) / height);

	const duration = $derived(prefersReducedMotion.current ? 0 : 1100);

	/** Uncovers the new picture one date at a time. */
	function cutAcross(_node: Element, options: { duration: number }) {
		return {
			duration: options.duration,
			css: (t: number) => `clip-path: inset(0 ${100 - Math.ceil(t * SLICES) * (100 / SLICES)}% 0 0)`
		};
	}
	/** Keeps the old picture underneath until it is covered. */
	function hold(_node: Element, options: { duration: number }) {
		return { duration: options.duration, css: () => '' };
	}
</script>

<section class="card">
	<div class="sky" bind:clientWidth={width} bind:clientHeight={height}>
		{#key shown}
			<svg
				viewBox="{crop.x} {crop.y} {crop.w} {crop.h}"
				aria-hidden="true"
				in:cutAcross={{ duration }}
				out:hold={{ duration }}
			>
				<rect x={crop.x} y={crop.y - 5} width={crop.w} height={crop.h + 10} fill="var(--same-spot-key)" />
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html SKY}
				{#each slices as slice, index (index)}
					<clipPath id="same-spot-slice-{shown}-{index}">
						<rect x={slice.x} y={crop.y - 5} width={sliceWidth + 0.2} height={crop.h + 10} />
					</clipPath>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					<g clip-path="url(#same-spot-slice-{shown}-{index})">{@html slice.art}</g>
				{/each}
				{#each slices.slice(1) as slice (slice.year)}
					<path
						d="M{slice.x} {dividerTop}V260"
						stroke="var(--same-spot-white)"
						stroke-width={(2 * crop.w) / width}
					/>
				{/each}
			</svg>
		{/key}
		<h1 bind:clientHeight={titleHeight}><span>Same Spot,</span> <span>Different World</span></h1>
	</div>

	<div class="years" aria-hidden="true">
		{#each slices as slice (slice.year)}<span>{slice.year}</span>{/each}
	</div>

	<div class="places" role="group" aria-label="Choose a place">
		{#each placeIds as id (id)}
			<button
				type="button"
				class="place-{id}"
				class:shown={shown === id}
				onclick={() => onopen(id)}
				onfocus={() => (shown = id)}
				onpointerenter={(event) => {
					if (event.pointerType !== 'touch') shown = id;
				}}
			>
				<span class="label">
					<b>{id === 'village' ? 'An English village' : places[id].name}</b>
					{places[id].line}
				</span>
				<svg viewBox="0 0 14 22" aria-hidden="true"><path d="M3 2l8 9-8 9" /></svg>
			</button>
		{/each}
	</div>

	<div class="about">
		{#if year !== FIRST_YEAR}
			<p class="held">
				Each place will open in {year}.
				<button type="button" class="link" onclick={onreset}>Start from {FIRST_YEAR}</button>
			</p>
		{/if}
		<p>
			In 1485 a day’s work bought an English labourer more food than it would for most of the next three
			hundred years. By 1838 his descendants had chimneys, beds, cotton clothes and tea. Which of them was
			better off?
		</p>
		<p>
			The village and the families are invented, based on evidence about real ones. Every picture has the
			same light and weather: nine o’clock on a fine morning at the start of August. The Barbados pages are
			largely about slavery, and they include violence.
		</p>
		<button type="button" class="link" onclick={() => onopen('all')}>See all four at once</button>
	</div>
</section>

<style>
	.card {
		min-height: calc(100svh - var(--nav-height));
		display: grid;
		/* Tall enough on a phone that the rooftops stay under the title. */
		grid-template-rows: minmax(min(92vw, 420px, 56svh), 1fr) auto auto auto;
	}
	.sky {
		position: relative;
		overflow: hidden;
		background: var(--same-spot-key);
	}
	.sky svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	h1 {
		position: relative;
		z-index: 1;
		padding: 18px 16px 0;
		font-size: clamp(30px, min(11vw, 15vh), 112px);
		line-height: 1.02;
		letter-spacing: -0.015em;
		white-space: nowrap;
		color: var(--same-spot-black);
		pointer-events: none;
	}
	h1 span {
		display: block;
	}

	.years {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		background: var(--same-spot-black);
		color: var(--same-spot-white);
		font-size: 15px;
		font-weight: 600;
		line-height: 28px;
		text-align: center;
	}

	.places {
		display: grid;
	}
	.places button {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 14px;
		align-items: center;
		gap: 12px;
		min-height: 58px;
		padding: 7px 16px 8px;
		background: var(--place);
		color: var(--same-spot-white);
		font-size: 15px;
		font-weight: 400;
		line-height: 1.25;
		text-align: left;
	}
	.places b {
		display: block;
		font: 700 21px/1.2 var(--same-spot-display);
	}
	.places .shown {
		box-shadow: inset 7px 0 0 var(--same-spot-key);
	}
	.places button:focus-visible {
		outline-color: var(--same-spot-white);
	}
	.places svg {
		width: 12px;
		height: 20px;
		fill: none;
		stroke: currentColor;
		stroke-width: 3;
		stroke-linecap: round;
		stroke-linejoin: round;
		transition: transform 0.2s;
	}
	.places button:hover svg {
		transform: translateX(3px);
	}

	.about {
		max-width: calc(64ch + 32px);
		padding: 14px 16px 10px;
	}
	.about p {
		margin: 0 0 0.6em;
	}
	.link {
		min-height: 44px;
		font-size: 17px;
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	@media (min-width: 900px) and (min-height: 560px) {
		.card {
			grid-template-rows: minmax(240px, 1fr) auto auto auto;
		}
		h1 {
			padding: 26px 34px 0;
			font-size: min(6.5vw, 13vh);
		}
		h1 span {
			display: inline;
		}
		.years {
			font-size: 17px;
			line-height: 32px;
		}
		.places {
			grid-template-columns: repeat(4, 1fr);
		}
		.places button {
			min-height: 96px;
			padding: 14px 22px 16px 34px;
			font-size: 17px;
		}
		.places button + button {
			padding-left: 24px;
		}
		.places b {
			margin-bottom: 4px;
			font-size: 26px;
		}
		.places .shown {
			box-shadow: inset 0 7px 0 var(--same-spot-key);
		}
		.about {
			display: grid;
			grid-template-columns: 1fr 1fr auto;
			gap: 0 2.5rem;
			align-items: start;
			max-width: none;
			padding: 18px 34px;
		}
		.about p {
			margin: 0;
			max-width: 52ch;
		}
		.about .held {
			grid-column: 1 / -1;
			margin-bottom: 0.6em;
		}
		.about > .link {
			min-height: 0;
			padding: 2px 0;
			white-space: nowrap;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.places svg {
			transition: none;
		}
	}
</style>

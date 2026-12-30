<script lang="ts">
	/**
	 * Same Spot, Different World: four places, each seen from one fixed spot at
	 * every date that changed it. A title page, then a picture with a timeline
	 * under it and words beside it, then the arguments it all leads to.
	 */
	import { onMount, tick } from 'svelte';
	import { pushState, replaceState } from '$app/navigation';
	import { prefersReducedMotion } from 'svelte/motion';
	import './styles/tokens.css';
	import BigQuestions from './components/BigQuestions.svelte';
	import DateSheet, { type Choice } from './components/DateSheet.svelte';
	import FourUp from './components/FourUp.svelte';
	import Materials from './components/Materials.svelte';
	import Scene from './components/Scene.svelte';
	import TimeStrip from './components/TimeStrip.svelte';
	import TitleCard from './components/TitleCard.svelte';
	import Words from './components/Words.svelte';
	import { placeIds, places, reignLabel } from './data/places';
	import type { PlaceId } from './data/types';
	import { formatHash, parseHash } from './hash-state';
	import type { WordsTab } from './search';
	import { FIRST_YEAR, indexAt, stopAt, stopIndexAt, yearsFor, type View } from './timeline';

	const PLAY_INTERVAL = 3000;

	let onTitle = $state(true);
	let view = $state<View>('village');
	let year = $state(FIRST_YEAR);
	let tab = $state<WordsTab>('view');
	let zoomed: number | null = $state(null);
	let comparing = $state(false);
	/** Off leaves the picture on its own. It stays off from date to date and place to place. */
	let numbered = $state(true);
	let cameFrom: { place: PlaceId; year: number } | null = $state(null);
	let dragging = $state(false);
	let playing = $state(false);
	/** The one-line key to the timeline goes once the reader has moved along it. */
	let showKey = $state(true);

	const place = $derived(view === 'all' ? null : view);
	const stop = $derived(place ? stopAt(place, year) : null);
	const before = $derived(
		comparing && place ? (places[place].stops[stopIndexAt(place, year) - 1] ?? null) : null
	);
	const years = $derived(yearsFor(view));
	const index = $derived(indexAt(years, year));
	const spoken = $derived(
		playing || dragging || onTitle
			? ''
			: place && stop
				? `${places[place].name}, ${stop.years}. ${stop.since}`
				: String(year)
	);

	let root: HTMLElement | undefined = $state();
	let explorer: HTMLElement | undefined = $state();
	let picture: HTMLElement | undefined = $state();
	let heading: HTMLElement | undefined = $state();
	let sheet: DateSheet | undefined = $state();
	let navHeight = $state(44);
	let headerHeight = $state(52);

	/** True when the words sit beside the picture; false when they scroll under it. */
	const sideBySide = (): boolean =>
		window.matchMedia('(min-width: 900px), (orientation: landscape) and (min-width: 640px)').matches;

	/** How far down the window the pinned parts of the page reach. */
	function pinnedTo(): number {
		if (sideBySide()) return navHeight + headerHeight;
		return navHeight + (picture?.offsetHeight ?? 0);
	}

	/** After a change of stop, back to the start of the words if they had scrolled past. */
	async function showStart(): Promise<void> {
		await tick();
		if (!explorer) return;
		const top = explorer.getBoundingClientRect().top + window.scrollY - navHeight;
		/* The extra pixel takes the last of the header with it at fractional heights. */
		const start = sideBySide() || view === 'all' ? top : Math.ceil(top + headerHeight) + 1;
		if (window.scrollY > start) window.scrollTo({ top: start, behavior: 'instant' });
	}

	/** Moves something out from behind the pinned parts, or up from below the window. */
	async function uncover(selector: string): Promise<void> {
		await tick();
		const box = explorer?.querySelector(selector)?.getBoundingClientRect();
		if (!box) return;
		const overshoot =
			box.top < pinnedTo()
				? box.top - pinnedTo()
				: Math.max(0, Math.min(box.bottom - window.innerHeight, box.top - pinnedTo()));
		if (overshoot !== 0) window.scrollBy({ top: overshoot, behavior: 'instant' });
	}

	/*
	 * The address keeps the place and year. Changing place is a step the back
	 * button undoes; moving through time within one is not, or a drag along the
	 * timeline would bury the way out.
	 */
	function record(mode: 'push' | 'replace'): void {
		const hash = formatHash({ view, year });
		if (window.location.hash === hash) return;
		try {
			(mode === 'push' ? pushState : replaceState)(hash, {});
		} catch {
			/* The router is still starting: the page works, the address catches up on the next move. */
		}
	}

	function followAddress(): void {
		const linked = parseHash(window.location.hash);
		if (linked) {
			stopPlaying();
			({ view, year } = linked);
			onTitle = false;
			settle();
		} else if (window.location.hash === '') {
			stopPlaying();
			onTitle = true;
		}
	}
	onMount(followAddress);

	/** Whatever was being looked at closely belongs to the stop just left. */
	function settle(): void {
		zoomed = null;
		comparing = false;
	}

	function step(to: number): void {
		const next = Math.max(0, Math.min(years.length - 1, to));
		showKey = false;
		cameFrom = null;
		if (next === index && years[next] === year) return;
		year = years[next];
		settle();
		record('replace');
		if (!dragging) void showStart();
	}

	function goTo(next: View): void {
		stopPlaying();
		cameFrom = null;
		onTitle = false;
		view = next;
		settle();
		record('push');
		void showStart();
	}

	async function open(next: View): Promise<void> {
		goTo(next);
		await tick();
		window.scrollTo({ top: 0, behavior: 'instant' });
		heading?.focus({ preventScroll: true });
	}

	async function cross(to: PlaceId, at = year, from: typeof cameFrom = null): Promise<void> {
		year = at;
		goTo(to);
		cameFrom = from;
		await tick();
		heading?.focus({ preventScroll: true });
	}

	function backToTitle(): void {
		stopPlaying();
		onTitle = true;
		settle();
		try {
			pushState(window.location.pathname + window.location.search, {});
		} catch {
			/* As in record(). */
		}
		window.scrollTo({ top: 0, behavior: 'instant' });
	}

	function chooseTab(next: WordsTab): void {
		stopPlaying();
		tab = next;
		zoomed = null;
		void uncover('[role="tablist"]');
	}

	function zoom(mark: number | null): void {
		stopPlaying();
		comparing = false;
		zoomed = mark;
		if (mark === null) return;
		tab = 'view';
		void uncover(`[data-mark="${mark}"]`);
	}

	/** Playing carries on: watching the picture change is what this is for. */
	function toggleNumbers(): void {
		numbered = !numbered;
		if (!numbered) zoomed = null;
	}

	function chooseDate(choice: Choice): void {
		year = choice.year;
		if (choice.tab) tab = choice.tab;
		goTo(choice.place ?? view);
	}

	async function next(): Promise<void> {
		stopPlaying();
		step(index + 1);
		await tick();
		heading?.focus({ preventScroll: true });
	}

	function openQuestion(id: 'better-off' | 'what-is-real'): void {
		stopPlaying();
		const question = root?.querySelector<HTMLDetailsElement>(`#${id}`);
		if (!question) return;
		question.open = true;
		/* The first question sits right under the section's own heading. */
		const target = id === 'better-off' ? question.closest('section') : question;
		target?.scrollIntoView({ behavior: prefersReducedMotion.current ? 'auto' : 'smooth' });
		question.querySelector('summary')?.focus({ preventScroll: true });
	}

	/** To the whole list, with nothing opened: only a link that asks a question opens its answer. */
	function goToQuestions(): void {
		stopPlaying();
		const title = root?.querySelector<HTMLElement>('#big-questions-title');
		title?.closest('section')?.scrollIntoView({ behavior: prefersReducedMotion.current ? 'auto' : 'smooth' });
		title?.focus({ preventScroll: true });
	}

	/* Playing: a stop every few seconds until the end, or until anything else is touched. */
	$effect(() => {
		if (!playing) return;
		const timer = setInterval(() => {
			if (index >= years.length - 1) playing = false;
			else step(index + 1);
		}, PLAY_INTERVAL);
		return () => clearInterval(timer);
	});
	function stopPlaying(): void {
		playing = false;
	}
	function togglePlay(): void {
		if (playing) return stopPlaying();
		step(index === years.length - 1 ? 0 : index + 1);
		playing = true;
	}

	function useKeys(event: KeyboardEvent): void {
		if (onTitle || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
		if (document.querySelector('dialog[open]')) return;
		if (event.key === 'Escape' && zoomed !== null) return zoom(null);
		const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
		if (!by) return;
		event.preventDefault();
		stopPlaying();
		step(index + by);
	}

	/* The site's nav is pinned above this page and its height depends on the route in. */
	onMount(() => {
		const nav = document.querySelector<HTMLElement>('.explainer-nav');
		if (!nav) return;
		const observer = new ResizeObserver(() => (navHeight = nav.offsetHeight));
		observer.observe(nav);
		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap"
	/>
</svelte:head>

<svelte:window onkeydown={useKeys} onpopstate={followAddress} onhashchange={followAddress} />

<div
	class="same-spot place-{view}"
	style:--nav-height="{navHeight}px"
	style:--header-height="{headerHeight}px"
	bind:this={root}
>
	<Materials />
	{#if onTitle}
		<TitleCard
			{year}
			initialPlace={place && (place !== 'village' || year !== FIRST_YEAR) ? place : 'manchester'}
			onopen={open}
			onreset={() => (year = FIRST_YEAR)}
		/>
	{:else}
		<div class="explorer" class:all-four={view === 'all'} bind:this={explorer}>
			<header bind:offsetHeight={headerHeight}>
				<h1>
					<button type="button" aria-label="Same Spot, Different World. Back to the title page" onclick={backToTitle}>
						Same Spot, Different World
					</button>
				</h1>
				<button type="button" class="to-questions" onclick={goToQuestions}>
					Big questions
				</button>
				<nav aria-label="Place">
					{#each [...placeIds, 'all'] as const as id (id)}
						<button type="button" aria-pressed={view === id} onclick={() => goTo(id)}>
							{#if id === 'all'}
								All four
							{:else if id === 'village'}
								<span class="wide-name">{places[id].name}</span><span class="narrow-name">Village</span>
							{:else}
								{places[id].name}
							{/if}
						</button>
					{/each}
				</nav>
			</header>

			{#snippet plate()}
				<button
					type="button"
					class="plate"
					class:comparing
					data-over-picture
					aria-haspopup="dialog"
					aria-label="{before?.years ?? stop?.years ?? year}. Choose another date"
					onclick={() => {
						stopPlaying();
						sheet?.open();
					}}
				>
					<b>{before ? 'Before: ' : ''}{before?.years ?? stop?.years ?? year}</b>
					<span>
						{#if place && stop}
							{reignLabel(place, before ?? stop)}
							{#if !before && year !== stop.from}<br />Your date: {year}{/if}
						{:else}
							In England: {stopAt('village', year).reign}
						{/if}
					</span>
				</button>
				<button
					type="button"
					class="play"
					data-over-picture
					aria-label={playing ? 'Pause' : 'Play through time'}
					onclick={togglePlay}
				>
					<svg viewBox="0 0 18 18" aria-hidden="true">
						<path d={playing ? 'M3 1h4v16H3zM11 1h4v16h-4z' : 'M3 1l13 8-13 8z'} />
					</svg>
				</button>
			{/snippet}

			{#if place && stop}
				<section class="picture" aria-label="Scene" bind:this={picture}>
					<Scene
						{place}
						{stop}
						{before}
						{zoomed}
						{numbered}
						still={dragging}
						onzoom={zoom}
						onswipe={(direction) => {
							stopPlaying();
							step(index + direction);
						}}
					>
						{@render plate()}
						<!-- Comparing hides the numbers anyway. -->
						{#if !before}
							<button
								type="button"
								class="numbers"
								data-over-picture
								aria-label="{numbered ? 'Hide' : 'Show'} numbers on the picture"
								onclick={toggleNumbers}
							>
								<svg viewBox="0 0 24 24" aria-hidden="true">
									<circle cx="12" cy="12" r="9.5" />
									<path d="M9.6 9.4L12.6 7.4V16.6" />
									{#if numbered}<path class="gap" d="M3 21L21 3" /><path d="M3 21L21 3" />{/if}
								</svg>
								<span aria-hidden="true">{numbered ? 'Hide' : 'Show'} numbers</span>
							</button>
						{/if}
					</Scene>
					<TimeStrip
						{view}
						{year}
						bind:dragging
						onstep={(to) => {
							stopPlaying();
							step(to);
						}}
					/>
				</section>
				<Words
					{place}
					{year}
					{tab}
					{zoomed}
					{comparing}
					{cameFrom}
					{showKey}
					bind:heading
					ontab={chooseTab}
					onzoom={zoom}
					oncompare={() => {
						stopPlaying();
						zoomed = null;
						comparing = !comparing;
					}}
					oncross={(to) => cross(to, year, { place, year })}
					onback={() => cameFrom && cross(cameFrom.place, cameFrom.year)}
					onnext={next}
					onquestion={openQuestion}
				/>
			{:else}
				<section class="four" aria-label="All four places">
					<div class="four-head">{@render plate()}</div>
					<FourUp {year} onopen={open} />
				</section>
				<div class="four-time">
					<TimeStrip
						{view}
						{year}
						bind:dragging
						onstep={(to) => {
							stopPlaying();
							step(to);
						}}
					/>
				</div>
			{/if}
		</div>
		<DateSheet bind:this={sheet} {view} {year} onchoose={chooseDate} />
	{/if}

	<BigQuestions />
	<p class="spoken" aria-live="polite">{spoken}</p>
</div>

<style>
	.same-spot {
		position: relative;
		background: var(--same-spot-paper);
		color: var(--same-spot-ink);
		font: 17px/1.5 var(--same-spot-body);
	}

	/* The place in view, or on a button for one, sets the colour of everything inside it. */
	.same-spot :global(.place-village),
	.place-village {
		--place: var(--same-spot-village);
		--place-text: var(--same-spot-village-text);
	}
	.same-spot :global(.place-manchester),
	.place-manchester {
		--place: var(--same-spot-manchester);
		--place-text: var(--same-spot-manchester-text);
	}
	.same-spot :global(.place-boston),
	.place-boston {
		--place: var(--same-spot-boston);
		--place-text: var(--same-spot-boston-text);
	}
	.same-spot :global(.place-barbados),
	.place-barbados {
		--place: var(--same-spot-barbados);
		--place-text: var(--same-spot-barbados-text);
	}
	.place-all {
		--place: var(--same-spot-all);
		--place-text: var(--same-spot-all-text);
	}

	/* :where keeps these two below each component's own styles. */
	:global(:where(.same-spot) :is(h1, h2, h3, h4)) {
		margin: 0;
		font-family: var(--same-spot-display);
		line-height: 1.2;
		text-wrap: balance;
	}
	:global(:where(.same-spot) button) {
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: 600 16px/1.2 var(--same-spot-body);
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
	}
	.same-spot :global(:focus-visible) {
		outline: 3px solid var(--same-spot-key);
		outline-offset: -3px;
	}
	.same-spot :global(.pin-number) {
		position: relative;
		z-index: 1;
		box-sizing: border-box;
		width: 24px;
		height: 24px;
		display: grid;
		place-items: center;
		border: 2px solid var(--same-spot-black);
		border-radius: 50%;
		background: var(--same-spot-key);
		color: var(--same-spot-black);
		font: 700 14px/1 var(--same-spot-body);
	}
	.same-spot :global(.pin-number.still) {
		background: var(--same-spot-white);
	}
	.same-spot :global(.pin-number.changed) {
		background: linear-gradient(90deg, var(--same-spot-key) 50%, var(--same-spot-white) 50%);
	}
	.same-spot :global(.pin-number.gone) {
		border-color: var(--same-spot-white);
		outline: 1.5px solid var(--same-spot-black);
		background: var(--same-spot-black);
		color: var(--same-spot-white);
	}

	header {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		background: var(--place);
		color: var(--same-spot-white);
		transition: background 0.4s;
	}
	h1 {
		align-self: center;
		padding-left: 16px;
	}
	h1 button {
		min-height: 44px;
		font: 700 17px/1.2 var(--same-spot-display);
		white-space: nowrap;
	}
	.to-questions {
		min-height: 44px;
		padding: 0 16px;
		font-size: 15px;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	nav {
		grid-column: 1 / -1;
		display: flex;
	}
	nav button {
		flex: 1 1 auto;
		min-height: 44px;
		padding: 0 6px;
		border-block: 4px solid transparent;
	}
	nav button[aria-pressed='true'] {
		border-bottom-color: currentColor;
		font-weight: 700;
	}
	.narrow-name {
		display: none;
	}

	.picture {
		position: sticky;
		top: var(--nav-height);
		z-index: 3;
	}
	.plate {
		position: absolute;
		left: 16px;
		top: 8px;
		z-index: 3;
		max-width: calc(100% - 140px);
		min-height: 44px;
		padding: 6px 11px 7px;
		border-radius: 3px;
		background: var(--same-spot-white);
		color: var(--same-spot-black);
		text-align: left;
	}
	.plate b {
		display: block;
		font: 700 20px/1.2 var(--same-spot-display);
		white-space: nowrap;
	}
	.plate b::after {
		content: '';
		display: inline-block;
		margin: 0 0 4px 9px;
		border: 5px solid transparent;
		border-top-color: currentColor;
		border-bottom: 0;
	}
	.plate span {
		display: block;
		margin-top: 2px;
		font-size: 14px;
		font-weight: 400;
		line-height: 1.25;
	}
	.plate.comparing {
		background: var(--same-spot-black);
		color: var(--same-spot-white);
	}
	.play {
		position: absolute;
		right: 16px;
		top: 8px;
		z-index: 3;
		width: 44px;
		height: 44px;
		display: grid;
		place-items: center;
		border-radius: 3px;
		background: var(--same-spot-white);
		color: var(--same-spot-black);
	}
	.play svg {
		width: 18px;
		height: 18px;
		fill: currentColor;
	}

	.numbers {
		position: absolute;
		right: 68px;
		top: 8px;
		z-index: 3;
		min-width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		border-radius: 3px;
		background: var(--same-spot-white);
		color: var(--same-spot-black);
	}
	.numbers svg {
		width: 24px;
		height: 24px;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
	}
	.numbers .gap {
		stroke: var(--same-spot-white);
		stroke-width: 5;
	}
	.numbers span {
		display: none;
	}

	.four {
		padding: 8px;
		background: var(--place);
	}
	.four-head {
		display: flex;
		align-items: start;
		justify-content: space-between;
		margin-bottom: 8px;
	}
	.four-head > button {
		position: static;
	}
	.four-time {
		position: sticky;
		bottom: 0;
		z-index: 3;
	}

	.spoken {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: 0;
		overflow: hidden;
		clip-path: inset(50%);
	}

	@media (max-width: 420px) {
		nav button {
			padding: 0 3px;
			font-size: 15px;
		}
	}
	@media (max-width: 389px) {
		.wide-name {
			display: none;
		}
		.narrow-name {
			display: inline;
		}
		h1 button {
			font-size: 16px;
		}
		.to-questions {
			padding: 0 12px 0 6px;
		}
	}
	@media (max-width: 340px) {
		nav button {
			font-size: 14px;
		}
		h1 {
			padding-left: 12px;
		}
		h1 button {
			font-size: 14px;
		}
	}

	/* Picture on the left and pinned; words on the right, scrolling with the page. */
	@media (min-width: 900px), (orientation: landscape) and (min-width: 640px) {
		.explorer:not(.all-four) {
			--picture-height: calc(100svh - var(--nav-height) - var(--header-height));
			display: grid;
			grid-template-columns:
				min(calc((var(--picture-height) - 67px) * 1.6), 68vw)
				minmax(0, 1fr);
			align-items: start;
		}
		header {
			position: sticky;
			top: var(--nav-height);
			z-index: 5;
			grid-column: 1 / -1;
			grid-template-columns: auto minmax(0, 1fr) auto;
			align-items: center;
		}
		nav {
			grid-column: 2;
			grid-row: 1;
			justify-content: center;
		}
		nav button {
			flex: 0 1 auto;
			padding: 0 14px;
		}
		.to-questions {
			grid-column: 3;
		}
		.picture {
			top: calc(var(--nav-height) + var(--header-height));
			height: var(--picture-height);
			display: flex;
			flex-direction: column;
		}
		.four {
			padding: 14px max(14px, calc((100% - 1180px) / 2)) 18px;
		}
		.four-head {
			margin-bottom: 14px;
		}
	}
	@media (min-width: 1100px) and (min-height: 640px) {
		h1 button {
			font-size: 21px;
		}
		.numbers {
			padding: 0 14px 0 11px;
		}
		.numbers span {
			display: inline;
		}
		.plate b {
			font-size: 26px;
		}
		.plate span {
			font-size: 16px;
		}
		.same-spot :global(.pins .pin-number) {
			width: 28px;
			height: 28px;
			font-size: 16px;
		}
	}
	@media (max-width: 760px) and (orientation: landscape) {
		h1 {
			display: none;
		}
		nav {
			grid-column: 1 / 3;
		}
	}
	@media (max-width: 960px) and (max-height: 480px) and (orientation: landscape) {
		h1 button {
			font-size: 15px;
		}
		nav button {
			padding: 0 8px;
		}
		.plate {
			top: 4px;
			left: 8px;
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 2px 10px;
		}
		.plate.comparing span {
			display: none;
		}
		.play {
			top: 4px;
			right: 8px;
		}
		.numbers {
			top: 4px;
			right: 60px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		header {
			transition: none;
		}
	}
</style>

<script lang="ts">
	/** Every date in this place, and a search across all four. */
	import { tick } from 'svelte';
	import { places } from '../data/places';
	import type { PlaceId } from '../data/types';
	import { search, type WordsTab } from '../search';
	import { indexAt, stopAt, stopIndexAt, turningPointName, yearsFor, type View } from '../timeline';

	export interface Choice {
		year: number;
		place?: PlaceId;
		tab?: WordsTab;
	}

	let { view, year, onchoose }: { view: View; year: number; onchoose: (choice: Choice) => void } =
		$props();

	let dialog: HTMLDialogElement | undefined = $state();
	let query = $state('');

	const searching = $derived(query.trim().length > 1);
	const results = $derived(search(query));
	const years = $derived(yearsFor(view));
	const currentYear = $derived(years[indexAt(years, year)]);

	export async function open(): Promise<void> {
		query = '';
		dialog?.showModal();
		await tick();
		const current = dialog?.querySelector<HTMLElement>('[aria-current]');
		current?.scrollIntoView({ block: 'center' });
		current?.focus({ preventScroll: true });
	}

	function choose(choice: Choice): void {
		dialog?.close();
		onchoose(choice);
	}
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="same-spot-dates"
	onclick={(event) => event.target === dialog && dialog?.close()}
>
	<div class="sheet">
		<header>
			<h2 id="same-spot-dates">{view === 'all' ? 'Choose a date' : `${places[view].name}: all dates`}</h2>
			<button type="button" onclick={() => dialog?.close()}>Close</button>
		</header>
		<div class="find">
			<input
				type="search"
				autocomplete="off"
				aria-label="Find a person, event or date in any place"
				placeholder="Find a person, event or date"
				bind:value={query}
			/>
		</div>
		<div class="list">
			{#if searching}
				{#each results as { place, stop, tab, excerpt } (stop.id)}
					<button type="button" onclick={() => choose({ year: stop.from, place, tab })}>
						<b>{stop.years}</b>
						<span>
							<small>{places[place].name}</small>
							<strong>{stop.title}</strong>
							<small>
								{#if excerpt}{excerpt.before}<mark>{excerpt.match}</mark>{excerpt.after}{:else}{stop.events ??
										stop.reign}{/if}
							</small>
						</span>
					</button>
				{:else}
					<p>Nothing found. Try one word, such as plague, tea or railway.</p>
				{/each}
			{:else if view === 'all'}
				{#each years as choice (choice)}
					<button
						type="button"
						aria-current={choice === currentYear ? 'true' : undefined}
						onclick={() => choose({ year: choice })}
					>
						<b>{choice}</b>
						<span><small>In England: {stopAt('village', choice).reign}</small></span>
					</button>
				{/each}
			{:else}
				{#each places[view].stops as stop, index (stop.id)}
					<button
						type="button"
						aria-current={index === stopIndexAt(view, year) ? 'true' : undefined}
						onclick={() => choose({ year: stop.from })}
					>
						<b>{stop.years}</b>
						<span>
							<strong>{stop.title}</strong>
							{#if stop.turningPoint}
								<em>Turning point: {turningPointName(stop.turningPoint.title)}</em>
							{/if}
							<small>{stop.events ?? stop.reign}</small>
						</span>
					</button>
				{/each}
			{/if}
		</div>
	</div>
</dialog>

<style>
	dialog {
		width: 100%;
		max-width: 100%;
		height: 100%;
		max-height: 100%;
		margin: 0;
		padding: 0;
		border: 0;
		background: var(--same-spot-paper);
		color: var(--same-spot-ink);
	}
	dialog::backdrop {
		background: rgb(0 0 0 / 0.6);
	}
	.sheet {
		height: 100%;
		display: grid;
		grid-template-rows: auto auto minmax(0, 1fr);
	}
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-left: 16px;
		background: var(--place);
		color: var(--same-spot-white);
	}
	h2 {
		font-size: 20px;
	}
	header button {
		min-height: 48px;
		padding: 0 16px;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.find {
		padding: 12px 16px;
		border-bottom: 1px solid var(--same-spot-line);
	}
	input {
		box-sizing: border-box;
		width: 100%;
		min-height: 48px;
		padding: 0 12px;
		border: 2px solid var(--place-text);
		border-radius: 3px;
		background: var(--same-spot-paper);
		color: var(--same-spot-ink);
		font: 17px var(--same-spot-body);
	}
	.list {
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 8px 16px 40px;
	}
	.list button {
		display: grid;
		grid-template-columns: 92px minmax(0, 1fr);
		gap: 12px;
		width: 100%;
		min-height: 48px;
		padding: 11px 0;
		border-bottom: 1px solid var(--same-spot-line);
		font-weight: 400;
		text-align: left;
	}
	.list b {
		font-family: var(--same-spot-display);
		white-space: nowrap;
	}
	.list strong,
	.list small,
	.list em {
		display: block;
	}
	.list small {
		font-size: 15px;
		color: var(--same-spot-ink-soft);
	}
	.list em {
		font-size: 15px;
		font-style: normal;
		font-weight: 600;
		color: var(--place-text);
	}
	.list em::before {
		content: '';
		display: inline-block;
		width: 9px;
		height: 9px;
		margin: 0 10px 0 3px;
		outline: 1px solid var(--same-spot-black);
		background: var(--same-spot-key);
		transform: rotate(45deg);
	}
	mark {
		background: none;
		color: var(--place-text);
		font-weight: 700;
	}
	[aria-current] {
		background: var(--same-spot-pressed);
		box-shadow:
			-16px 0 0 var(--same-spot-pressed),
			16px 0 0 var(--same-spot-pressed);
	}
	@media (min-width: 900px), (orientation: landscape) and (min-width: 640px) {
		dialog {
			width: min(720px, 92vw);
			height: min(86vh, 900px);
			margin: auto;
		}
	}
</style>

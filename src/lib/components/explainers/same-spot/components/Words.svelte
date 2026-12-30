<script lang="ts">
	/** Everything said about the stop in the picture, on four tabs. */
	import { familyNote, places } from '../data/places';
	import type { MarkStatus, PlaceId } from '../data/types';
	import { gloss } from '../gloss';
	import type { WordsTab } from '../search';
	import { stopAt, stopIndexAt, turningPointName } from '../timeline';
	import Glossed from './Glossed.svelte';

	let {
		place,
		year,
		tab,
		zoomed,
		comparing,
		cameFrom,
		showKey,
		heading = $bindable(),
		ontab,
		onzoom,
		oncompare,
		oncross,
		onback,
		onnext,
		onquestion
	}: {
		place: PlaceId;
		year: number;
		tab: WordsTab;
		zoomed: number | null;
		comparing: boolean;
		/** Where a crossing link was followed from, for the way back. */
		cameFrom: { place: PlaceId; year: number } | null;
		showKey: boolean;
		heading?: HTMLElement;
		ontab: (tab: WordsTab) => void;
		onzoom: (mark: number | null) => void;
		oncompare: () => void;
		oncross: (place: PlaceId) => void;
		onback: () => void;
		onnext: () => void;
		onquestion: (id: 'better-off' | 'what-is-real') => void;
	} = $props();

	const TABS: { id: WordsTab; label: string }[] = [
		{ id: 'view', label: 'What you see' },
		{ id: 'family', label: 'One family' },
		{ id: 'wider', label: 'Wider picture' },
		{ id: 'why', label: 'Why' }
	];
	const STATUS: Record<MarkStatus, string> = {
		new: 'New',
		changed: 'Changed',
		gone: 'Gone',
		still: 'Still here'
	};

	const index = $derived(stopIndexAt(place, year));
	const stop = $derived(places[place].stops[index]);
	const previous = $derived(places[place].stops[index - 1]);
	const next = $derived(places[place].stops[index + 1]);
	const note = $derived(familyNote(place, stop));

	const view = $derived(gloss(stop.view, place));
	const why = $derived(
		gloss([...(stop.turningPoint ? [stop.turningPoint.text] : []), stop.rule], place)
	);

	let tabButtons: HTMLButtonElement[] = $state([]);

	function moveTab(event: KeyboardEvent): void {
		const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
		if (!step) return;
		/* Left and right mean time everywhere else on the page. */
		event.preventDefault();
		event.stopPropagation();
		const at = TABS.findIndex(({ id }) => id === tab);
		const to = (at + step + TABS.length) % TABS.length;
		ontab(TABS[to].id);
		tabButtons[to].focus();
	}
</script>

<section class="words" aria-label="What you are looking at">
	{#if cameFrom}
		<button type="button" class="back" onclick={onback}>
			‹ Back to {places[cameFrom.place].inSentence}, {stopAt(cameFrom.place, cameFrom.year).years}
		</button>
	{/if}
	<h2 tabindex="-1" bind:this={heading}>{stop.title}</h2>
	<div class="since">
		<p>{stop.since}</p>
		{#if previous}
			<button type="button" class="compare" aria-pressed={comparing} onclick={oncompare}>
				{#if comparing}Back to<br />{stop.from}{:else}Compare<br />with {previous.from}{/if}
			</button>
		{/if}
	</div>

	<div class="tabs" role="tablist" aria-label="About this date">
		{#each TABS as { id, label }, i (id)}
			<button
				type="button"
				role="tab"
				id="same-spot-tab-{id}"
				aria-controls="same-spot-words"
				aria-selected={tab === id}
				tabindex={tab === id ? 0 : -1}
				bind:this={tabButtons[i]}
				onclick={() => ontab(id)}
				onkeydown={moveTab}>{label}</button
			>
		{/each}
	</div>

	<div class="body" id="same-spot-words" role="tabpanel" aria-labelledby="same-spot-tab-{tab}">
		{#key `${stop.id} ${tab}`}
			{#if tab === 'view'}
				<ol class="marks">
					{#each stop.marks as mark, i (i)}
						<li>
							<button
								type="button"
								data-mark={i}
								aria-pressed={zoomed === i}
								onclick={() => onzoom(zoomed === i ? null : i)}
							>
								<i class="pin-number {mark.status}">{i + 1}</i>
								<span>
									{#if previous}<em>{STATUS[mark.status]}.</em>{/if}
									{mark.text}
								</span>
							</button>
						</li>
					{/each}
				</ol>
				{#each view as segments, i (i)}<Glossed {segments} />{/each}
				{#if stop.turningPoint}
					<button type="button" class="turning-point" onclick={() => ontab('why')}>
						Turning point: {turningPointName(stop.turningPoint.title)}
					</button>
				{:else if showKey}
					<p class="key">Turning points are marked on the timeline.</p>
				{/if}
			{:else if tab === 'family'}
				{#if note}
					<p class="note">
						{note}
						<button type="button" onclick={() => onquestion('what-is-real')}>What is real here?</button>
					</p>
				{/if}
				<Glossed segments={gloss([stop.family], place)[0]} />
			{:else if tab === 'wider'}
				<Glossed segments={gloss([stop.wider], place)[0]} />
			{:else}
				{#if stop.turningPoint}
					<h3>{stop.turningPoint.title}</h3>
					<Glossed segments={why[0]} />
					<h3>Who Is in Charge</h3>
				{/if}
				<Glossed segments={why[why.length - 1]} />
				{#if stop.events}
					<h3>Events You May Have Heard Of</h3>
					<p>{stop.events}</p>
				{/if}
				<h3>How Many People</h3>
				<dl>
					{#each stop.population as { who, count } (who)}
						<dt>{who}</dt>
						<dd>{count}</dd>
					{/each}
				</dl>
			{/if}
		{/key}
	</div>

	{#if stop.crossing}
		{@const crossing = stop.crossing}
		<button type="button" class="onward crossing" onclick={() => oncross(crossing.to)}>
			<b>Go to {places[crossing.to].inSentence} at this date</b>
			{crossing.text}
		</button>
	{/if}
	{#if next}
		<button type="button" class="onward" onclick={onnext}>Next: {next.years}<b>{next.title}</b></button>
	{:else}
		<button type="button" class="onward" onclick={() => onquestion('better-off')}>
			You have reached the end.<b>Were they better off?</b>
		</button>
	{/if}
</section>

<style>
	.words {
		padding: 12px 16px 28px;
	}
	h2 {
		font-size: 25px;
		outline: 0;
	}
	h3 {
		margin: 16px 0 6px;
		font-size: 19px;
	}
	h3:first-child {
		margin-top: 0;
	}
	p {
		margin: 0 0 0.8em;
	}
	.back {
		min-height: 44px;
		margin: -8px 0 4px;
		color: var(--place-text);
		text-align: left;
	}

	.since {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 14px;
		align-items: start;
		margin: 8px 0 14px;
	}
	.since p {
		margin: 0;
		font-size: 18px;
		line-height: 1.4;
	}
	.compare {
		min-height: 44px;
		padding: 4px 12px;
		border: 2px solid var(--place-text);
		border-radius: 3px;
		color: var(--place-text);
		white-space: nowrap;
	}
	.compare[aria-pressed='true'] {
		border-color: var(--same-spot-ink);
		background: var(--same-spot-black);
		color: var(--same-spot-white);
	}

	.tabs {
		display: flex;
		margin: 0 -16px;
		padding: 0 10px;
		border-bottom: 1px solid var(--same-spot-line);
		background: var(--same-spot-paper);
	}
	.tabs button {
		flex: 1 1 auto;
		min-height: 46px;
		padding: 0 5px;
		border-block: 4px solid transparent;
		color: var(--same-spot-ink-soft);
		white-space: nowrap;
	}
	.tabs [aria-selected='true'] {
		border-bottom-color: var(--place-text);
		color: var(--place-text);
	}
	.body {
		max-width: 66ch;
		min-height: 200px;
		padding-top: 14px;
	}

	.marks {
		margin: -14px 0 16px;
		padding: 0;
		list-style: none;
	}
	.marks li {
		border-bottom: 1px solid var(--same-spot-line);
	}
	.marks button {
		display: grid;
		grid-template-columns: 28px minmax(0, 1fr);
		gap: 10px;
		align-items: start;
		width: 100%;
		min-height: 44px;
		padding: 8px 0;
		font-size: 17px;
		font-weight: 400;
		line-height: 1.3;
		text-align: left;
	}
	.marks em {
		color: var(--place-text);
		font-style: normal;
		font-weight: 700;
	}
	.marks [aria-pressed='true'] {
		background: var(--same-spot-pressed);
		box-shadow:
			-16px 0 0 var(--same-spot-pressed),
			16px 0 0 var(--same-spot-pressed);
	}

	.turning-point,
	.key {
		display: grid;
		grid-template-columns: 12px minmax(0, 1fr);
		gap: 12px;
		align-items: center;
		width: 100%;
		min-height: 48px;
		margin: 8px 0 0;
		text-align: left;
	}
	.turning-point {
		color: var(--place-text);
	}
	.turning-point::before,
	.key::before {
		content: '';
		width: 11px;
		height: 11px;
		outline: 1px solid var(--same-spot-black);
		background: var(--same-spot-key);
		transform: rotate(45deg);
	}
	.note {
		margin-bottom: 12px;
		font-size: 16px;
		line-height: 1.4;
		color: var(--same-spot-ink-soft);
	}
	.note button {
		display: inline;
		margin: -9px 0;
		padding: 9px 0;
		font-size: inherit;
		color: var(--place-text);
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	dl {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: 4px 14px;
		margin: 0 0 12px;
	}
	dt {
		color: var(--same-spot-ink-soft);
	}
	dd {
		margin: 0;
		font-weight: 600;
	}

	.onward {
		display: block;
		width: 100%;
		min-height: 48px;
		margin-top: 14px;
		padding: 11px 14px;
		border: 2px solid var(--place);
		border-radius: 3px;
		background: var(--place);
		color: var(--same-spot-white);
		font-weight: 400;
		line-height: 1.35;
		text-align: left;
	}
	.onward b {
		display: block;
	}
	.crossing {
		border-color: var(--place-text);
		background: none;
		color: var(--place-text);
	}

	@media (max-width: 420px) {
		.tabs {
			padding: 0 8px;
		}
		.tabs button {
			padding: 0 4px;
			font-size: 15px;
		}
	}
	@media (max-width: 340px) {
		.tabs button {
			padding: 0 2px;
			font-size: 14px;
		}
	}
	@media (min-width: 900px), (orientation: landscape) and (min-width: 640px) {
		.tabs {
			position: sticky;
			top: calc(var(--nav-height) + var(--header-height));
			z-index: 2;
		}
	}
	@media (min-width: 1100px) and (min-height: 640px) {
		.words {
			padding: 26px 30px 40px;
		}
		h2 {
			font-size: 32px;
		}
		.tabs {
			margin-inline: -30px;
			padding-inline: 24px;
		}
	}
</style>

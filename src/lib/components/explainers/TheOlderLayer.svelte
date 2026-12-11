<script lang="ts">
	import './unhurried/unhurried.css';
	import './unhurried/looks.css';
	import { lookFonts } from './unhurried/looks';
	import HowTo from './unhurried/HowTo.svelte';
	import Stepped from './unhurried/Stepped.svelte';
	import Dig from './unhurried/Dig.svelte';
	import { GILG, DEUT, SKY } from './the-older-layer-data';

	let shown = $state(false);
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link rel="stylesheet" href={lookFonts.palimpsest} />
</svelte:head>

{#snippet asherahFound()}
	<p>
		Kuntillet Ajrud is a waystation in the Sinai desert. Travellers passing through in about the
		eighth century BC wrote blessings on the plaster and on the large storage jars, in the
		ordinary way that people wrote blessings.
	</p>
	<p>
		Several of them invoke Yahweh, identified by locality as gods were then, and add three
		further words: <span class="un-term">and his asherah</span>.
	</p>
	<p>Separately, the Hebrew Bible instructs its readers, repeatedly and at length, to cut down and burn asherahs.</p>
{/snippet}
{#snippet asherahFollows()}
	<p>
		Asherah is a goddess known independently from tablets found on the Syrian coast, where she is
		the consort of the high god El. The same word is also used in the Bible for a wooden cult
		object, so scholars argue about which is meant on the jars, and that argument is live and
		unresolved.
	</p>
	<p>
		<strong>The direction of the other evidence is not in doubt.</strong> Nobody legislates against
		a practice that nobody is engaged in. Instructions to destroy a thing are issued because the
		thing is there, in quantity, and shows no sign of going away.
	</p>
	<p>So the prohibition is a description. The text that wants asherahs gone is among the better records that they were widespread.</p>
{/snippet}

{#snippet baalFound()}
	<p>
		A French excavation on the Syrian coast in 1928 turned up the archives of a city called
		Ugarit, written some centuries before most of the Hebrew Bible and in a closely related
		language.
	</p>
	<p>
		The tablets describe a storm god, Baal, and give him a set of standing epithets that recur
		wherever he appears. One of them calls him the one who rides on the clouds. The same phrase
		turns up in the Psalms, applied to Yahweh.
	</p>
{/snippet}
{#snippet baalFollows()}
	<p>
		The literature in which it appears is elsewhere about as hostile to Baal as a literature can
		be. This is not a borrowing anybody would have admitted to.
	</p>
	<p>
		<strong>Poetic formulae are stickier than the theology attached to them.</strong> A phrase that
		scans well and sounds right gets used, and it can cross from one god to a rival god carried by
		people who would have been appalled to be told whose line they were reciting.
	</p>
	<p>Which makes fixed phrases some of the most reliable evidence going. They survive precisely because nobody is paying attention to them.</p>
{/snippet}

{#snippet maniFound()}
	<p>
		Manichaeism was for several centuries a genuinely intercontinental religion, running from the
		western Mediterranean to China, and its own scriptures were destroyed with unusual
		thoroughness.
	</p>
	<p>
		For most of history, what survived came through the people suppressing it. Christian bishops
		quoted passages in order to refute them. Muslim heresiographers catalogued the beliefs in
		order to classify the error precisely.
	</p>
{/snippet}
{#snippet maniFollows()}
	<p>
		<strong>Refutation requires accurate quotation, or the refutation misses.</strong> An opponent
		who paraphrases loosely can be told he is attacking something nobody believes, which is fatal
		to the argument. The incentive runs towards getting it right.
	</p>
	<p>
		That is a claim you would want to test rather than assume, and it was testable. Manuscript
		finds in Egypt and along the Silk Road during the twentieth century finally supplied
		Manichaean texts directly, which allowed the hostile summaries to be checked against the real
		thing.
	</p>
	<p>They came out of it reasonably well. Not perfectly, and better than their authors deserved.</p>
{/snippet}

{#snippet gaulWrote()}
	<p>
		A large share of everything known about Gaulish religion comes from Julius Caesar's account of
		his own campaigns, written for readers in Rome whose support he needed.
	</p>
	<p>
		He describes the druids at some length: how long the training took, the authority they held
		in disputes, the rites he presents as barbaric. He then lists the gods. The Gauls, he says,
		worship Mercury above all, and after him Apollo, Mars, Jupiter and Minerva.
	</p>
{/snippet}
{#snippet gaulGet()}
	<p>
		<strong>Those are not their names, and Caesar knew it.</strong> He is translating, in the
		ordinary Roman way, by identifying a foreign god with whichever domestic one does the same
		job.
	</p>
	<p>
		So the account tells us what functions Gaulish gods were thought to perform, expressed in the
		categories of a different pantheon, and loses almost every name they were actually called by.
		Where inscriptions have since supplied real Gaulish names, they do not map onto his list
		neatly.
	</p>
	<p>The information is real. It has simply been passed through a grid that was not built for it, and the grid is now inseparable from the data.</p>
{/snippet}

{#snippet sahagunMade()}
	<p>
		Bernardino de Sahagún was a Spanish friar who spent decades working with Nahua elders and with
		trained Nahua assistants to compile an enormous encyclopaedia of Aztec life, in Nahuatl and
		Spanish, covering the calendar, the rhetoric, the trades and the religion in great detail.
	</p>
	<p>
		He was entirely open about why. A physician has to know the disease before he can treat it,
		and missionaries could not root out practices they were unable to recognise.
	</p>
{/snippet}
{#snippet sahagunGet()}
	<p>
		<strong>It is the richest source on Aztec religion in existence, and it was made by somebody
		who wanted that religion to end.</strong>
	</p>
	<p>
		It also rests on testimony from people who had watched their world destroyed within living
		memory, given to a member of the order doing the destroying. Every informant had reason to
		consider carefully what to volunteer and what to leave out, and none of those calculations is
		recorded anywhere.
	</p>
	<p>The material is indispensable and it is not neutral, and those two facts have to be held at the same time by anybody using it.</p>
{/snippet}

{#snippet snorriWrote()}
	<p>
		Most of what is known about Norse mythology comes from Snorri Sturluson, writing roughly two
		centuries after Iceland converted to Christianity. He was a Christian, a lawyer and a
		formidable political operator, and his handbook exists so that poets could go on using the
		traditional imagery without losing the key to it.
	</p>
	<p>
		His prologue explains that the gods were never gods. They were men, refugees out of Troy,
		whose descendants travelled north and were taken for divine by the people they found there.
	</p>
{/snippet}
{#snippet snorriGet()}
	<p>
		<strong>That prologue is a solution to Snorri's problem rather than a piece of
		tradition.</strong> It let a Christian write down a pagan cosmology in detail without appearing
		to endorse any of it, which is presumably the only way the material was going to get written
		down at all.
	</p>
	<p>
		It also puts Odin's family into exactly the story the Franks had claimed for themselves three
		centuries earlier. Troy was the standard explanation for where a people came from, available
		off the shelf across the whole of Latin Europe.
	</p>
	<p>So the frame is borrowed, the contents are not, and separating the two is most of the work.</p>
{/snippet}

{#snippet irelandSaid()}
	<p>
		Irish tradition describes a sequence of peoples arriving on the island, each displacing the
		last. The Tuatha Dé Danann are defeated by the final wave and withdraw, not overseas but
		downwards, into the mounds. They are still there, they are called the folk of the hills, and
		it is well understood that you do not annoy them.
	</p>
{/snippet}
{#snippet irelandWas()}
	<p>
		The mounds are real, and they are neolithic. Newgrange was already three thousand years old
		when these stories were being told, built by people who had left no name, no language and no
		successors anybody could point to. An earlier population that went into the ground is a
		reasonable reading of a landscape full of enormous graves nobody could account for.
	</p>
{/snippet}

{#snippet englandSaid()}
	<p>
		An Old English poem stands in front of a ruined city of worked stone, with towers and roofs
		and baths that ran hot, and describes it as the work of giants, fallen now, its builders long
		in the earth.
	</p>
{/snippet}
{#snippet englandWas()}
	<p>
		The ruins were Roman. Nobody in tenth-century England could build in that manner or knew
		anybody who could, and there was no available account of who had. A larger and stronger race
		of men, since departed, explains the evidence with the resources to hand, and it is not
		obvious what a better answer would have looked like from there.
	</p>
{/snippet}

{#snippet hawaiiSaid()}
	<p>
		The menehune are a small people who were on the islands before the Hawaiians. They work only
		after dark and only in one night, so a fishpond or a watercourse that took them longer than
		that was abandoned unfinished, and several are pointed out as such.
	</p>
{/snippet}
{#snippet hawaiiWas()}
	<p>
		A number of the structures attributed to them exist and are substantially older than the
		surrounding settlement, and they represent a serious quantity of coordinated labour. A
		watercourse that nobody remembers digging needs an explanation, and the explanation offered is
		unusually specific about the workforce.
	</p>
{/snippet}

{#snippet andesSaid()}
	<p>
		Aymara and Quechua traditions describe the chullpas: an earlier people who lived before the
		present sun rose, in dimmer light, and who were destroyed when it did. Their name is also the
		name given to the stone tower tombs that stand across the high plateau.
	</p>
{/snippet}
{#snippet andesWas()}
	<p>
		The towers predate the Inca and were raised by populations whose own account of themselves has
		not survived in any form. What remains is the architecture, standing in open country, obviously
		deliberate and obviously not recent, with nobody left to ask.
	</p>
{/snippet}

<div class="un-shell look-palimpsest">
	<div class="un-root">
		<div class="un-wrap">
			<header class="un-mast">
				<div class="palimpsest-under" aria-hidden="true">
					and his asherah · the one who rides on the clouds · and his asherah · the one who rides on
					the clouds · and his asherah · the one who rides on the clouds
				</div>
				<p class="un-eyebrow">Six of six · Comparative mythology</p>
				<h1>The Older Layer</h1>
				<p class="un-standfirst">
					Old religious texts were copied by hand for centuries, and each generation of copyists
					adjusted what it disagreed with. What they did not think to adjust stayed exactly where
					it was.
					<br />
					<br />
					Which means the awkward leftovers — the lines that no longer fit the beliefs of the people
					preserving them — are very often the oldest and most reliable part of the whole thing.
				</p>
			</header>

			<section class="un-section">
				<h2>A text is not a thing. It is a stack of things.</h2>
				<p class="un-lead">
					When a story is written down, copied, added to and copied again over centuries, the
					result is a single object that reads as though one person made it. It was not. Under
					the surface there are earlier versions, later insertions, and material that came in
					from somewhere else entirely.
				</p>
				<p>Usually that has to be argued for. Occasionally the seams are visible to anybody who looks, which makes it a good place to learn what looking involves.</p>
				<p>
					The Epic of Gilgamesh is the best-preserved long poem from the ancient Near East, and it
					survives in several versions spread across roughly a thousand years.
				</p>

				<HowTo>
					The three buttons take you down through the text. The first shows it as it comes to us,
					and each one after that adds what is known about how it got that way.
				</HowTo>

				<Dig
					caption="The Epic of Gilgamesh · the version most people read"
					labels={['As it comes to us', 'The different hands', 'What is underneath']}
					lines={GILG}
				/>

				<p class="un-table-note" style="border-left-color: var(--un-mark-soft);">
					Nothing there is speculation. There are physical tablets carrying the Sumerian poems,
					physical tablets carrying the flood story about Atrahasis, and a final tablet in which a
					character who has been dead for four tablets is walking around.
				</p>
			</section>

			<section class="un-section">
				<h2>Sometimes both layers survived, and you can compare them.</h2>
				<p class="un-lead">
					The Gilgamesh case works because different versions were written on different tablets
					and buried in different places. The same thing happens with texts that stayed in
					continuous use, and there the evidence takes a different form: manuscripts that
					disagree.
				</p>
				<p>
					Deuteronomy 32 contains a short passage about how the world's peoples were divided up.
					It exists in two forms, and the difference between them is a single phrase. What
					follows is a description of the passage rather than any translation of it, and the
					point at issue is a matter of manuscript evidence rather than of interpretation.
				</p>

				<Dig
					caption="Deuteronomy 32, verses 8 and 9 · a passage that exists in two forms"
					labels={['As it comes to us', 'The manuscripts', 'What follows from it']}
					lines={DEUT}
				/>

				<p class="un-table-note" style="border-left-color: var(--un-mark-soft);">
					Reasonable people read this differently, and the scholarship on it is extensive and not
					settled. What is not in dispute is the manuscript situation: two ancient witnesses carry
					one phrase, later manuscripts carry another, and the older reading is the more difficult
					one, which is generally taken as a sign of age rather than of error.
				</p>
			</section>

			<section class="un-section">
				<h2>How much can you learn from somebody who wants it gone?</h2>
				<p class="un-lead">
					Anybody who has been described by an opponent knows the answer is not nothing. A
					hostile account gets the emphasis wrong and the motives wrong, and it is often
					extremely well informed about the details, because it had to be in order to land.
				</p>
				<p>
					The same thing happens on a scale of centuries. You cannot tell people to stop doing
					something without saying what it is, and you cannot refute a belief without first
					stating it. So the surviving record of a practice is very often produced by the people
					who wanted it stopped, and is frequently the only record there is.
				</p>
				<p>Three of them below. Each opens on what was actually found, and the second step is what follows from it.</p>

				<Stepped
					where="An inscription on a storage jar"
					title="Yahweh, and his asherah"
					steps={[
						{ label: 'what was found', body: asherahFound },
						{ label: 'what follows', body: asherahFollows }
					]}
				/>
				<Stepped
					where="An epithet that changed owner"
					title="The one who rides on the clouds"
					steps={[
						{ label: 'what was found', body: baalFound },
						{ label: 'what follows', body: baalFollows }
					]}
				/>
				<Stepped
					where="A religion preserved by its opponents"
					title="Almost everything known about the Manichaeans"
					steps={[
						{ label: 'what was found', body: maniFound },
						{ label: 'what follows', body: maniFollows }
					]}
				/>
			</section>

			<section class="un-section">
				<h2>And sometimes the only witness is the other side.</h2>
				<p class="un-lead">
					The previous section dealt with traditions arguing with themselves. This one is
					harder. There are whole religions for which no follower ever wrote a surviving account,
					and everything known about them comes from somebody who arrived from outside.
				</p>
				<p>That is not the same as the record being worthless. It does mean the record has a shape, and the shape belongs to the writer rather than to the subject.</p>

				<Stepped
					where="Gaul · first century BC"
					title="A general describing what he is conquering"
					steps={[
						{ label: 'what he wrote', body: gaulWrote },
						{ label: 'what we get from it', body: gaulGet }
					]}
				/>
				<Stepped
					where="Mexico · sixteenth century"
					title="A friar compiling in order to extirpate"
					steps={[
						{ label: 'what he made', body: sahagunMade },
						{ label: 'what we get from it', body: sahagunGet }
					]}
				/>
				<Stepped
					where="Iceland · thirteenth century"
					title="A Christian politician explaining the old gods"
					steps={[
						{ label: 'what he wrote', body: snorriWrote },
						{ label: 'what we get from it', body: snorriGet }
					]}
				/>

				<p class="un-table-note" style="border-left-color: var(--un-mark-soft);">
					Three writers, three purposes, and the same structural fact underneath. Each was
					working against the thing he was recording, and each is now indispensable, which is why
					the discipline spends so much of its time working out what a source was for.
				</p>
			</section>

			<section class="un-section">
				<h2>Some of them are cousins, and the family can be proved.</h2>
				<p class="un-lead">
					Everything so far has worked downwards through one tradition at a time. There is a
					second method that works sideways, and it is the reason this subject is a subject
					rather than a collection of resemblances.
				</p>
				<p>
					Similar stories in different places prove nothing on their own. People everywhere have
					floods, tricksters and dead relatives, and inferring contact from that is how the field
					embarrassed itself for most of the nineteenth century.
				</p>
				<p>
					What does prove something is a name that behaves like ordinary vocabulary. Take a word
					nobody argues about. Latin <span class="un-term">pater</span> turns up as French
					<span class="un-term">père</span>, Italian <span class="un-term">padre</span> and Spanish
					<span class="un-term">padre</span>. Those are not four similar words. They are one word,
					with each language's own regular changes applied to it, and those are the same changes
					that language applies to every other word it inherited.
				</p>
				<p>
					So if a divine name shows up across a family of languages, having been put through
					exactly those same changes, it did not travel on its own. It rode the language, along
					with the words for father and water and two.
				</p>

				<div class="un-table">
					<div class="un-table-cap">A god addressed as father sky</div>
					{#each SKY as [lang, form, gloss] (lang)}
						<div class="un-row">
							<span class="un-lang">{lang}</span>
							<span class="un-word">
								{form}
								{#if gloss}
									<span style="color: var(--un-ink-soft); font-size: 0.85rem; margin-left: 0.6rem;">{gloss}</span>
								{/if}
							</span>
						</div>
					{/each}
					{#if shown}
						<div class="un-row recon">
							<span class="un-lang">Reconstructed</span>
							<span class="un-word">*Dyēus ph₂tēr</span>
						</div>
					{/if}
				</div>

				<button class="un-btn" onclick={() => (shown = true)} disabled={shown}>
					{shown ? 'That is the ancestor' : 'Show me what they all come from'}
				</button>

				{#if shown}
					<p style="margin-top: 2rem;">
						These are not similar names. They are the same name, in languages that separated
						thousands of years ago, each one having applied its own regular sound changes to it
						along the way.
					</p>
					<p>
						<strong>There was a community that said this.</strong> Not a theme, not an archetype,
						not a pattern in the human mind. A group of people, somewhere, who addressed the
						daylit sky as father, and whose descendants carried the phrase to Iceland and to the
						Ganges without ever knowing that they had.
					</p>
					<p>
						The same method finds the Norse god Týr, whose name comes from the ordinary word for a
						god in the parent language and is cognate with Zeus. By the time anybody wrote the
						Norse material down he was a minor figure who had lost a hand. The name is older than
						the position.
					</p>
				{/if}
			</section>

			<section class="un-section">
				<h2>And they were doing this too.</h2>
				<p class="un-lead">One last thing, and it is the reason the subject is worth a life rather than an afternoon.</p>
				<p>
					Everything above has involved standing in front of a tradition and working out what is
					underneath it. That is a modern activity with journals and departments attached. It is
					also, in a rougher form, something the traditions were already doing.
				</p>
				<p>
					People in every one of these places found monuments they had not built, in a style
					nobody around them could manage, left by somebody. And they did what anybody does with
					unreadable evidence. They explained it.
				</p>

				<Stepped
					where="Ireland"
					title="The people who went under the hills"
					steps={[
						{ label: 'what they said', body: irelandSaid },
						{ label: 'what was there', body: irelandWas }
					]}
				/>
				<Stepped
					where="England"
					title="The old work of giants"
					steps={[
						{ label: 'what they said', body: englandSaid },
						{ label: 'what was there', body: englandWas }
					]}
				/>
				<Stepped
					where="Hawaiʻi"
					title="The ones who worked at night"
					steps={[
						{ label: 'what they said', body: hawaiiSaid },
						{ label: 'what was there', body: hawaiiWas }
					]}
				/>
				<Stepped
					where="The Andes"
					title="The builders of the towers"
					steps={[
						{ label: 'what they said', body: andesSaid },
						{ label: 'what was there', body: andesWas }
					]}
				/>

				<p style="margin-top: 2.4rem;">
					Four traditions on four continents, none of them in contact with the others, each
					arriving at a prior people who were smaller or larger or worked at night, and who are
					gone but not entirely gone. The explanations are wrong in the way that unaided
					explanations are wrong, and the observation underneath them is completely correct.
					<strong>Somebody was here before, and left something nobody could account for.</strong>
				</p>
				<p>
					Which is the whole of the subject in miniature. A myth is what a people says about a
					past it cannot reach, assembled out of whatever happens to be lying around, and it
					preserves far more than it means to.
				</p>
				<p style="color: var(--un-ink-soft);">Everyone who has ever tried to read the ground has been doing this. These are just the earliest drafts.</p>

				<div class="un-colophon">The Older Layer · six of six · the unhurried edition</div>
			</section>
		</div>
	</div>
</div>

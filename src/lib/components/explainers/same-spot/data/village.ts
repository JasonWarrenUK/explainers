import type { Stop } from './types';

/** The English village: a composite open-field parish near the Northamptonshire and Buckinghamshire border. */
export const village: Stop[] = [
	{
		id: 'v-henry-vii',
		stage: -11,
		years: '1485–1509',
		from: 1485,
		reign: 'Henry VII',
		title: 'Three Enormous Fields and Too Few People',
		since: 'A village of about 150 people, half empty since the Black Death. They share three huge fields.',
		marks: [
			{ status: 'still', x: 300, y: 128, text: 'The open fields. One is left unsown each year so that the soil recovers.' },
			{ status: 'still', x: 58, y: 206, text: 'The common. Even the poorest can graze a cow and cut fuel here.' },
			{ status: 'still', x: 202, y: 118, text: 'The church. It is painted inside from floor to roof, and full of candles, saints and coloured glass.' },
			{ status: 'still', x: 143, y: 72, text: 'An abbey. It owns a third of the village’s land.', below: true }
		],
		view: [
			'You are on a low hill at the southern edge of the Midlands. In August 1485 Henry Tudor kills King Richard III in battle at Bosworth, about fifty miles away, and becomes king. The news takes a few days to get here. Below you are three huge open fields, striped like corduroy. There are no hedges inside them. Each family farms long, thin strips scattered across all three, and the village agrees together what gets sown and when.',
			'About 150 people live here, and there were twice as many before the Black Death arrived in 1348. You can see the gaps: grassy bumps where houses used to stand. For those who are left this is a decent time to be alive, because land is cheap to rent and workers are scarce enough to ask for good wages.'
		],
		family: 'The Tews have one main room with a fire in the middle of the floor. There is no chimney: smoke finds its way out through the thatch, and everything indoors is black with soot. The family sleeps on straw and eats from wooden bowls. They drink ale, which is weak and filling. They also eat a surprising amount of meat, more than their grandchildren will.',
		wider: 'Some landlords have worked out that sheep pay better than tenants. Across the Midlands, villages that were already half empty are being cleared altogether and turned over to grazing.',
		rule: 'The starting point. Henry VII takes the throne in 1485, and everything after this is measured against what you see here.',
		events: 'Battle of Bosworth',
		population: [{ who: 'England', count: 'about 2.2 million' }, { who: 'This village', count: 'about 150' }]
	},
	{
		id: 'v-henry-viii-early',
		stage: -10,
		years: '1509–34',
		from: 1509,
		reign: 'Henry VIII, before the break with Rome',
		title: 'A Hedge Round the Sheep',
		since: 'The squire has hedged off part of the shared fields for his sheep.',
		marks: [
			{ status: 'new', x: 38, y: 106, text: 'The squire’s sheep pasture, hedged off from the shared fields.' },
			{ status: 'still', x: 150, y: 168, text: 'The maypole. Summer games raise money for the church.' },
			{ status: 'still', x: 143, y: 72, text: 'The abbey. It feeds beggars at its gate and employs a lot of local people.', below: true }
		],
		view: [
			'One corner of the open fields has been fenced off, and there are sheep in it. The squire has taken land that the village used to plough and turned it into private pasture. In 1517 the king’s commissioners tour the Midlands to find out how much of this is going on. Some landlords are taken to court, but most of the hedges stay.',
			'Otherwise the year runs on the Church’s timetable, as it has for centuries. Nobody works on the forty or so holy days. Every summer there is a feast to raise money for the church, and the priest reads out the names of the village dead so that people can pray for them.'
		],
		family: 'The same priest baptises the Tew children, teaches them their prayers in Latin and buries them. All their lives the family pays a penny or two into a guild, a kind of savings club that will pay for candles and masses when they die. None of them can read. They know their Bible stories from the painted walls of the church, including a large picture over the chancel arch of the saved going up to heaven and the damned going down to hell.',
		wider: 'Prices have started to creep up after a hundred quiet years. Nobody knows why. The population is growing again, and there are more mouths for the same number of fields.',
		rule: 'Henry VIII becomes king at seventeen. England is still a Catholic country and he is a keen Catholic.',
		population: [{ who: 'England', count: 'about 2.4 million' }, { who: 'This village', count: 'about 160' }]
	},
	{
		id: 'v-henry-viii-late',
		stage: -9,
		years: '1534–47',
		from: 1534,
		reign: 'Henry VIII, after the break with Rome',
		title: 'The Abbey Comes Down',
		since: 'The abbey on the skyline has been closed and pulled down.',
		marks: [
			{ status: 'gone', x: 158, y: 72, text: 'The abbey. Only broken walls are left.', below: true },
			{ status: 'new', x: 248, y: 212, text: 'Carts taking its stone away for building.' },
			{ status: 'changed', x: 202, y: 118, text: 'The church. It now has to keep an English Bible.' }
		],
		view: [
			'The abbey has lost its roof. The monks were pensioned off, the lead was stripped and melted, the bells were sold and the walls are being carted away for building stone. The squire has bought most of its land, so he now owns far more of the village than he did.',
			'The parish church looks much the same from outside. Inside, the lamps before the saints have been put out and there is a Bible in English chained to a desk. From 1538 the priest has to write down every baptism, marriage and burial, so from now on there is a written record of these people’s names.'
		],
		family: 'The Tews used to pay their rent to the abbey. Now they pay it to the squire, who has already asked for more. In winter the monks gave out bread at the gate, and John Tew’s widowed mother relied on it. She has to ask her neighbours instead.',
		wider: 'In the autumn of 1536 around 30,000 people in the north rise in protest, in what they call the Pilgrimage of Grace. The king promises them a hearing, waits until they have gone home and then hangs about 200 of them.',
		rule: 'Henry wants to end his marriage because he has no son. The Pope refuses to allow it, so Henry makes himself head of the Church in England and grants his own divorce.',
		turningPoint: {
			title: 'The 1530s: The Break With Rome',
			text: 'Henry makes himself head of the English Church in 1534. Within six years every monastery in the country has been closed and its land taken, which is the largest transfer of property since the Norman Conquest. Religion had also been the calendar, the welfare system and most of the entertainment, so this reaches people who have never thought about the Pope in their lives.'
		},
		events: 'Dissolution of the monasteries',
		population: [{ who: 'England', count: 'about 2.7 million' }, { who: 'This village', count: 'about 170' }]
	},
	{
		id: 'v-edward-vi',
		stage: -8,
		years: '1547–53',
		from: 1547,
		reign: 'Edward VI',
		title: 'The Church Is Stripped',
		since: 'The church has been stripped and whitewashed, and the churchyard cross smashed.',
		marks: [
			{ status: 'new', x: 250, y: 172, text: 'A bonfire of the church’s statues and paintings.' },
			{ status: 'gone', x: 173, y: 160, text: 'The churchyard cross. Only the stump is left.' },
			{ status: 'changed', x: 202, y: 118, text: 'The church. It is whitewashed and bare inside.' }
		],
		view: [
			'There is a bonfire outside the church. The painted walls have been whitewashed, the saints smashed or burned and the stone altar replaced with a wooden table. From 1549 the service is in English. The guild that paid for masses for the dead has been abolished and its money taken.',
			'Nobody in the village was asked about any of this. In the summer of 1549 there are risings over religion and over enclosed land from Cornwall to Norfolk, including in Oxfordshire and Buckinghamshire, a day’s walk from here.'
		],
		family: 'When a Tew child died, the family used to know what to do: candles, prayers and a yearly mass to help the soul to heaven. The new preacher says that none of it works and that it never did. Bread has roughly doubled in price since the 1530s, partly because the government keeps mixing cheap metal into the coins.',
		wider: 'In Norfolk a farmer called Robert Kett camps outside Norwich with perhaps 15,000 people and demands an end to enclosure. An army with foreign mercenaries kills thousands of them.',
		rule: 'Henry’s son is nine when he inherits. The men ruling in his name are committed Protestants, and they go much further than Henry did.',
		population: [{ who: 'England', count: 'about 2.9 million' }, { who: 'This village', count: 'about 175' }]
	},
	{
		id: 'v-mary-i',
		stage: -7,
		years: '1553–58',
		from: 1553,
		reign: 'Mary I',
		title: 'Mary Puts the Old Religion Back',
		since: 'The Catholic services are back. The harvest has failed two years running and there are fresh graves.',
		marks: [
			{ status: 'new', x: 173, y: 154, text: 'A new wooden cross in the churchyard.' },
			{ status: 'new', x: 228, y: 160, text: 'Fresh graves from the epidemic.' },
			{ status: 'changed', x: 318, y: 128, text: 'The corn, flattened and soaking.' }
		],
		view: [
			'The altar has gone back up, the Latin mass has returned and a new wooden cross stands in the churchyard. A few saints have come out of the barns where people had hidden them. Many people here are plainly relieved. Others had started to like hearing the service in words they understood, and are keeping quiet about it.',
			'What worries everybody is the weather. The harvests of 1555 and 1556 are washed out, and a severe fever follows. In the next few years perhaps one person in fifteen in England dies.'
		],
		family: 'The Tews eat bread made of barley, then of beans and finally of acorns. The grandfather and two of the children die of fever in the winter of 1557. Alice Tew gives her father a Catholic funeral with candles and a mass. Two years later it would be against the law.',
		wider: 'About 280 Protestants are burned alive in under four years, most of them ordinary working people from London, Kent, Sussex and Essex. There are few burnings in the Midlands, but everybody hears about them.',
		rule: 'Edward dies at fifteen. After nine days of Lady Jane Grey, his Catholic half-sister takes the throne and sets about reversing everything.',
		population: [{ who: 'England', count: 'about 3.1 million' }, { who: 'This village', count: 'about 175' }]
	},
	{
		id: 'v-elizabeth-early',
		stage: -6,
		years: '1558–88',
		from: 1558,
		reign: 'Elizabeth I, the settled years',
		title: 'Chimneys',
		since: 'The houses have chimneys and glass, and there are more of them.',
		marks: [
			{ status: 'new', x: 58, y: 136, text: 'Chimneys. In 1560 only the squire had one.' },
			{ status: 'new', x: 305, y: 160, text: 'Glass in some of the windows.' },
			{ status: 'new', x: 124, y: 148, text: 'More houses, filling the gaps left by the Black Death.' }
		],
		view: [
			'By the 1580s the farmhouses have chimneys, and so does the end cottage. William Harrison, an Essex parson writing in 1577, asked the old men of his parish what had changed most in their lifetimes. Chimneys came first, then proper beds and then pewter plates in place of wooden ones.',
			'Religion has changed again: English prayers, white walls and a royal coat of arms where the crucifix was. This time it lasts long enough for a generation to grow up knowing nothing else.'
		],
		family: 'The Tews now have a chimney. The smoke goes up it, so they can put a floor across the room and sleep upstairs. Until now the whole family has lived in one room. They have a mattress stuffed with wool and a real pillow; William Harrison’s old men remembered sleeping with a log under their heads.',
		wider: 'The gains are uneven. Farmers with corn to sell are doing very well out of rising prices. Labourers who have to buy it are eating less meat than their great-grandparents did.',
		rule: 'The third change of official religion in twelve years, and the one that sticks.',
		population: [{ who: 'England', count: 'about 3.1 million' }, { who: 'This village', count: 'about 190' }]
	},
	{
		id: 'v-elizabeth-late',
		stage: -5,
		years: '1588–1603',
		from: 1588,
		reign: 'Elizabeth I, war and hunger',
		title: 'The Armada, Then Four Failed Harvests',
		since: 'The Spanish Armada has come and gone. After it, four harvests in a row have failed.',
		marks: [
			{ status: 'new', x: 60, y: 58, text: 'The beacon. It was lit in July 1588 to warn that the Armada had been sighted.', below: true },
			{ status: 'changed', x: 318, y: 128, text: 'The corn, ruined by rain.' },
			{ status: 'new', x: 228, y: 190, text: 'Beggars on the road, looking for food or work.' }
		],
		view: [
			'In July 1588 the beacon on the far hill is lit to warn that the Spanish Armada has been sighted. The invasion never comes. The war lasts another fifteen years, and every few months somebody’s son is marched off to Ireland or the Netherlands.',
			'The worse enemy is rain. The harvests of 1594, 1595, 1596 and 1597 all fail. Strangers come through begging, and the constable is required to whip them and send them home. For the village’s own poor there is something new: from 1598 the parish has to collect a tax to keep them alive.'
		],
		family: 'The Tews have been comfortable for twenty years. Then the harvests fail, and Robert Tew has to sell the pewter plates and then the pillow to buy grain. From 1598 every household that can afford it pays a tax for the poor. The Tews pay a halfpenny a week, and in a bad year they could easily be the ones receiving it.',
		wider: 'In Cumberland and Westmorland people die of actual starvation in 1597. Southern England has shortages and riots. It is the last time that hunger alone kills large numbers of people in lowland England.',
		rule: 'The same queen, in much harder times. The Armada of 1588 begins fifteen years of war, and then the harvests fail.',
		turningPoint: {
			title: 'The 1590s: The Parish Becomes the Safety Net',
			text: 'The population has grown by nearly half since the 1530s and wages have not kept up with prices. When four harvests in a row fail in the 1590s, people starve in parts of England. The answer is the Poor Law of 1598 and 1601: every parish must tax its better-off residents to support its poor. That system lasts until 1834, so it shapes nearly everything that follows.'
		},
		events: 'Spanish Armada',
		population: [{ who: 'England', count: 'about 3.9 million' }, { who: 'This village', count: 'about 230' }]
	},
	{
		id: 'v-james-i',
		stage: -4,
		years: '1603–25',
		from: 1603,
		reign: 'James I',
		title: 'Breaking Down the Hedges',
		since: 'Villagers are tearing down the hedge that the squire planted a century ago.',
		marks: [
			{ status: 'new', x: 62, y: 110, text: 'Villagers digging up the squire’s hedge.' },
			{ status: 'new', x: 22, y: 180, text: 'A cottage built on the edge of the common by people with no land.' }
		],
		view: [
			'Villagers are digging up the squire’s hedge. In the early summer of 1607 crowds across Northamptonshire, Warwickshire and Leicestershire pull up hedges and fill in ditches around enclosed pasture. Some of them call themselves Levellers.',
			'At Newton in Northamptonshire the local gentry charge them on horseback and kill forty or fifty. The leaders are hanged and quartered. The king orders another inquiry, and the hedges are replanted by the autumn.'
		],
		family: 'There are more people in the village than there is work for. Thomas Tew, the eldest boy, lives at the farmhouse as a servant, hired by the year. Most young people do this between about fifteen and their mid-twenties, and save up to marry. On Sundays he hears the new Bible of 1611, the one we call the King James.',
		wider: 'In 1607 about a hundred Englishmen are building a fort at Jamestown, on Powhatan land in what they call Virginia. Most of them die. From about 1617 the survivors have a crop that sells, and by the 1620s there is a clay pipe of tobacco in the alehouse here.',
		rule: 'The Tudors run out and the King of Scotland inherits. In this reign the English also begin to settle in America.',
		events: 'Midland Rising of 1607',
		population: [{ who: 'England', count: 'about 4.2 million' }, { who: 'This village', count: 'about 250' }]
	},
	{
		id: 'v-charles-i',
		stage: -3,
		years: '1625–42',
		from: 1625,
		reign: 'Charles I, before the Civil War',
		title: 'A Family Leaves for America',
		since: 'The hedge is back. A family is packing up to leave for America.',
		marks: [
			{ status: 'new', x: 258, y: 212, text: 'A family leaving for New England with tools, seed corn and a Bible.' },
			{ status: 'still', x: 150, y: 168, text: 'The maypole. The king says that Sunday games are lawful, which makes strict Protestants furious.' }
		],
		view: [
			'A cart is being loaded outside the farmhouse. In the 1630s around 20,000 people sail from England to New England, most of them in families, and south Midland farmers and craftsmen are among them. Most are leaving because of religion. They think that the king is making the Church of England Catholic again.',
			'You can see what they mean if you look inside. The communion table has been moved to the east end and railed off like an altar. Archbishop Laud, who runs the Church for the king, wants beauty and order. It reminds a good many people of what their grandparents told them about Mary’s reign.'
		],
		family: 'The family with the cart are Tews: Thomas’s younger brother, his wife and their children. Thomas can’t go with them. The passage costs about £5 a head, more than half a year’s wages. He stays, and from 1635 he hears a lot of complaints about Ship Money, a tax that used to fall only on ports and now reaches villages that have never seen the sea.',
		wider: 'At least as many English people go to the Caribbean in the 1630s as to New England. Most of those are single young men, and most have signed away four to seven years of their labour to pay the fare.',
		rule: 'Charles believes that kings answer only to God. From 1629 he rules for eleven years without calling Parliament.',
		crossing: { to: 'boston', text: 'The Tews who are leaving will settle in Boston, which is about ten years old.' },
		population: [{ who: 'England', count: 'about 4.7 million' }, { who: 'This village', count: 'about 275' }]
	},
	{
		id: 'v-civil-war',
		stage: -2,
		years: '1642–49',
		from: 1642,
		reign: 'Charles I and the Civil War',
		title: 'Soldiers Eat Everything',
		since: 'Soldiers have moved in and the maypole has been banned.',
		marks: [
			{ status: 'new', x: 190, y: 200, text: 'Soldiers living in the villagers’ houses.' },
			{ status: 'gone', x: 150, y: 186, text: 'The maypole. Parliament has banned it.' },
			{ status: 'changed', x: 170, y: 130, text: 'A plough team down to two oxen. The army took the horses.' }
		],
		view: [
			'Soldiers are camped in the village, and this month they belong to Parliament. Last winter it was the king’s men. Both sides sleep in people’s houses, take the horses and pay with a piece of paper. Naseby, where the king loses the war in June 1645, is less than a day’s ride north.',
			'The maypole has gone. Parliament has banned it, along with Christmas, the old prayer book and Sunday games. The vicar was thrown out in 1644 and a stricter man has his house.'
		],
		family: 'Twelve soldiers have slept on the Tews’ floor. They took the bacon, the good blanket and the mare, and left a piece of paper promising payment. The tax collector now comes every month with armed men, and wants about ten times what Ship Money cost. The Tews’ second son has joined one of the armies. They don’t know which one, because no letter has come.',
		wider: 'In places where the fighting is heaviest it can be horrific. When the king’s armies storm Bolton in 1644 and Leicester in 1645, civilians are killed in the streets.',
		rule: 'Same king until January 1649, when Parliament’s army has him tried and beheaded.',
		turningPoint: {
			title: '1642: The War Comes to the Door',
			text: 'King and Parliament go to war in August 1642, over who controls taxes, the army and the Church. A larger share of the population probably dies in the next nine years, across Britain and Ireland, than in the First World War. For most villagers the war arrives as soldiers who need feeding, horses that are taken and taxes far heavier than anything the king had asked for.'
		},
		events: 'English Civil War, battle of Naseby',
		population: [{ who: 'England', count: 'about 5.1 million' }, { who: 'This village', count: 'about 290' }]
	},
	{
		id: 'v-republic',
		stage: -1,
		years: '1649–60',
		from: 1649,
		reign: 'The Republic',
		title: 'No King, No Christmas',
		since: 'The soldiers have gone. There is no king, Christmas is banned and a Quaker is preaching on the green.',
		marks: [
			{ status: 'new', x: 156, y: 196, text: 'A Quaker woman preaching in the open.' },
			{ status: 'new', x: 227, y: 172, text: 'A couple on their way to be married by a magistrate.' },
			{ status: 'still', x: 58, y: 206, text: 'The common.' }
		],
		view: [
			'From up here little has changed. The fields are striped, the cow is on the common and the squire still owns the place, because he supported Parliament.',
			'The rules are different. Christmas is an ordinary working day. For a few years from 1653 a wedding means standing in front of a magistrate. There are also people like the woman on the green, who stands up and says that the Spirit speaks to her directly. She is a Quaker, one of a new group who have no priests and refuse to take their hats off to their betters.'
		],
		family: 'The Tews keep Christmas anyway, with the door shut. The harvests are good in the mid 1650s and there are no soldiers on the floor. Their daughter marries in 1655. She has to do it in front of a magistrate, so the family goes afterwards to the old vicar, who lost his post in 1644, and asks him to say the old words in private.',
		wider: 'In Ireland and Scotland Cromwell’s conquest is a catastrophe. Thousands of prisoners from both countries are shipped to Barbados and other colonies to work.',
		rule: 'There is no monarch for eleven years. Oliver Cromwell rules as Lord Protector from 1653 until he dies in 1658, and the whole thing falls apart soon afterwards.',
		population: [{ who: 'England', count: 'about 5.3 million' }, { who: 'This village', count: 'about 300' }]
	},
	{
		id: 'v-charles-ii',
		stage: 0,
		years: '1660–85',
		from: 1660,
		reign: 'Charles II',
		title: 'The Maypole Goes Back Up',
		since: 'The king is back, and so is the maypole.',
		marks: [
			{ status: 'changed', x: 150, y: 168, text: 'The maypole, back after sixteen years, with a feast beside it.' },
			{ status: 'changed', x: 202, y: 118, text: 'The church. It has its prayer book and bishops back.' },
			{ status: 'still', x: 353, y: 150, text: 'A barn. A few Baptist families meet there in secret.' }
		],
		view: [
			'The maypole is back. Christmas is legal, the old prayer book has returned and there is a feast on the green for the first time in sixteen years. The squire changed sides just before the king returned, and has been given a title for it.',
			'The fields have hardly changed since 1485. They are still in strips, apart from the squire’s sheep pasture, and the village still agrees together what to sow. There are now about 300 people, twice as many as at the start, and that is as many as the land seems able to feed.'
		],
		family: 'The Tews’ house has two rooms, a chimney and a good bed. The family eats bread, cheese, pea stew and a bit of bacon. The father works their strips and earns day wages at harvest. The mother spins wool for a dealer, who sends it out by carrier. They stay put, because since 1662 a parish can send poor newcomers back where they came from.',
		wider: 'From 1662 anyone who won’t conform to the Church of England can be fined or jailed for holding a service. About 2,000 ministers lose their jobs. The word for these people is now “Dissenters”.',
		rule: 'The monarchy is back after eleven years of republic. The bishops, the prayer book and the squires get back most of what they had lost.',
		population: [{ who: 'England', count: 'about 5.1 million' }, { who: 'This village', count: 'about 300' }]
	},
	{
		id: 'v-james-ii',
		stage: 1,
		years: '1685–88',
		from: 1685,
		reign: 'James II',
		title: 'The Baptists Meet Openly',
		since: 'The only change you can see is an open barn door. The Baptists may now meet in public.',
		marks: [
			{ status: 'changed', x: 353, y: 152, text: 'The barn. The Baptists can now meet with the doors open.' }
		],
		view: [
			'You would struggle to tell this picture from the last one.',
			'A few families here are Baptists. Under Charles they met quietly and risked fines or prison. James, who is Catholic and wants freedom for Catholics, suspends the laws against everyone who worships outside the Church of England. The Baptists can now use a barn in daylight.'
		],
		family: 'The Tews’ year still runs from ploughing to lambing, then hay, then harvest. James’s whole reign is over in four harvests, all of them decent, so bread stays cheap.',
		wider: 'One part of England sees a great deal of change: the West Country. In 1685 the Duke of Monmouth, James’s nephew, tried to take the throne and failed, hundreds of ordinary men were hanged and hundreds more were shipped to the Caribbean as forced labour.',
		rule: 'James is Catholic in a mostly Protestant country. In November 1688 his Protestant son-in-law, William of Orange, invades from the Netherlands and James flees to France.',
		crossing: { to: 'barbados', text: 'In Barbados, rebels from the West Country are being sold as forced labourers.' },
		population: [{ who: 'England', count: 'about 4.9 million' }, { who: 'This village', count: 'about 300' }]
	},
	{
		id: 'v-william-mary',
		stage: 2,
		years: '1689–1702',
		from: 1689,
		reign: 'William and Mary',
		title: 'A Tax on Windows',
		since: 'The Baptists have a building of their own, and the manor has bricked up its windows to dodge a tax.',
		marks: [
			{ status: 'new', x: 352, y: 152, text: 'A meeting house for the Baptists. Since 1689 most Protestants may worship outside the Church of England. Catholics still may not.' },
			{ status: 'changed', x: 282, y: 144, text: 'Bricked-up windows at the manor house, to pay less tax.' },
			{ status: 'new', x: 182, y: 168, text: 'A tax official with his ledger.' },
			{ status: 'changed', x: 318, y: 128, text: 'The corn, thin and flattened after a run of wet summers.' }
		],
		view: [
			'The fields are still striped, but look at the manor house by the church: some of its windows have been bricked up. From 1696 a house is taxed on its windows, and large houses pay more. A stranger with a ledger now comes round as a matter of routine, because the government is fighting an expensive war.',
			'The Baptists have a building of their own, small and plain enough to pass for a cottage. The late 1690s are cold and wet, several harvests are poor and the price of bread climbs.'
		],
		family: 'The old tax on hearths has gone, so there is one official fewer looking inside the Tews’ house. The bad harvests matter much more. The family eats barley bread because wheat costs too much, and sells its bacon to buy grain.',
		wider: 'Scotland has it much worse. The same run of bad weather causes a real famine there, and a sizeable share of the population dies or leaves.',
		rule: 'Parliament gives James II’s daughter Mary and her husband William the throne in February 1689. William rules alone after Mary dies in 1694.',
		turningPoint: {
			title: '1689: The State Gets Bigger',
			text: 'Parliament now meets every year and William is at war with France for most of his reign. Paying for that war needs regular taxes, long-term government borrowing and officials to run both. For ordinary people this is the start of a government that turns up at the door.'
		},
		population: [{ who: 'England', count: 'about 4.9 million' }, { who: 'This village', count: 'about 300' }]
	},
	{
		id: 'v-anne',
		stage: 3,
		years: '1702–14',
		from: 1702,
		reign: 'Anne',
		title: 'Recruiting for the War',
		since: 'A recruiting sergeant is on the green and the biggest farmhouse is now brick.',
		marks: [
			{ status: 'new', x: 162, y: 206, text: 'A recruiting sergeant and his drummer.' },
			{ status: 'changed', x: 54, y: 150, text: 'The biggest farmhouse, rebuilt in brick with glass windows.' }
		],
		view: [
			'The country is at war again, and a sergeant in a red coat with a drummer is offering cash to any young man who will enlist. In a village this size, two or three going is noticeable.',
			'The other novelty is politics. There is an election about every two years, and men with enough freehold land ride to the county town to vote. They vote out loud, with their landlord listening. The London papers arrive with the carrier and get read aloud in the alehouse.'
		],
		family: 'The Tews can’t vote, because they don’t own enough land. They do know which party the squire supports. What they remember from these years is the winter of 1708–09, the coldest anybody had known. The next harvest fails and bread roughly doubles in price. In the spring of 1710 their nineteen-year-old takes the sergeant’s money.',
		wider: 'In 1707 England and Scotland become one country, Great Britain. Nothing in the village looks any different.',
		rule: 'A new queen, another long war with France, and elections roughly every two years.',
		population: [{ who: 'England', count: 'about 5.2 million' }, { who: 'This village', count: 'about 300' }]
	},
	{
		id: 'v-george-i',
		stage: 4,
		years: '1714–27',
		from: 1714,
		reign: 'George I',
		title: 'The Squire Builds a House on the Hill',
		since: 'The squire has built himself a grand house on the hill and fenced in the wood.',
		marks: [
			{ status: 'new', x: 338, y: 72, text: 'The squire’s new house and its park.' },
			{ status: 'changed', x: 384, y: 84, text: 'The wood. It is now fenced off, so nobody can collect firewood there.' },
			{ status: 'changed', x: 277, y: 146, text: 'The old manor house. A farmer rents it now.' }
		],
		view: [
			'There is something new on the skyline. The landowner has moved out of the village and built a large, symmetrical house on the far hill, with a park around it. Woodland where people used to pick up firewood is now inside his boundary.',
			'The law has hardened to match. An act of 1723 makes dozens of offences punishable by death, including hunting deer with your face blackened as a disguise. Elections now come every seven years, so politics goes quiet.'
		],
		family: 'The Tews dress in wool and linen, partly because the law says so: printed cotton is banned from 1722 to protect the wool trade. They used to pick up firewood in the squire’s wood and now have to buy it or go without. If they fall on hard times, the parish can refuse them money and offer them a place in a workhouse.',
		wider: 'The new laws sound worse than they were in practice. Juries often refused to convict and many sentences were reduced.',
		rule: 'Anne has no surviving children. The crown passes to her closest Protestant relative, a German prince called George. The Whig party then stays in power for decades.',
		population: [{ who: 'England', count: 'about 5.3 million' }, { who: 'This village', count: 'about 300' }]
	},
	{
		id: 'v-george-ii-early',
		stage: 5,
		years: '1727–40',
		from: 1727,
		reign: 'George II, the cheap-bread years',
		title: 'Fresh Graves, Then Cheap Bread',
		since: 'A fever has filled the churchyard. After it come good harvests and cheap bread.',
		marks: [
			{ status: 'new', x: 232, y: 160, text: 'New graves in the churchyard.' },
			{ status: 'new', x: 168, y: 204, text: 'A pedlar selling ribbons, needles and cheap crockery.' },
			{ status: 'changed', x: 306, y: 128, text: 'The corn, full and golden again.' }
		],
		view: [
			'Waves of fever between 1727 and 1730 kill more people than any illness since the plague years, and a village like this could bury a tenth of its people.',
			'Then the weather turns kind. Most harvests in the 1730s are good and grain is cheap. Farmers complain that they can’t make any money. The people who buy bread instead of selling corn are better off than their parents were, and a pedlar finds it worth his while to stop here.'
		],
		family: 'Two of the Tews die in the fevers of the late 1720s. After that the family does better than it has for a century, because bread is cheap and wages have held up. There are glazed plates on the shelf in place of wooden ones, and more wheat in the loaf. They have tasted tea at the farmhouse, and it is still too expensive to buy.',
		wider: 'In 1736 Parliament stops treating witchcraft as a real crime. Plenty of villagers go on believing in it, and some old women go on being harassed for it.',
		rule: 'A new king. The population has hardly grown for seventy years, and that is about to end.',
		population: [{ who: 'England', count: 'about 5.5 million' }, { who: 'This village', count: 'about 320' }]
	},
	{
		id: 'v-george-ii-late',
		stage: 6,
		years: '1740–60',
		from: 1740,
		reign: 'George II, as the population climbs',
		title: 'The Village Starts to Grow',
		since: 'There are more people, more cottages, a paid-for road and a preacher in the open air.',
		marks: [
			{ status: 'new', x: 40, y: 180, text: 'New cottages at the edge of the common.' },
			{ status: 'new', x: 145, y: 190, text: 'A Methodist preaching in the open air.' },
			{ status: 'new', x: 234, y: 198, text: 'A turnpike: a surfaced road that you pay a toll to use.' }
		],
		view: [
			'After the savage winter of 1739–40, baptisms begin to outnumber burials year after year. New cottages have been squeezed on to the edge of the common, because there is nowhere else to put them.',
			'A man is standing on a box, preaching to a crowd in the open air. He is a Methodist, and he tells labourers that God cares about them as much as the squire. Beyond him the muddy track has become a proper road, with a gate where you pay to use it.'
		],
		family: 'The Tews drink tea now, weak and made from leaves used more than once. The sugar in it was grown by enslaved people in the Caribbean. Their cow dies in the cattle plague, which arrives in 1745 and lasts for more than ten years. When their son marries he has to do it in church, because from 1754 an informal promise no longer counts in law.',
		wider: 'In 1752 Britain changes its calendar to match Europe and drops eleven days. Wednesday 2 September is followed by Thursday 14 September.',
		rule: 'The same king. From about now there are more people every year.',
		turningPoint: {
			title: 'The 1740s: The Population Starts Climbing',
			text: 'England had roughly the same number of people in 1740 as in 1650. From here the total climbs and never falls back. The main cause is births: people marry a little younger and more of them marry at all. Almost everything that follows (crowded cottages, dear bread, workers for the mills) has this underneath it.'
		},
		crossing: { to: 'barbados', text: 'The sugar in the Tews’ tea comes from Barbados and islands like it.' },
		population: [{ who: 'England', count: 'about 5.6 million' }, { who: 'This village', count: 'about 350' }]
	},
	{
		id: 'v-george-iii-early',
		stage: 7,
		years: '1760–70',
		from: 1760,
		reign: 'George III, the early years',
		title: 'A Man With a Measuring Chain',
		since: 'A surveyor is measuring the shared fields, because the landowners want to divide them up.',
		marks: [
			{ status: 'new', x: 168, y: 128, text: 'A surveyor measuring the open fields.' },
			{ status: 'changed', x: 248, y: 222, text: 'Heavy waggons on the toll road, taking corn to bigger towns.' },
			{ status: 'still', x: 58, y: 206, text: 'The common. Everyone can still use it.' }
		],
		view: [
			'A surveyor is walking the open fields with a chain and a notebook. The larger landowners want an Act of Parliament to divide up the shared land and give each owner one solid block.',
			'The village has more mouths to feed, corn prices are rising and strips are an awkward way to try anything new. The labourers who use the common have no say in it.'
		],
		family: 'This may be the best decade the Tews ever have. They have a cow, a garden, the father’s wages and the mother’s spinning. Weavers need more thread than spinners can make, so she is never short of work. Food prices are the worry. In 1766 there are riots over dear bread across much of southern England.',
		wider: 'Food riots were often oddly orderly. Crowds would seize grain, sell it at what they thought was a fair price and hand the money to the owner.',
		rule: 'A new king, and the last decade in which most work is done the way it was done in 1660.',
		population: [{ who: 'England', count: 'about 6.2 million' }, { who: 'This village', count: 'about 370' }]
	},
	{
		id: 'v-george-iii-1770s',
		stage: 8,
		years: '1770–93',
		from: 1770,
		reign: 'George III, as work changes',
		title: 'The Stripes Are Gone',
		since: 'The striped fields have gone. The land is hedged, and the common is fenced off.',
		marks: [
			{ status: 'changed', x: 300, y: 128, text: 'The open fields. They are now hedged rectangles, each with one owner.' },
			{ status: 'changed', x: 80, y: 214, text: 'The common. It is fenced off and privately owned.' },
			{ status: 'new', x: 112, y: 128, text: 'A farmhouse out among its own fields.' },
			{ status: 'new', x: 178, y: 133, text: 'A canal, bringing coal and cheap goods.' }
		],
		view: [
			'The open fields have been cut into rectangles, each belonging to one owner and edged with a young hawthorn hedge. Farmers have moved out of the village to houses in the middle of their own land.',
			'The common has gone too. There is a fence across it and somebody else’s sheep behind the fence.'
		],
		family: 'The Tews have sold their cow, because there is nowhere left to graze her. People with a legal right to the common were given a small plot in exchange. The Tews had only ever used it by custom, so they got nothing. They now live on wages. The mother’s spinning still pays in the 1770s, but by about 1790 machines are undercutting her.',
		wider: 'Historians still argue about this, and both cases are serious. Enclosed land could be drained, rotated and stocked with better animals, and England did manage to feed a fast-growing population. Against that, Jeanette Neeson and Jane Humphries have shown that common rights were worth a real share of a poor family’s living, used mostly by women and children, and that their loss was seldom made good.',
		rule: 'Same king, but how people earn a living begins to change in the village and in Manchester.',
		turningPoint: {
			title: 'The 1770s: Work Changes',
			text: 'Acts of Parliament are turning shared fields into private farms all over the Midlands. The village loses its common. Within twenty years it also loses its spinning, because machines in the north do it more cheaply.'
		},
		events: 'Enclosure',
		population: [{ who: 'England', count: 'about 6.5 million' }, { who: 'This village', count: 'about 400' }]
	},
	{
		id: 'v-george-iii-war',
		stage: 9,
		years: '1793–1811',
		from: 1793,
		reign: 'George III, at war with France',
		title: 'Wheat to the Top of the Hill',
		since: 'Wheat is so dear that every slope has been ploughed. People with full-time jobs are queuing for help to buy bread.',
		marks: [
			{ status: 'changed', x: 240, y: 92, text: 'High ground, ploughed up for wheat.' },
			{ status: 'changed', x: 80, y: 218, text: 'The common. It has been ploughed for wheat as well.' },
			{ status: 'new', x: 222, y: 164, text: 'A queue for parish relief at the church porch.' },
			{ status: 'changed', x: 112, y: 128, text: 'The new farmhouse, extended out of wartime profits.' }
		],
		view: [
			'The hill has turned yellow. War has pushed the price of wheat so high that farmers are ploughing land that was pasture for generations. For anyone who sells corn these are wonderful years: the farmer has a carpet, and his daughters have a piano.',
			'For anyone who buys it they are dreadful. In 1795, and again in 1800–01, bread costs about twice what it did. There is a queue outside the vestry door, because the parish is now topping up the wages of men who are in full-time work.'
		],
		family: 'The Tews have stopped spinning. Machines have taken the work and nothing round here has replaced it, so the household has lost a wage. They live on bread, potatoes and tea. The father works six days a week at the farm, and the parish still has to top up his pay so that the family can eat.',
		wider: 'Topping up wages kept people alive. It also let farmers pay less than a living wage and send the difference to everyone who paid the poor rate. People at the time could see both effects, and the row about it leads straight to 1834.',
		rule: 'Still the same king, now at war with revolutionary France.',
		turningPoint: {
			title: '1793: Twenty-Two Years of War',
			text: 'Britain fights France almost without a break until 1815. War makes food dear, taxes high and the government frightened of its own people, and daily life in 1800 makes little sense without it.'
		},
		population: [{ who: 'England', count: 'about 7.9 million' }, { who: 'This village', count: 'about 450' }]
	},
	{
		id: 'v-regency',
		stage: 10,
		years: '1811–20',
		from: 1811,
		reign: 'The Regency',
		title: 'Peace Makes Things Worse',
		since: 'The war ended in 1815. The soldiers are home without work, and the harvest of 1816 has failed.',
		marks: [
			{ status: 'new', x: 228, y: 220, text: 'Unemployed men mending the road for the parish.' },
			{ status: 'changed', x: 330, y: 72, text: 'The big house, newly refaced and at its most elegant.' },
			{ status: 'changed', x: 40, y: 112, text: 'The harvest of 1816, drowned by rain.' },
			{ status: 'changed', x: 80, y: 218, text: 'The common. It was ploughed for wheat and is now a private sheep pasture again.' }
		],
		view: [
			'In 1815 the war ends, corn prices crash and farmers stop hiring at the moment the soldiers come home looking for work. The men by the road are breaking stones for the parish because no farmer wants them.',
			'Then comes 1816, when a volcanic eruption in Indonesia chills the summer and the harvest rots. Up on the hill, the big house has never looked better.'
		],
		family: 'William Tew came home from the army in 1815 and can’t find a job. Farm workers used to be hired for a year and fed at the farmer’s table. Farmers now hire by the week or the day. When it rains William isn’t paid, and he has to feed himself.',
		wider: 'The Corn Law of 1815 keeps out foreign wheat until the British price is high. It protects farmers and landlords, and it does so by keeping bread dear for everybody else.',
		rule: 'George III is too ill to rule, so his son does the job as Prince Regent. This is the period the word “Regency” properly refers to: nine years.',
		events: 'Corn Laws, the year without a summer',
		population: [{ who: 'England', count: 'about 9.9 million' }, { who: 'This village', count: 'about 500' }]
	},
	{
		id: 'v-george-iv',
		stage: 11,
		years: '1820–30',
		from: 1820,
		reign: 'George IV',
		title: 'The Threshing Machine',
		since: 'A threshing machine is doing the winter work that used to keep families fed.',
		marks: [
			{ status: 'new', x: 140, y: 176, text: 'A threshing machine, driven by two horses walking in a circle.' },
			{ status: 'new', x: 311, y: 178, text: 'The Methodist chapel.' },
			{ status: 'changed', x: 40, y: 180, text: 'The cottages. Each is now split between two or more families.' }
		],
		view: [
			'The village has nearly twice as many people as it had in 1660 and no more land. There is a brick chapel, built by the Methodists with their own money, where a labourer can stand up and speak.',
			'There is a new noise from the farm: a rattling, thumping hum. Beating the grain out of the corn by hand used to be the main winter job, and it kept families fed from November to March. A threshing machine does it in days.'
		],
		family: 'The Tews’ cottage has been split down the middle, and there are eight people in this half. They dress better than their grandparents did, because cotton from the mills is cheap and it washes. The same mills have ended the spinning that used to bring in a second wage. William used to thresh corn by hand from November to March. This winter the farm needs him for two weeks.',
		wider: 'Poaching feeds families and carries savage penalties. From 1816 a man caught out at night with a net could be transported for seven years.',
		rule: 'The Regent becomes king. Old restrictions on religion, unions and punishment begin to be repealed.',
		population: [{ who: 'England', count: 'about 11.4 million' }, { who: 'This village', count: 'about 550' }]
	},
	{
		id: 'v-william-iv-early',
		stage: 12,
		years: '1830–34',
		from: 1830,
		reign: 'William IV, the years of reform',
		title: 'Fires in the Village',
		since: 'Labourers are breaking the machines and burning the corn stacks.',
		marks: [
			{ status: 'new', x: 176, y: 168, text: 'A burning corn stack.' },
			{ status: 'changed', x: 132, y: 178, text: 'The threshing machine, wrecked.' },
			{ status: 'new', x: 178, y: 214, text: 'Labourers gathering to demand higher wages.' }
		],
		view: [
			'It is November 1830 and something is burning. All over southern and eastern England labourers are breaking threshing machines, setting fire to haystacks and sending threatening letters signed “Captain Swing”. What they ask for is modest: higher wages, and winter work done by hand.',
			'Nineteen people are hanged and about 500 are transported to Australia. Two years later the Reform Act gives the vote to larger tenant farmers. Labourers get nothing from it.'
		],
		family: 'William Tew earns nine or ten shillings a week when there is work, and most of it goes on bread. In November 1830 he joins the crowd that breaks the threshing machine. He isn’t arrested. Two men he has known all his life are, and they are sent to Australia for seven years.',
		wider: 'Swing was strongest in Kent, Sussex, Hampshire, Berkshire and Wiltshire. It reached Buckinghamshire and Northamptonshire and faded out further north, partly because a man there could walk to a town with mills in it.',
		rule: 'A new king, and four extraordinary years of riot, epidemic and reform.',
		turningPoint: {
			title: 'The 1830s: Government Starts Reorganising Daily Life',
			text: 'Within about seven years Parliament changes who can vote, who can be employed in a textile mill, how the poor are treated and how births and deaths are recorded. It also abolishes slavery in most of the empire.'
		},
		events: 'Swing riots, Great Reform Act',
		population: [{ who: 'England', count: 'about 13 million' }, { who: 'This village', count: 'about 600' }]
	},
	{
		id: 'v-william-iv-late',
		stage: 13,
		years: '1834–38',
		from: 1834,
		reign: 'William IV and the young Victoria',
		title: 'The Big Building Up the Road',
		since: 'A workhouse has been built a few miles off, and people are leaving the village.',
		marks: [
			{ status: 'new', x: 98, y: 66, text: 'The union workhouse, a few miles away on the far hill.', below: true },
			{ status: 'changed', x: 150, y: 122, text: 'The hedges. After sixty years they have full-grown trees in them.' },
			{ status: 'new', x: 250, y: 214, text: 'A family leaving with their belongings.' }
		],
		view: [
			'The largest new building in the district is the workhouse, a few miles off. Under the New Poor Law of 1834, parishes have been grouped into “unions”, and each union is building a workhouse. The idea is that anyone who can work should get help only by moving in.',
			'Inside, husbands, wives and children are separated and wear a uniform. It is meant to be worse than the worst job outside, so that people will take that job. In front of you the hedges planted in the 1770s have grown up, and the view looks like what most people now mean by the English countryside.'
		],
		family: 'William and Mary Tew are in their fifties, and frightened of ending up in the workhouse, where they would be separated. Their eldest son works in a Manchester mill. One daughter is a servant in London and another is talking about Canada. Of the children who grew up in this cottage, perhaps none will stay in the village.',
		wider: 'Practice was looser than the plan. Many unions went on giving small payments to people in their own homes, especially the elderly, because it was cheaper than housing them.',
		rule: 'William dies in June 1837 and his niece Victoria is crowned in June 1838.',
		events: 'New Poor Law',
		population: [{ who: 'England', count: 'about 14 million' }, { who: 'This village', count: 'about 600' }]
	}
];

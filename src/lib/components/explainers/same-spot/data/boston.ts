import type { Stop } from './types';

/** Boston, beginning with the Massachusett people whose land it is. */
export const boston: Stop[] = [
	{
		id: 'b-1485',
		stage: 0,
		years: '1485–1547',
		from: 1485,
		reign: 'Henry VII to Henry VIII',
		title: 'The Boat Landing Place',
		since: 'This is the land of the Massachusett people, long before Boston. They come here in the warmer months to fish and plant.',
		marks: [
			{ status: 'still', x: 108, y: 158, text: 'Wetus: houses of bent saplings covered with bark or woven mats.' },
			{ status: 'still', x: 176, y: 166, text: 'Fields of maize, beans and squash, planted and tended by women.' },
			{ status: 'still', x: 96, y: 202, text: 'Canoes hollowed out of single trees. Some carry twenty people or more.' },
			{ status: 'still', x: 322, y: 192, text: 'A fish trap made of stakes and brushwood.' }
		],
		view: [
			'You are on the north bank of a wide river mouth, looking across at a hilly peninsula nearly cut off by the tide. It is on the land of the Massachusett people, and their name for it is Mushauwomuk, usually explained as “the boat landing place”. English speakers will wear it down to Shawmut.',
			'People come here for part of each year to fish, dig clams and plant. In spring they move to where the fish are running, and in winter they go inland to sheltered valleys. The open ground is no accident: they burn off the undergrowth to make it easier to hunt and plant.'
		],
		family: 'A wetu is one round room with a fire in the middle and a smoke hole above. The mats keep out wind better than the thatch and mud of an English cottage. This family eats maize, beans, fish, venison and berries. The grandmother and her daughters grow the crops and weave the mats that cover the house.',
		wider: 'In 1524 an Italian captain sailing for France, Giovanni da Verrazzano, spends two weeks with the Narragansett people to the south. He describes a coast that is cleared, farmed and full of people.',
		rule: 'Nobody here has heard of either king. This place has its own history in these years, and very little of it can be dated to a decade. What follows comes from archaeology, later testimony and what descendants preserved.',
		population: [{ who: 'People here', count: 'about 4,500 Massachusett people across the region in 1600, by one estimate' }]
	},
	{
		id: 'b-1547',
		stage: 1,
		years: '1547–1603',
		from: 1547,
		reign: 'Edward VI to Elizabeth I',
		title: 'A Sail on the Horizon',
		since: 'European ships now pass each summer and stop to trade. On land little has changed.',
		marks: [
			{ status: 'new', x: 262, y: 188, text: 'A European ship, seen for a few days each summer.' },
			{ status: 'still', x: 108, y: 158, text: 'The houses and fields.' }
		],
		view: [
			'The peninsula looks the same. The change is out in the bay. Every summer, hundreds of European ships fish for cod off Newfoundland, and a few work their way down this coast to trade. Some Massachusett people later said that they had taken the first one they saw for a floating island.',
			'The visitors want furs. They bring copper kettles, iron knives and glass beads. People cut the kettles up to make jewellery and arrow points, because a kettle is a lot of useful metal and they already have pots.'
		],
		family: 'The grandmother’s youngest wears a strip of copper on a cord. It was cut from a European kettle and has been traded from hand to hand for hundreds of miles. Nobody in this house has met the people who made the kettle. An uncle has seen one of their ships.',
		wider: 'England tries to settle at Roanoke, off what is now North Carolina, in the 1580s. The first group gives up. The second has vanished when a ship finally comes back for it.',
		rule: 'Three English reigns, and still no English settlement. Changes of monarch mean nothing here. What matters is what is starting to appear on the horizon.',
		population: [{ who: 'People here', count: 'about 4,500 Massachusett people across the region in 1600' }]
	},
	{
		id: 'b-1603',
		stage: 2,
		years: '1603–25',
		from: 1603,
		reign: 'James I',
		title: 'The Empty Fields',
		since: 'An epidemic has killed most of the people here. The houses are empty and the fields are weeds.',
		marks: [
			{ status: 'gone', x: 108, y: 158, text: 'The people. Their houses are empty frames.' },
			{ status: 'changed', x: 176, y: 166, text: 'The fields. Nobody has planted them.' },
			{ status: 'changed', x: 96, y: 204, text: 'The harbour. There is one canoe where there used to be many.' }
		],
		view: [
			'Nobody is living here. The fields have gone to weeds and the frames of the houses are standing with nobody in them. When Captain John Smith sailed past in 1614 he described this coast as thickly planted and full of people. Five years later you could walk along it for days and meet almost no one.',
			'The survivors have gone to join relatives further inland. Some come back in summer to fish. They are now badly outnumbered by neighbouring peoples whom the disease missed, and they have to think about whether strangers with guns might be useful.'
		],
		family: 'Eleven people lived in this house. One is left, a woman in her thirties. She knows where the seed corn is stored and which fields are hers, but she can’t work them alone. She walks inland to live with her sister-in-law.',
		wider: 'In 1620 about a hundred English settlers land forty miles south and call the place Plymouth. They build on the site of a Wampanoag town called Patuxet, where everyone had died three or four years earlier.',
		rule: 'James I is king of England. Nobody here answers to him.',
		turningPoint: {
			title: '1616–19: The Great Dying',
			text: 'Between 1616 and 1619 a disease brought by European ships goes through the coast of southern New England. Nobody is certain what it was. In some places it kills nine people in ten. There are too few left to bury the dead or plant the fields. Every English account of an empty land waiting to be used is a description of what this left behind.'
		},
		events: 'The Pilgrims at Plymouth',
		population: [{ who: 'People here', count: 'about 750 Massachusett people left in the region by 1631' }]
	},
	{
		id: 'b-1625',
		stage: 3,
		years: '1625–42',
		from: 1625,
		reign: 'Charles I, before the Civil War',
		title: 'English Settlers Build Boston',
		since: 'English settlers arrived in 1630 and built Boston on Massachusett land. The picture shows it in about 1640.',
		marks: [
			{ status: 'new', x: 151, y: 152, text: 'The meeting house, used for worship and for government.' },
			{ status: 'new', x: 98, y: 123, text: 'A windmill, moved here in 1632.' },
			{ status: 'new', x: 272, y: 74, text: 'The beacon that gives Beacon Hill its name.' },
			{ status: 'new', x: 330, y: 168, text: 'Cows on the Common.' }
		],
		view: [
			'A clergyman called William Blackstone moves here alone in about 1625, with his books and an orchard. In 1630 he invites a group of sick, thirsty settlers from across the river to share his spring. They thank him, name the place Boston after a town in Lincolnshire and leave him only fifty acres of it. He sells up and leaves within five years.',
			'What you can see by 1640 is a village of wooden houses around a plain meeting house, with a windmill, a warning beacon on the tallest hill and cows on the common. It could almost be the south Midlands. It is run by church members, and it does not tolerate disagreement.'
		],
		family: 'These are the Tews who left our English village: Nathaniel, Hannah and their children. Their house is timber with a big chimney, and colder than anything they have known. Hannah has eight children and six live to grow up, which would be remarkable in England. The water is cleaner and nobody is crowded together. The family owns the land that it works on.',
		wider: 'In 1637 the settlers and their Native allies make war on the Pequot people of Connecticut and burn several hundred men, women and children in one fort. Some of the captives are shipped to the West Indies and sold. The same ship returns to Boston in February 1638 with the first enslaved Africans recorded here.',
		rule: 'A new English king, whose Church drives these people out. In 1625 there is one Englishman on the peninsula. By 1640 it is a town.',
		turningPoint: {
			title: '1630: The English Arrive to Stay',
			text: 'In 1630 about a thousand people sail in a single fleet, with a royal charter, cattle and their own government on board. They mean to build a better England here. Around 20,000 follow in ten years. Unlike the men who go to Virginia or the Caribbean, most of them come as families, and that is why their numbers never stop growing.'
		},
		crossing: { to: 'village', text: 'The Tews’ old village is still there, and so is the brother who stayed.' },
		population: [{ who: 'People here', count: 'about 1,200 people in Boston in 1640' }]
	},
	{
		id: 'b-1642',
		stage: 4,
		years: '1642–60',
		from: 1642,
		reign: 'The Civil War and Republic',
		title: 'Boston Starts Feeding the Sugar Islands',
		since: 'The town has built wharves and ships, and sells food and timber to the Caribbean.',
		marks: [
			{ status: 'new', x: 186, y: 188, text: 'Wharves and warehouses.' },
			{ status: 'new', x: 252, y: 206, text: 'A ship loading barrels and dried fish.' },
			{ status: 'new', x: 66, y: 176, text: 'A shipyard.' }
		],
		view: [
			'When the war begins in England the flow of settlers stops overnight, and so does the money they brought with them. Cattle that sold for £20 fetch £5. Boston needs something to sell, and finds it in the Caribbean.',
			'Sugar islands grow no food. From the 1640s ships leave here with salt fish, timber, horses and barrels, and come back with sugar, molasses and credit. The cheapest, worst fish is sold to feed enslaved people. Historians broadly agree that New England’s economy was built on this.'
		],
		family: 'The Tews’ eldest son is a cooper. He makes barrels, and most of them go to Barbados. He learned to read at home. From 1647 every town of fifty households must also have a schoolteacher. The law says that this is to stop Satan keeping people from the Bible. A larger share of people can read here than in England.',
		wider: 'Between 1659 and 1661 Boston hangs four Quakers, including a woman called Mary Dyer, for coming back after being banished. Only the settlers’ own form of worship is legal.',
		rule: 'England is at war with itself and then a republic. No king has any power over Boston for eighteen years.',
		crossing: { to: 'barbados', text: 'In Barbados, almost all the land is being planted with sugar, so food has to come by sea.' },
		population: [{ who: 'People here', count: 'about 2,000 in 1650, 3,000 in 1660' }]
	},
	{
		id: 'b-1660',
		stage: 5,
		years: '1660–75',
		from: 1660,
		reign: 'Charles II, before the war of 1675',
		title: 'Two Peoples, Side by Side',
		since: 'There is a Town House, and most of the trees have been cut down for fuel.',
		marks: [
			{ status: 'new', x: 179, y: 148, text: 'The Town House, with a market below and a courtroom above.' },
			{ status: 'changed', x: 222, y: 130, text: 'The hills. The trees have been cut down for firewood.' },
			{ status: 'new', x: 96, y: 204, text: 'A canoe bringing venison and baskets to sell.' }
		],
		view: [
			'It is a proper town now, three or four thousand people and growing. There is a Town House with a market underneath and a courtroom above. The peninsula has been stripped of trees, so firewood comes in by boat.',
			'You will also see Massachusett people in the street, selling venison, baskets and brooms. Some live in what the English call praying towns, where they have adopted English clothes, farming and Christianity. In 1663 a Bible is printed near here in the Massachusett language: the first Bible printed in the Americas.'
		],
		family: 'Samuel Tew the cooper has a house with an upper floor, a feather bed and a looking glass. His wife has had nine children, and seven are alive. There is also a boy of twelve who works in the kitchen. He is enslaved. Samuel bought him off a ship from Barbados and named him Pompey, and lists him with the furniture when the house is valued.',
		wider: 'The English now outnumber Native people in southern New England by perhaps two to one. Their cattle eat the unfenced corn, and their courts decide who is at fault.',
		rule: 'The king is back in England. Boston sends a polite letter, waits as long as it can to mention his name in public and carries on as before.',
		population: [{ who: 'People here', count: 'about 3,000 rising to 4,000' }]
	},
	{
		id: 'b-1675',
		stage: 6,
		years: '1675–85',
		from: 1675,
		reign: 'Charles II, during and after the war',
		title: 'Prisoners in the Harbour',
		since: 'It is wartime. Refugees are coming in and Native prisoners are being taken out.',
		marks: [
			{ status: 'new', x: 104, y: 212, text: 'Boats taking Native Christians to Deer Island.' },
			{ status: 'new', x: 344, y: 166, text: 'Refugees from burned towns, camped on the Common.' },
			{ status: 'new', x: 272, y: 210, text: 'A ship taking captives to be sold in the Caribbean.' }
		],
		view: [
			'In June 1675 the Wampanoag leader Metacom goes to war to stop the English taking his people’s land. Refugees from burned towns are camping in Boston. The boats are carrying Native people who are on Boston’s side: Christians from the praying towns. In October 1675 the colony rounds up about 500 of them and leaves them on Deer Island in the harbour for the winter, with almost no food or shelter. Hundreds die.',
			'When the war ends, captives are sold into slavery in the West Indies and further away. Metacom’s wife and nine-year-old son are thought to be among them. His head is put on a pole at Plymouth and left there for more than twenty years.'
		],
		family: 'The Tews’ second son is killed at a river crossing in the west, and his mother now hates all Native people. For years she bought baskets from a Massachusett woman called Martha, a Christian who took no part in the war. Martha is sent to Deer Island in October and dies there in February.',
		wider: 'In 1676 the Barbados assembly bans the import of Native captives from New England. It thinks that they are too dangerous.',
		rule: 'The same king, and a war that England barely noticed.',
		turningPoint: {
			title: '1675: Metacom’s War',
			text: 'In June 1675 the Wampanoag leader Metacom, whom the English call King Philip, goes to war to stop the loss of his people’s land. In proportion to population it is one of the deadliest wars ever fought in North America. About half the English towns in New England are attacked and a dozen are destroyed. Native losses are far worse. Native people still live in southern New England afterwards, but no nation there can now stop the English taking land.'
		},
		crossing: { to: 'barbados', text: 'In Barbados that same year, the planters uncover a plot by enslaved Africans to take the island.' },
		events: 'King Philip’s War',
		population: [{ who: 'People here', count: 'about 4,500 in 1680' }]
	},
	{
		id: 'b-1685',
		stage: 7,
		years: '1685–89',
		from: 1685,
		reign: 'James II',
		title: 'A Governor With Soldiers',
		since: 'A royal governor has arrived with soldiers, a fort and an Anglican church.',
		marks: [
			{ status: 'new', x: 205, y: 176, text: 'The governor’s soldiers on the quay.' },
			{ status: 'new', x: 34, y: 133, text: 'A fort on Fort Hill.' },
			{ status: 'new', x: 246, y: 160, text: 'King’s Chapel, the first Church of England building here.' }
		],
		view: [
			'There are red coats on the wharf for the first time. The king has cancelled the charter that let Boston run itself and lumped all of New England together under Sir Edmund Andros. He bans town meetings except once a year, taxes without asking and tells people that they may not really own their land.',
			'He also takes over one of their meeting houses for Church of England services, which they think are close to Catholic, while the congregation waits outside. When word arrives in April 1689 that James has been overthrown, Boston has the governor locked up by the end of the day.'
		],
		family: 'The Tews have papers for their house going back to 1638. The governor’s clerk says that they are worthless and offers to confirm them for a fee. On 18 April 1689 Samuel, who is sixty-one, takes down his father’s sword and goes to King Street with his neighbours to arrest the governor.',
		wider: 'In England this is the Glorious Revolution. Boston had its own, with about 1,500 armed people and no deaths, and acted before it knew for certain that William had won.',
		rule: 'A very short reign that matters much more here than it did in our village. England cancels the colony’s charter and sends a governor.',
		population: [{ who: 'People here', count: 'about 6,000' }]
	},
	{
		id: 'b-1689',
		stage: 8,
		years: '1689–1702',
		from: 1689,
		reign: 'William and Mary',
		title: 'The Salem Witch Trials',
		since: 'The governor has been thrown out. Now the jail is full of accused witches.',
		marks: [
			{ status: 'new', x: 208, y: 172, text: 'The jail, full of people accused of witchcraft.', below: true },
			{ status: 'changed', x: 322, y: 208, text: 'The harbour. There are more ships and wharves.' }
		],
		view: [
			'From across the river you see a busy port of about 7,000 people, the largest English town in America. Up close it is frightened. The French and their Native allies are burning villages to the north, taxes are high and the new charter means the governor is now chosen in London.',
			'In 1692 girls in Salem, fifteen miles away, begin to have fits. By the autumn nineteen people have been hanged as witches and a man has been pressed to death with stones. Dozens more are in Boston’s jail. Then the accusations reach the governor’s wife, and it stops.'
		],
		family: 'The Tews know one of the women accused of witchcraft. For a few months anybody might be named, so they are careful about what they say at the well. In 1697 the colony holds a day of fasting and apology. One of the judges, Samuel Sewall, stands in church while his confession of guilt is read out.',
		wider: 'The new charter lets most Protestants vote if they own enough property, whether or not they belong to the church. The founders’ plan of a colony run by church members is over.',
		rule: 'New monarchs, a new charter and the first of a long series of wars with France, which is close by in Canada.',
		events: 'Salem witch trials',
		population: [{ who: 'People here', count: 'about 7,000 in 1690' }]
	},
	{
		id: 'b-1702',
		stage: 9,
		years: '1702–14',
		from: 1702,
		reign: 'Anne',
		title: 'A Wharf a Third of a Mile Long',
		since: 'A huge wharf runs out into the harbour, and the burnt streets are being rebuilt in brick.',
		marks: [
			{ status: 'new', x: 228, y: 204, text: 'Long Wharf.' },
			{ status: 'changed', x: 200, y: 166, text: 'The town centre, rebuilt in brick after the fire of 1711.' },
			{ status: 'changed', x: 179, y: 148, text: 'The Town House, rebuilt in brick. It is now called the Old State House.' }
		],
		view: [
			'A pier called Long Wharf now runs out into the harbour. Work begins in about 1710, and when it is finished it runs for around a third of a mile, with shops and warehouses down one side. Ocean-going ships can unload straight on to it at any state of the tide. There is nothing like it in the English colonies.',
			'The centre of town is new as well. A fire in October 1711 destroys about a hundred houses, and what goes up afterwards is brick. The Town House is rebuilt in 1713, and you can still visit it.'
		],
		family: 'Samuel’s grandson John Tew owns a share in a ship. His table has pewter, white bread and, on Sundays, chocolate. In 1713 bread is short, and two hundred people break into a warehouse because its owner is sending grain abroad. John does business with that merchant. Two of his cousins are in the crowd.',
		wider: 'In February 1704 French and Native fighters attack Deerfield, a hundred miles west, kill about fifty people and march over a hundred captives to Canada. In April Boston gets the first newspaper in the colonies to last.',
		rule: 'A new queen and another war with France.',
		population: [{ who: 'People here', count: 'about 9,000 in 1710' }]
	},
	{
		id: 'b-1714',
		stage: 10,
		years: '1714–27',
		from: 1714,
		reign: 'George I',
		title: 'Smallpox and Inoculation',
		since: 'A ship from Barbados has brought smallpox. An enslaved man called Onesimus knows how to fight it.',
		marks: [
			{ status: 'new', x: 330, y: 204, text: 'HMS Seahorse, kept away from the town because of smallpox.' },
			{ status: 'new', x: 104, y: 122, text: 'The Old North Church, built in 1723.' },
			{ status: 'changed', x: 228, y: 204, text: 'Long Wharf. It is finished and busy.' }
		],
		view: [
			'HMS Seahorse comes in from Barbados in April 1721 with smallpox aboard. By the following February about half the town has caught it and 844 people are dead.',
			'There is an answer, and it comes from an enslaved West African called Onesimus. He had told Cotton Mather, the minister who enslaved him, that at home people were deliberately given a mild dose so that they never caught the real thing. A doctor tries it on nearly 300 people. About 2 per cent of them die, compared with about 15 per cent of those who catch it naturally. Somebody throws a bomb through Mather’s window.'
		],
		family: 'John Tew and his wife are asked whether they want their children deliberately given a mild dose of smallpox. They say no. The idea frightens them, and they don’t trust it because it comes from an enslaved African. Two of their four children die. The family next door says yes, is shouted at in the street and loses nobody.',
		wider: 'New England outside the ports is a country of small farms. Most men own their land, there are no great estates and no lord of the manor to pay rent to.',
		rule: 'The Hanoverians inherit. Peace with France helps trade. The smallpox of 1721–22 is the exception.',
		crossing: { to: 'barbados', text: 'HMS Seahorse sailed to Boston from Barbados.' },
		population: [{ who: 'People here', count: 'about 12,000 in 1720' }]
	},
	{
		id: 'b-1727',
		stage: 11,
		years: '1727–40',
		from: 1727,
		reign: 'George II, the boom years',
		title: 'The Biggest Town in British America',
		since: 'The skyline has filled up with steeples. This is the biggest town in British America.',
		marks: [
			{ status: 'changed', x: 186, y: 136, text: 'The skyline. More than a dozen churches now have steeples or towers. A few are shown.' },
			{ status: 'changed', x: 105, y: 176, text: 'The shipyards. Boston builds more ships than anywhere else in the colonies.' },
			{ status: 'new', x: 294, y: 174, text: 'A distillery, turning Caribbean molasses into rum.' }
		],
		view: [
			'There are more than a dozen churches and about 13,000 people, more than in Manchester at the same date. Boston builds more ships than any other place in the colonies and distils more rum.',
			'The rum is made from Caribbean molasses. Some of it is drunk here, in quantities that alarm ministers. Some is sold to fishermen and in the fur trade, and some is carried to West Africa and exchanged for people. Several of the biggest fortunes in the town come partly from the slave trade.'
		],
		family: 'John Tew has wallpaper in the parlour, a tall clock and tea in china cups. An enslaved woman called Dinah sleeps in the attic and does the washing for eleven people. Her daughter was sold away from her when their last household was broken up, and now lives in Salem. About one Bostonian in ten is Black, and most of those are enslaved.',
		wider: 'Smaller ports are catching up. Newport in Rhode Island is becoming the centre of the North American slave trade, and Philadelphia is growing twice as fast as Boston.',
		rule: 'A new king. In England this is a time of cheap bread. Here it is the high point of the town’s first boom.',
		population: [{ who: 'People here', count: 'about 13,000 in 1730' }]
	},
	{
		id: 'b-1740',
		stage: 12,
		years: '1740–60',
		from: 1740,
		reign: 'George II, growth stops',
		title: 'A Town That Stops Growing',
		since: 'The town has stopped growing. War has left hundreds of widows, and a fire has destroyed 349 buildings.',
		marks: [
			{ status: 'new', x: 203, y: 170, text: 'Faneuil Hall, a market and meeting hall given to the town in 1742.' },
			{ status: 'new', x: 336, y: 166, text: 'A crowd on the Common, listening to George Whitefield.' },
			{ status: 'gone', x: 238, y: 166, text: '349 buildings, burned in the great fire of March 1760.' }
		],
		view: [
			'In October 1740 the preacher George Whitefield draws crowds of many thousands to the Common, more people than live in the town. He tells them that they need to be born again, and that many of their ministers never have been. People who have learned to question the clergy find that the habit spreads.',
			'New England men are sent to capture the French fortress of Louisbourg in 1745. They take it, and about a thousand die there, mostly of disease. Three years later London hands it back. In 1747 the Navy tries to kidnap sailors in Boston, and a crowd controls the town for three days.'
		],
		family: 'John Tew’s son went to capture Louisbourg in 1745 and died there of fever. His widow, Abigail, takes in sewing and lodgers. In 1742 there were already about 1,200 widows in Boston, and most of them were poor. When the tax collector comes she tells him that there is nothing to collect. He excuses her from paying.',
		wider: 'Further out it is the reverse. Farming families have eight or nine children and the population of New England doubles every twenty-five years or so. Sons are running out of land to inherit.',
		rule: 'The same king. In England the population is starting to climb, and here it stands still.',
		turningPoint: {
			title: 'The 1740s: Boston Stops Growing',
			text: 'In England the 1740s are when the population starts to climb. Boston does the reverse. It has the same number of people in 1760 as in 1740, because war with France kills its men, taxes drive out its tradesmen and other ports take its business. A town full of widows and people with grievances will give the king a great deal of trouble in the 1760s.'
		},
		population: [{ who: 'People here', count: 'about 16,300 in 1742, 15,600 in 1760' }]
	},
	{
		id: 'b-1760',
		stage: 13,
		years: '1760–75',
		from: 1760,
		reign: 'George III, the last king here',
		title: 'Warships in the Harbour',
		since: 'The king’s warships are in the harbour and his soldiers are camped on the Common.',
		marks: [
			{ status: 'new', x: 281, y: 218, text: 'Royal Navy warships.' },
			{ status: 'still', x: 57, y: 188, text: 'Griffin’s Wharf, scene of the Boston Tea Party in December 1773.' },
			{ status: 'new', x: 326, y: 166, text: 'Soldiers’ tents on the Common.' },
			{ status: 'still', x: 179, y: 148, text: 'The Town House. The Boston Massacre of 1770 happens just outside.' }
		],
		view: [
			'The king has sent warships. Britain has won the war against France at vast expense and wants the colonies to help to pay for it. Boston, which has had a bad twenty years, says that nobody can tax it but its own assembly.',
			'Crowds wreck the lieutenant-governor’s house in 1765. Troops arrive in 1768, in a town with one soldier for every four or five people. In March 1770 they fire into a crowd and kill five: the Boston Massacre. In December 1773, at the Boston Tea Party, men dressed up as Mohawks tip 342 chests of tea into the water, and in 1774 Parliament closes the port.'
		],
		family: 'Abigail’s son Ned Tew is a shoemaker who can’t find enough work, partly because off-duty soldiers will do it for less. His wife has stopped serving tea and makes a drink from raspberry leaves, which nobody likes. Their son is apprenticed to a printer and throws snowballs at sentries. In 1774 the port is closed and the whole street lives on donated flour.',
		wider: 'In January 1773 enslaved people in Boston petition the governor for their freedom, in the same language that the people who enslave them are using about Parliament. The assembly considers it and does nothing.',
		rule: 'The last British king to rule here. In 1760 people here celebrate his accession.',
		events: 'Boston Massacre, Boston Tea Party',
		population: [{ who: 'People here', count: 'about 16,000' }]
	},
	{
		id: 'b-1775',
		stage: 14,
		years: '1775–83',
		from: 1775,
		reign: 'War with George III',
		title: 'The Town Around You Has Burned',
		since: 'The British burned Charlestown in June 1775. In March 1776 they give up Boston and sail away.',
		marks: [
			{ status: 'changed', x: 56, y: 232, text: 'Charlestown, where you are standing. The British burned it in June 1775.' },
			{ status: 'changed', x: 332, y: 213, text: 'The British fleet. It is leaving, in March 1776.' },
			{ status: 'changed', x: 336, y: 168, text: 'The Common, dug up for trenches.' }
		],
		view: [
			'You are standing in what is left of Charlestown. On 17 June 1775 the British attack American positions on the hill just behind you, in what is known as the battle of Bunker Hill. They win, lose more than 1,000 killed and wounded and set fire to the town. Nearly 400 buildings go.',
			'Across the water most of the people have fled. The soldiers who stay are cold, so they burn fences, the pulpit of a church and about a hundred houses for fuel. On 17 March 1776 they sail away with roughly 1,000 Bostonians who have chosen the king.'
		],
		family: 'Ned Tew and his family walk out through the British lines and spend the winter in a barn. When they get home in the spring, their shop has been stripped for firewood and there is horse dung in the parlour. Ned thinks that the war is worth it. His wife, who has buried a baby in Concord, does not.',
		wider: 'Slavery ends in Massachusetts through the courts. A man called Quock Walker sues, and in 1783 the chief justice says that slavery can’t be squared with the state’s new constitution. The census of 1790 records no enslaved people here.',
		rule: 'He is still king in Britain. Here his authority ends in stages, between April 1775 and March 1776.',
		turningPoint: {
			title: '1775: The War, and the End of the Crown',
			text: 'Fighting starts at Lexington on 19 April 1775. By the next day the British army is shut up inside Boston, surrounded by thousands of farmers with guns. The British leave in March 1776 and never come back. From here on, British reigns are given only so that you can compare dates.'
		},
		crossing: { to: 'barbados', text: 'In Barbados, the food that used to come from here has stopped, and people are starving.' },
		events: 'American Revolution, Bunker Hill',
		population: [{ who: 'People here', count: 'from 16,000 to a few thousand during the siege; about 10,000 in 1780' }]
	},
	{
		id: 'b-1783',
		stage: 15,
		years: '1783–1811',
		from: 1783,
		reign: 'Independence',
		title: 'A New State House and a Shrinking Hill',
		since: 'The king’s rule has ended. There is a State House, a bridge, and a hill being dug away.',
		marks: [
			{ status: 'new', x: 272, y: 86, text: 'The State House.' },
			{ status: 'changed', x: 220, y: 132, text: 'Beacon Hill. Carts are taking the top of it away.' },
			{ status: 'new', x: 69, y: 208, text: 'The bridge to Charlestown, opened in 1786.' },
			{ status: 'new', x: 330, y: 206, text: 'Ships back from China with tea and silk.' }
		],
		view: [
			'A new building looks down on everything: the State House, finished in 1798 on Beacon Hill. Its dome is covered in wood at first and in copper from 1802, and the gold comes much later.',
			'Behind it men are digging the hill away. Over about twenty years they shift the top of it into the Mill Pond to make new land. There is also a bridge to where you are standing, opened in 1786. For a century and a half you needed the ferry.'
		],
		family: 'Ned’s son, Edward Tew, did well out of the war. He owns a brick house and calls himself a citizen. His wife has read a pamphlet on the education of girls and wants it for their daughters. Their cook, Violet, is a free Black woman. Black children are mistreated at the public schools, so in 1798 she helps other Black families to start their own.',
		wider: 'In 1807 President Jefferson bans all foreign trade, hoping to punish Britain and France. He nearly ruins New England. Ships rot at the wharves you are looking at, and merchants start to wonder what else they could do with their money.',
		rule: 'There is no king here from now on. George III is still on the throne in Britain. The United States gets its own constitution in 1788 and George Washington as president in 1789.',
		population: [{ who: 'People here', count: '18,320 in 1790, 24,937 in 1800, 33,787 in 1810' }]
	},
	{
		id: 'b-1811',
		stage: 16,
		years: '1811–20',
		from: 1811,
		reign: 'During Britain’s Regency',
		title: 'The Merchants Buy Machines',
		since: 'War has kept the ships in port, so merchants are putting their money into factories.',
		marks: [
			{ status: 'new', x: 306, y: 146, text: 'Brick terraces on Beacon Hill.' },
			{ status: 'changed', x: 250, y: 130, text: 'The hill. It is much lower than it was.' },
			{ status: 'changed', x: 330, y: 204, text: 'The merchant ships, stuck in port during the War of 1812.' }
		],
		view: [
			'The town has more than doubled since 1790. The rows of tall red houses on what is left of Beacon Hill are where the money lives, and a lot of it is looking for something new to do.',
			'In 1811 a Boston merchant called Francis Cabot Lowell visits Manchester, looks very carefully at the power looms and memorises what he can, since exporting the designs is illegal. By 1814 he has a mill running at Waltham, a few miles up the river. It takes in raw cotton at one end and turns out finished cloth at the other.'
		],
		family: 'Edward Tew, now rich, has put his money into Francis Lowell’s cotton mill. Slavery has been illegal in Massachusetts since he was a young man. The mill runs on cotton picked by enslaved people in Georgia and South Carolina, and he sees the invoices.',
		wider: 'New England’s leaders hate the war of 1812 so much that they meet in Hartford to discuss how to resist it. A few want to leave the United States. Peace is signed before they can deliver their demands, and the meeting ruins their party.',
		rule: 'In Britain the Prince Regent is standing in for his father. In Boston this is the time of President Madison, a second war with Britain and the first real factories.',
		crossing: { to: 'manchester', text: 'Francis Lowell copied his power looms from the ones he saw in Manchester.' },
		population: [{ who: 'People here', count: '43,298 in 1820' }]
	},
	{
		id: 'b-1820',
		stage: 17,
		years: '1820–30',
		from: 1820,
		reign: 'During George IV’s reign',
		title: 'Town Meeting Is Over',
		since: 'Boston is a city now, with a market hall and a dam across the bay.',
		marks: [
			{ status: 'new', x: 218, y: 174, text: 'Quincy Market, opened in 1826.' },
			{ status: 'new', x: 372, y: 181, text: 'The Mill Dam across the bay.' },
			{ status: 'changed', x: 306, y: 146, text: 'The slopes of the hill. They are now covered in houses.' }
		],
		view: [
			'For nearly two hundred years Boston has been governed by a meeting that every qualified voter could attend. By 1822 there are about 45,000 people and it has become absurd, so the town becomes a city with a mayor. Josiah Quincy, the second one, clears the slums by the dock and builds three long granite market halls. You can have lunch in them today.',
			'There is also a dam across the tidal bay to the west, opened in 1821. It was meant to power mills. It mostly turns the bay into a stinking mudflat, which is eventually filled in and becomes the most expensive address in the city.'
		],
		family: 'The Tews take in a boarder for two nights: Lydia, the nineteen-year-old daughter of a New Hampshire farmer. She is on her way to Lowell, the new mill town. She will share a boarding house with thirty others, work about seventy-three hours a week, go to evening lectures and earn more than her brothers. She plans to stay for three years.',
		wider: 'The country is moving west without them. When the Erie Canal opens in 1825, wheat from New York and Ohio undersells the stony farms of Massachusetts, and whole hill towns begin to empty.',
		rule: 'A new king in Britain that nobody here has any reason to notice. Boston stops being a town and becomes a city.',
		crossing: { to: 'manchester', text: 'Manchester’s mills use the same kind of machines, and treat their workers much worse.' },
		population: [{ who: 'People here', count: '61,392 in 1830' }]
	},
	{
		id: 'b-1830',
		stage: 18,
		years: '1830–38',
		from: 1830,
		reign: 'Up to Victoria’s coronation',
		title: 'A City Arguing About Cotton',
		since: 'Trains have arrived, and the hills you started with have nearly gone.',
		marks: [
			{ status: 'new', x: 360, y: 180, text: 'A railway crossing the mudflats.' },
			{ status: 'still', x: 272, y: 120, text: 'The State House.' },
			{ status: 'new', x: 254, y: 210, text: 'Steamboats.' },
			{ status: 'changed', x: 36, y: 160, text: 'The hills. Two of the three have been levelled.' }
		],
		view: [
			'Three railways reach the city in 1835, and the causeways that carry them cut straight across the old bay. Two of the three hills have been levelled, and the shape of the peninsula you first saw has almost disappeared under new land.',
			'In 1831 William Lloyd Garrison starts printing The Liberator here and demands the immediate end of slavery. In 1835 a crowd of well-dressed gentlemen drags him through the street with a rope round him. They are merchants and brokers, and the city’s mills run on cotton grown by enslaved people.'
		],
		family: 'The Tews have moved to the suburbs and rent their old house to three Irish families. In August 1834 a Protestant mob burns down a Catholic convent in Charlestown, about a mile behind where you are standing. The nuns and their pupils escape through the garden. After that the men in the house take turns to keep watch outside their church.',
		wider: 'The Massachusett people are still here. A few families hold on to land at Ponkapoag, south of the city, and others work in Boston as sailors, servants and labourers. The state manages their affairs, badly, and keeps announcing that they have died out. Their descendants still live in Massachusetts today.',
		rule: 'Andrew Jackson is president until 1837. Victoria’s coronation is reported in the newspapers as foreign news.',
		crossing: { to: 'barbados', text: 'In Barbados slavery is being abolished. In the United States it still has thirty years to run.' },
		events: 'The Liberator',
		population: [{ who: 'People here', count: '61,392 in 1830, about 85,000 by 1838' }]
	}
];

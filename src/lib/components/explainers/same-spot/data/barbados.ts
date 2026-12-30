import type { Stop } from './types';

/** Barbados, from the last islanders before the English to emancipation. */
export const barbados: Stop[] = [
	{
		id: 'c-1485',
		stage: 0,
		years: '1485–1547',
		from: 1485,
		reign: 'Henry VII to Henry VIII',
		title: 'The Village by the Shore',
		since: 'People have lived on this island for thousands of years. By about 1541 they will have gone.',
		marks: [
			{ status: 'still', x: 98, y: 118, text: 'A village by the shore.' },
			{ status: 'still', x: 215, y: 86, text: 'Canoes. They cross a hundred miles of open sea to the next island.', below: true },
			{ status: 'still', x: 290, y: 180, text: 'Forest, covering almost the whole island.' }
		],
		view: [
			'You are on a hillside above the west coast of a small, low island, the furthest east in the Caribbean. It is covered in forest down to the sand. By the shore there is a village, and people have lived on this island, on and off, for well over three thousand years.',
			'Between 1485 and about 1541 the island is emptied. Spanish ships are raiding the eastern Caribbean for people to enslave in mines and pearl fisheries. Some islanders are probably taken and others probably leave for islands with mountains to hide in. A Portuguese captain in the 1530s finds nobody. In 1541 a Spanish writer refers to the people of Barbados in the past tense.'
		],
		family: 'The house is a round timber frame with a palm roof and hammocks inside. The family grows cassava and catches fish and turtles. They make their griddles from clay and their tools from conch shell, because the island has no hard stone. We know a good deal about their pots and tools and almost nothing about what they thought or said.',
		wider: 'On the larger islands, Hispaniola and Cuba, most of the Taino population dies within two generations of Columbus’s arrival in 1492, from disease, forced labour and violence.',
		rule: 'No English king has any claim here. The evidence is mostly archaeology and a few lines in Spanish records, so it can’t be dated any more closely than this.',
		population: [{ who: 'People here', count: 'unknown, and none by about 1541' }]
	},
	{
		id: 'c-1547',
		stage: 1,
		years: '1547–1625',
		from: 1547,
		reign: 'Edward VI to James I',
		title: 'Eighty Years With Nobody Here',
		since: 'The village has gone. Nobody lives on the island at all.',
		marks: [
			{ status: 'gone', x: 98, y: 122, text: 'The village. The forest has grown over it.' },
			{ status: 'new', x: 262, y: 86, text: 'A passing ship. A few stop for water.' },
			{ status: 'new', x: 184, y: 226, text: 'Wild pigs, probably left by an earlier ship as food for later ones.' }
		],
		view: [
			'The village has gone and the forest has taken its place. There are cedars, mastics and fig trees with long hanging roots. Those may be the “bearded ones” the Portuguese named the island after. There are also wild pigs, probably left by a passing ship as a future food supply.',
			'Ships go by, and a few stop for water and pork. In 1625 an English captain called John Powell lands on the west coast and claims the island for King James, who has in fact just died.'
		],
		family: 'There is no house to go into. Spanish slaving raids had probably emptied the island about ninety years before the English settled.',
		wider: 'Portuguese planters in Brazil spend these years working out how to grow sugar at scale with enslaved African labour. By 1600 it is a complete system, ready to be copied.',
		rule: 'Four reigns come and go in England while nobody lives here.',
		population: [{ who: 'People here', count: 'nobody' }]
	},
	{
		id: 'c-1625',
		stage: 2,
		years: '1625–42',
		from: 1625,
		reign: 'Charles I, before the Civil War',
		title: 'Tree Stumps and Tobacco',
		since: 'The English landed in 1627 and are clearing the forest to grow tobacco and cotton.',
		marks: [
			{ status: 'new', x: 176, y: 170, text: 'A clearing full of tree stumps, planted with tobacco.' },
			{ status: 'new', x: 147, y: 122, text: 'The first settlement, now called Holetown.' },
			{ status: 'new', x: 258, y: 86, text: 'Ships from London and Bristol.' },
			{ status: 'changed', x: 330, y: 190, text: 'The forest. It still covers most of the island.' }
		],
		view: [
			'The trees are too big to clear properly, so tobacco and cotton have been planted between the stumps. The planters live in huts not much better than their servants’. In the early 1630s food runs so short that they call it the Starving Time.',
			'Most of the people you can see are young Englishmen who have signed up for between four and seven years of unpaid work in return for the voyage and a promise of land. There are also some Africans, and some Indigenous people who came from Guiana to teach the English how to farm. They were promised that they could go home, and were enslaved.'
		],
		family: 'Four men share a hut made of sticks and leaves. Three are English servants. One of them, Will, came from a village like the one in our story because there was no land for him there. He can be whipped and sold, but he goes free in two years. The fourth man is an African the English call Anthony. In 1636 the governor rules that Africans and Indigenous people brought here must serve for life.',
		wider: 'Barbados tobacco is terrible. When the price collapses in the 1630s planters switch to cotton, and by the end of the decade some of it is reaching the fustian weavers of Lancashire.',
		rule: 'A new king in England. In Barbados this is the beginning of the colony.',
		turningPoint: {
			title: '1627: The English Land',
			text: 'On 17 February 1627 about eighty English settlers come ashore. They bring ten or so Africans, captured from another ship on the way. So there is slavery here from the first day. What there isn’t yet is any plan for the island to depend on it.'
		},
		crossing: { to: 'manchester', text: 'In Manchester, weavers are using cotton like this to make fustian.' },
		population: [{ who: 'People here', count: 'about 1,800 in the early 1630s, perhaps 10,000 by 1640' }]
	},
	{
		id: 'c-1642',
		stage: 3,
		years: '1642–60',
		from: 1642,
		reign: 'The Civil War and Republic',
		title: 'Sugar',
		since: 'Sugar has arrived. The forest is coming down, and enslaved Africans are doing the work.',
		marks: [
			{ status: 'new', x: 170, y: 190, text: 'Sugar cane.' },
			{ status: 'new', x: 232, y: 142, text: 'A windmill for crushing the cane.' },
			{ status: 'new', x: 268, y: 156, text: 'The boiling house, where the juice is turned into sugar.' },
			{ status: 'new', x: 330, y: 148, text: 'The planter’s house.' }
		],
		view: [
			'Much of the forest has gone. The green is sugar cane, twice the height of a person. The windmill crushes it and the building with the smoking chimney boils the juice. Land that cost ten shillings an acre in 1640 costs thirty pounds or more a few years later.',
			'The people cutting the cane are increasingly African, brought here in chains across the Atlantic. Richard Ligon, who lived on the island from 1647 to 1650, claimed that the planters treated their indentured servants worse than the people they enslaved, because they had the servants for only a few years and the enslaved for life. In fact many of the enslaved were dead within a few years, and the planters bought more.'
		],
		family: 'Kofi was taken from the Gold Coast, now Ghana, when he was nineteen. The woman he shares a hut with comes from what is now south-east Nigeria, and they are still learning to talk to each other. The hut is sticks, mud and cane leaves. It holds a mat, a gourd and a cooking pot. At harvest they cut cane all day and then take turns at the mill for part of the night.',
		wider: 'Cromwell’s governments ship several thousand Irish and Scottish prisoners to the islands. People start to say that somebody has been “Barbadosed”. They are treated brutally. They are also freed after their term, and their children are born free.',
		rule: 'England is at war and then has no king. Nobody in London has much attention to spare while this happens.',
		turningPoint: {
			title: 'The 1640s: Sugar',
			text: 'In about 1643 planters learn how to grow and boil sugar, with help from people who know the Brazilian business. It makes more money than anything else that can be grown in English territory. The planters build mills and boiling houses, and they want a great many workers who can’t leave. In twenty years an island of small farms becomes an island of big estates, and everything on it rests on enslaving Africans.'
		},
		crossing: { to: 'boston', text: 'Boston has begun to send the food and timber that this island no longer produces.' },
		events: 'The sugar revolution',
		population: [{ who: 'People here', count: 'more Black people than white by the mid 1650s; about 40,000 to 50,000 in total by 1660' }]
	},
	{
		id: 'c-1660',
		stage: 4,
		years: '1660–85',
		from: 1660,
		reign: 'Charles II',
		title: 'The Richest Colony England Has',
		since: 'The last of the forest has gone. Cane covers everything and the enslaved people’s village has grown.',
		marks: [
			{ status: 'changed', x: 232, y: 142, text: 'Windmills. There is now one on every ridge.' },
			{ status: 'changed', x: 350, y: 220, text: 'The land on the right. It was forest and is now sugar cane.' },
			{ status: 'changed', x: 332, y: 146, text: 'The great house, rebuilt in stone.' },
			{ status: 'changed', x: 84, y: 204, text: 'The enslaved people’s village. It has more than doubled in size.' }
		],
		view: [
			'Every slope is under cane, and there are windmills on every ridge. This one small island exports more by value than all of England’s other colonies in America put together, and about 175 big planters own more than half of it.',
			'In 1661 its assembly passes the first full slave code in the English world. It describes Africans as a brutish and dangerous people, sets out punishments that include slitting the nose and burning the face, and says that an enslaver who kills an enslaved person while punishing them has committed no crime. Jamaica, South Carolina and Antigua copy it.'
		],
		family: 'Adjoa has a hut with an earth floor and a sleeping platform made of boards. Each week the estate gives her a few pints of maize and a little salt fish. She grows the rest of her food on a patch behind the hut on Sundays. She has had four children and one is alive. Many people brought here from Africa die within a few years, and the estate buys more people.',
		wider: 'In 1675 an enslaved woman reveals a plan to seize the island and crown a king called Cuffee. The authorities execute more than thirty people, several by burning them alive. Meanwhile poorer white families, with no land left to buy, are leaving for Carolina.',
		rule: 'The king returns to England, charters a company to trade in enslaved Africans and puts his brother James in charge of it.',
		population: [{ who: 'People here', count: 'about 46,000 enslaved people and 19,500 white people in 1684' }]
	},
	{
		id: 'c-1685',
		stage: 5,
		years: '1685–88',
		from: 1685,
		reign: 'James II',
		title: 'Rebels From Somerset',
		since: 'Rebels from Somerset have been sent here to do forced labour. Enslaved Africans are already working in the same fields.',
		marks: [
			{ status: 'new', x: 206, y: 196, text: 'Monmouth rebels, sent here from England to do forced labour.' },
			{ status: 'still', x: 160, y: 184, text: 'Enslaved people working in the cane.' },
			{ status: 'still', x: 84, y: 204, text: 'The enslaved people’s village.' }
		],
		view: [
			'The men being marched up from the harbour are English. They are cloth workers and farm hands who followed the Duke of Monmouth, James’s nephew, when he tried to take the throne in 1685. More than 800 prisoners are transported to the West Indies, many of them here, and sold for ten years each.',
			'They are put to work in the same fields as the enslaved Africans. The Somerset men are pardoned in 1690 after the king who sent them has been overthrown. The enslaved Africans are not freed.'
		],
		family: 'Mingo and Cubah have been on this estate for ten years. Mingo works in the boiling house, where shifts run through the night and one slip can cost a man his arm. Cubah works in the field, next to the men from Somerset. In 1684 she had a daughter, Quasheba, whose name means that she was born on a Sunday. Under the law of 1661 the baby belongs to her parents’ enslaver. The rest of this story follows Quasheba and her descendants.',
		wider: 'One of the rebels, a surgeon called Henry Pitman, steals a boat and gets home, where he publishes an account of it. James also puts up the tax on sugar, and the planters publish pamphlets complaining that they are being oppressed.',
		rule: 'A very short reign, and one of the few times that an event in England lands directly on this hillside.',
		crossing: { to: 'village', text: 'In our English village, this reign made almost no difference.' },
		population: [{ who: 'People here', count: 'about 46,000 enslaved, 19,500 white' }]
	},
	{
		id: 'c-1689',
		stage: 6,
		years: '1689–1702',
		from: 1689,
		reign: 'William and Mary',
		title: 'War, Fever and a Plot',
		since: 'A fort has gone up against the French, and the soil is starting to wash away.',
		marks: [
			{ status: 'new', x: 368, y: 100, text: 'A fort, built against the French.' },
			{ status: 'new', x: 294, y: 205, text: 'Bare soil, starting to wash away in the rain.' },
			{ status: 'still', x: 84, y: 204, text: 'The enslaved people’s village. The militia now searches it for weapons.' }
		],
		view: [
			'French privateers take the food ships, and yellow fever arrives with the troops and kills thousands. The white militia shrinks to the point where the planters are frightened of being outnumbered. Black people already outnumber white people by more than two to one.',
			'In October 1692 they discover another plan for a general rising, organised by skilled men (drivers, carpenters and coopers) who had more freedom to move around. More than 90 people are executed. A law that year promises freedom to any enslaved person who informs on a conspiracy.'
		],
		family: 'Mingo now works as a cooper, making barrels. It means that he can go to Bridgetown on Sundays, and he knew two of the men who were executed in 1692. The militia searches the family’s hut twice that winter and finds nothing. Quasheba is eight. She already works in the children’s gang, picking grass for the cattle.',
		wider: 'In 1698 Parliament opens the African trade to any English merchant who pays a duty. Merchants from Bristol and then Liverpool join the trade, and the number of people carried across the Atlantic each year rises sharply.',
		rule: 'New monarchs in England and a long war with France, which has islands just over the horizon.',
		population: [{ who: 'People here', count: 'about 42,000 enslaved people and 15,500 white people in about 1700' }]
	},
	{
		id: 'c-1702',
		stage: 7,
		years: '1702–14',
		from: 1702,
		reign: 'Anne',
		title: 'The Church Inherits a Plantation',
		since: 'The island has a stone church and an even bigger great house.',
		marks: [
			{ status: 'new', x: 78, y: 130, text: 'The parish church. Its members are white.' },
			{ status: 'changed', x: 332, y: 146, text: 'The great house. The owner lives in England and a manager runs it.' },
			{ status: 'still', x: 232, y: 142, text: 'The mill.' }
		],
		view: [
			'A stone windmill, a stone great house, a stone church: this is a settled society by now and it intends to last. The planters’ children go to school in England. Many of the richest have moved there themselves and leave the estate to a manager.',
			'In 1710 a rich planter called Christopher Codrington dies and leaves two plantations and 300 enslaved people to the Church of England’s missionary society. It hopes to run them as a Christian example. It also needs them to make a profit. For some years the people it buys are branded on the chest with the word SOCIETY.'
		],
		family: 'Quasheba is in her twenties and cuts cane in the first gang, the one with the hardest work. She was born here, and speaks a kind of English that newcomers from Africa and from Bristol both find hard to follow. She has two names, the one on her enslaver’s list and the one her mother uses. When Mingo dies, the family buries him with his pipe and his beads.',
		wider: 'Jamaica is about twenty-five times bigger, and British investors are starting to put their money there.',
		rule: 'A new queen, and another war with France.',
		population: [{ who: 'People here', count: 'about 42,000 to 45,000 enslaved' }]
	},
	{
		id: 'c-1714',
		stage: 8,
		years: '1714–27',
		from: 1714,
		reign: 'George I',
		title: 'The Second-Best Sugar Island',
		since: 'The soil is washing away faster. The estate now makes rum as well as sugar.',
		marks: [
			{ status: 'changed', x: 294, y: 205, text: 'The gullies. They have got wider and deeper.' },
			{ status: 'new', x: 296, y: 160, text: 'The still house, where rum is made.' },
			{ status: 'changed', x: 258, y: 88, text: 'The bay. Many of the ships are from New England.' }
		],
		view: [
			'About seventy years of sugar have worn out the soil. Rain has been washing bare soil into the gullies, and yields are falling. Jamaica overtakes Barbados as a sugar producer in about the 1720s. Planters here respond by making people work harder.',
			'They also make rum, from what is left over when the sugar has drained. It keeps, it travels and it can be sold in Boston, London or on the African coast.'
		],
		family: 'Quasheba’s family is having saltfish stew tonight. The fish is the broken, poor-quality stuff that Boston sells to the sugar islands. Her son is six. He carries water to the people in the field. At about ten he will join the second gang, and in his late teens the first.',
		wider: 'In the spring of 1721 a British warship leaves here for Boston with smallpox on board.',
		rule: 'A new dynasty in Britain, and peace, which is good for the sugar trade.',
		crossing: { to: 'boston', text: 'HMS Seahorse has just left here for Boston, with smallpox on board.' },
		population: [{ who: 'People here', count: 'about 45,000 to 50,000 enslaved' }]
	},
	{
		id: 'c-1727',
		stage: 9,
		years: '1727–40',
		from: 1727,
		reign: 'George II, the hungry years',
		title: 'A Hole for Every Plant',
		since: 'To save the soil, every cane plant now gets a hole dug by hand.',
		marks: [
			{ status: 'new', x: 165, y: 190, text: 'A grid of square holes, one for each cane plant.' },
			{ status: 'new', x: 214, y: 212, text: 'Women carrying dung to the field on their heads.' },
			{ status: 'new', x: 376, y: 176, text: 'Palm trees blown down by the hurricane of August 1731.' }
		],
		view: [
			'To stop the soil washing away, planters now have cane planted in a grid of square holes, each about five feet across and several inches deep. Every one is dug by hand. A gang is expected to dig perhaps a hundred per person per day, in a line, with a driver behind them holding a whip.',
			'Then each hole is filled with dung, carried on people’s heads in baskets that weigh around 70 pounds. It saves the soil, and the island goes on making sugar for another century. A plough would have spared people much of the digging. Planters hardly used them.'
		],
		family: 'Quasheba’s daughter Phibbah is twenty-one and digs cane holes in the first gang. More than half of the people in the field are women, because men are given the skilled jobs in the mill and the workshops. She was digging until a few weeks before her baby was born, and was back within a month. During the day the baby lies in the shade at the edge of the field, looked after by Quasheba, who is too worn out to dig.',
		wider: 'Sugar is so cheap in the 1730s that planters say they are ruined. That is why ordinary families in England can now afford it.',
		rule: 'A new king. In England bread is cheap and sugar is becoming an everyday thing. The sugar is grown here.',
		crossing: { to: 'manchester', text: 'In Manchester, weavers make the checked cloth that is used to buy people on the African coast.' },
		population: [{ who: 'People here', count: 'about 55,000 to 60,000 enslaved' }]
	},
	{
		id: 'c-1740',
		stage: 10,
		years: '1740–60',
		from: 1740,
		reign: 'George II, a settled island',
		title: 'Sunday Market',
		since: 'It is Sunday, and the road is full of women going to market with goods of their own.',
		marks: [
			{ status: 'new', x: 207, y: 186, text: 'Women walking to market in Bridgetown.' },
			{ status: 'still', x: 62, y: 244, text: 'Gardens behind the huts.' },
			{ status: 'changed', x: 100, y: 204, text: 'The enslaved people’s village. There are more houses than before.' }
		],
		view: [
			'It is Sunday, the one day when the mill is quiet, and the road is full. Women are walking to Bridgetown with yams, eggs, chickens and pots on their heads. They grew or made these in their own time, and they keep what they earn. The assembly keeps passing laws to stop them trading, and people in Bridgetown keep buying from them.',
			'In November 1751 a nineteen-year-old Virginian called George Washington visits with his brother. He has been an enslaver since he was eleven, when his father died and left him people. He admires the fields, goes to the theatre and catches smallpox. He recovers and is immune, so he is safe when smallpox sweeps through his army in 1776.'
		],
		family: 'Phibbah’s house has two rooms and a door that shuts. She has a bench, an iron pot, some bowls made by a woman on the next estate and a wooden box with a lock. In the box are eleven shillings that she has saved from selling eggs and yams. By law everything she has belongs to her enslaver. So far nobody has tried to take the box.',
		wider: 'In Jamaica, communities of people who escaped from slavery force the British to sign treaties with them in 1739. Barbados is flat and cleared, with nowhere to hide. People who run away mostly pass as free in Bridgetown or get on to a ship.',
		rule: 'Same king. In England this is where the population begins to climb. Here more people still die than are born, and the planters keep the numbers up by buying people from Africa.',
		turningPoint: {
			title: 'The 1740s: Most People Here Were Born Here',
			text: 'By about the middle of the century a majority of the enslaved people on Barbados have been born on the island, which happens here earlier than on any other British sugar colony. They are Barbadians. They have grandparents buried here, a language of their own and family on neighbouring estates. They have more to lose by rebelling, and many more people they can trust.'
		},
		population: [{ who: 'People here', count: 'about 63,000 enslaved and 17,000 white in the 1750s' }]
	},
	{
		id: 'c-1760',
		stage: 11,
		years: '1760–75',
		from: 1760,
		reign: 'George III, before the American War',
		title: 'The Planters at Their Richest',
		since: 'The great house has a verandah, there are mills on every side and the enslaved people’s village is still growing.',
		marks: [
			{ status: 'changed', x: 332, y: 150, text: 'The great house. It now has a verandah.' },
			{ status: 'still', x: 120, y: 126, text: 'Mills on the neighbouring estates.' },
			{ status: 'changed', x: 84, y: 204, text: 'The enslaved people’s village. It is now bigger than most English villages.' }
		],
		view: [
			'The great house has a verandah and mahogany furniture, and dinner goes on for hours. Bridgetown burns down in 1766 and is rebuilt in stone and brick.',
			'There are nearly 79,000 enslaved people on an island about the size of the Isle of Wight. Deaths still outnumber births, so the planters buy thousands more people from Africa every year.'
		],
		family: 'Phibbah’s daughter Molly is a washerwoman at the great house. She eats better than the field gang and she is on call day and night. Her daughter Hagar, who is seven, fans the dining table on Sundays. Phibbah still keeps the box. Molly has added a silver sixpence and a letter that none of them can read.',
		wider: 'At Newton plantation, in the south of the island, archaeologists have studied the people buried on the estate. Their teeth show repeated spells of near-starvation in childhood, and their bones contain lead, probably from rum. Average life expectancy at birth was in the twenties. In Jamaica in 1760, more than a thousand enslaved people rise under a leader called Tacky. It takes months to put down. In London in 1772 a judge rules that James Somerset can’t be forced back on to a ship to Jamaica, and people start to ask what that means.',
		rule: 'A new king, high sugar prices and a flood of cheap credit.',
		population: [{ who: 'People here', count: 'about 78,900 enslaved in 1774' }]
	},
	{
		id: 'c-1775',
		stage: 12,
		years: '1775–93',
		from: 1775,
		reign: 'George III, war and hurricane',
		title: 'The Hurricane of 1780',
		since: 'The hurricane of October 1780 has flattened nearly everything, in a year when people were already starving.',
		marks: [
			{ status: 'changed', x: 232, y: 142, text: 'The mill. The hurricane has torn off its sails.' },
			{ status: 'changed', x: 332, y: 142, text: 'The great house. The roof has gone.' },
			{ status: 'changed', x: 84, y: 204, text: 'The enslaved people’s village, flattened.' },
			{ status: 'new', x: 206, y: 107, text: 'Wrecked ships along the shore.' }
		],
		view: [
			'On the night of 10 October 1780 the wind takes the roof off, then the walls and then the cannon off the fort. In the morning there is hardly a leaf on the island. More than 4,300 people are dead here and about 22,000 across the Caribbean.',
			'People had been hungry for five years already. The enslavers put almost every acre under cane and had counted on buying food from Boston and Philadelphia. In the months after the storm perhaps another 5,000 enslaved people starve. Parliament sends £80,000 in relief, and it goes to the planters.'
		],
		family: 'Hagar is twenty-three. On the night of the hurricane she shelters with her two children in a cane hole, with a door pulled over them. In the morning their house has gone. Phibbah’s box is found in a ditch with the lock still shut. By December they are living on whatever they can dig up.',
		wider: 'In 1787 a committee meets in London to campaign against the slave trade. In 1789 Olaudah Equiano publishes his life story, including the day his ship anchored off Bridgetown and the buyers rushed in at the beat of a drum.',
		rule: 'The same king. The American war stops the food ships that Barbados depends on.',
		turningPoint: {
			title: '1775–81: War, Hunger and the Great Hurricane',
			text: 'For 130 years this island has relied on food from North America. When the colonies rebel it stops. The worst hurricane in the recorded history of the Atlantic follows in October 1780. Between them they kill around one in five of the enslaved population. Britain also begins, for the first time, to argue about whether this system should exist.'
		},
		crossing: { to: 'boston', text: 'In Boston, war has broken out, so the food ships have stopped.' },
		events: 'Great Hurricane of 1780',
		population: [{ who: 'People here', count: 'about 62,000 enslaved in 1786' }]
	},
	{
		id: 'c-1793',
		stage: 13,
		years: '1793–1807',
		from: 1793,
		reign: 'George III, at war with France',
		title: 'An Island Watching Haiti',
		since: 'The estate has been rebuilt. There are more soldiers, and more children in the village.',
		marks: [
			{ status: 'new', x: 364, y: 106, text: 'The garrison, with barracks for thousands of soldiers.' },
			{ status: 'new', x: 338, y: 84, text: 'Troopships in the bay.' },
			{ status: 'changed', x: 232, y: 142, text: 'The mill and boiling house, rebuilt after the hurricane.' },
			{ status: 'changed', x: 84, y: 226, text: 'The enslaved people’s village. More of its children are surviving.' }
		],
		view: [
			'The barracks to the south hold thousands of British soldiers, sent to take French islands. About half will die, mostly of yellow fever. The army also starts to buy Africans to serve as soldiers, and the planters are appalled at the sight of Black men with muskets.',
			'Everybody knows why they are nervous. In 1791 the enslaved people of French Saint-Domingue rose, and by 1804 they have beaten three empires and founded Haiti. In the great house they stop talking about it when anyone enslaved comes in. The news has already reached the village, from sailors and at the market.'
		],
		family: 'Hagar now has six children, and five are alive. The estate has started letting pregnant women stop digging a little earlier, and pays a small sum for each baby that lives. The manager has worked out that children cost him less than buying people from Africa. Until 1805, a white man who murdered an enslaved person on this island paid a fine of £15.',
		wider: 'In England about 300,000 people give up West Indian sugar in 1791 and 1792. The boycott doesn’t end the trade, but it shows Parliament how many people object to it.',
		rule: 'War with revolutionary France. In the Caribbean that means war over sugar islands, and the enslaved people of Haiti have just freed themselves.',
		events: 'Haitian Revolution',
		population: [{ who: 'People here', count: 'about 64,000 to 70,000 enslaved' }]
	},
	{
		id: 'c-1807',
		stage: 14,
		years: '1807–20',
		from: 1807,
		reign: 'George III and the Regency',
		title: 'Easter Sunday, 1816',
		since: 'It is Easter 1816. Enslaved people across the south-east of the island have risen for their freedom.',
		marks: [
			{ status: 'new', x: 384, y: 168, text: 'Fires in the cane.' },
			{ status: 'new', x: 168, y: 208, text: 'Enslaved rebels gathering under a flag.', below: true },
			{ status: 'new', x: 218, y: 176, text: 'Soldiers marching from the garrison.' },
			{ status: 'changed', x: 332, y: 146, text: 'The great house. The family has fled to Bridgetown.' }
		],
		view: [
			'On the night of 14 April 1816 fires appear on one estate after another, until about seventy are burning. This is the only large rebellion of enslaved people that Barbados ever sees, and it has been carefully planned by people who had heard that London wanted them free and that their enslavers were hiding it.',
			'It is remembered by the name of one of its leaders, Bussa. The army puts it down in a few days. About fifty are killed in the fighting. The number executed afterwards is given as 144 in one official report and 214 in other accounts, and well over a hundred are shipped away.'
		],
		family: 'Hagar’s son Thomas carries one of the rebels’ flags. He has heard people read from the newspapers that London wants them free, and he knows what the people of Haiti did. He is captured and hanged on this estate. His sister Betty Ann is thirty-nine. The overseer questions her for a week and she tells him that she knew nothing.',
		wider: 'From 1817 every enslaved person on the island must be listed by name in an official register, so that Britain can check for smuggling. For a great many people it is the first time that their name has been written in anything but an account book.',
		rule: 'The trade ends in 1807 and the king becomes incapable in 1811. For Barbados the end of the slave trade matters far more.',
		turningPoint: {
			title: '1807: The Ships Stop',
			text: 'Parliament bans the slave trade from 1807. No more people can legally be brought from Africa. On most sugar islands the enslaved population starts to shrink. Barbados was already the exception, because births among enslaved people here had begun to outnumber deaths. Slavery itself carries on, and people here begin to ask why.'
		},
		events: 'Bussa’s Rebellion',
		population: [{ who: 'People here', count: 'about 77,500 enslaved in 1817' }]
	},
	{
		id: 'c-1820',
		stage: 15,
		years: '1820–30',
		from: 1820,
		reign: 'George IV',
		title: 'The Chapel They Pulled Down',
		since: 'A mob of white islanders has pulled down the chapel that taught enslaved people.',
		marks: [
			{ status: 'gone', x: 176, y: 230, text: 'The Methodist chapel. A mob has reduced it to rubble.' },
			{ status: 'changed', x: 60, y: 204, text: 'The enslaved people’s village. Its houses are now small and wooden.' },
			{ status: 'changed', x: 150, y: 122, text: 'The edge of town. More free Black and mixed-race people live there now.' }
		],
		view: [
			'The rubble was a Methodist chapel. Its minister, William Shrewsbury, had been teaching enslaved people and was suspected of writing home about what he saw. In October 1823 a crowd of white Barbadians takes the building apart over two nights with axes and crowbars. They put up a poster congratulating themselves, and Shrewsbury escapes by boat.',
			'Under pressure, the assembly passes a new slave law in 1826. An enslaved person can now own property and give evidence in some cases. The whip stays.'
		],
		family: 'Betty Ann’s house is wooden and stands on loose stones, so it can be taken apart and moved. You still see houses built like that in Barbados. She is a field worker, and a member of the Methodist chapel until it is destroyed. The clothes on her line are cotton, printed in Manchester. Her mother Hagar, who is nearly seventy, tells the children about the hurricane of 1780.',
		wider: 'In Demerara in August 1823 about 10,000 enslaved people strike for their freedom. Hundreds are killed. A missionary called John Smith is sentenced to death for encouraging them, dies in jail and becomes a martyr in Britain.',
		rule: 'A new king. London starts to tell the colonies to treat enslaved people better, and the colonies take it as an insult.',
		population: [{ who: 'People here', count: 'about 78,000 to 81,000 enslaved, 14,500 white and 4,500 free Black and mixed-race people' }]
	},
	{
		id: 'c-1830',
		stage: 16,
		years: '1830–34',
		from: 1830,
		reign: 'William IV, before emancipation',
		title: 'A Hurricane and the Abolition Act',
		since: 'A hurricane killed about 1,500 people in 1831. In 1833 Parliament votes to end slavery.',
		marks: [
			{ status: 'changed', x: 232, y: 142, text: 'The mill, damaged by the hurricane of August 1831.' },
			{ status: 'changed', x: 332, y: 142, text: 'The great house. Its roof has gone again, and the owner is in debt.' },
			{ status: 'changed', x: 84, y: 204, text: 'The enslaved people’s village, damaged by the storm.' }
		],
		view: [
			'On 11 August 1831 another great hurricane flattens the island and kills about 1,500 people. The planters rebuild on borrowed money. They can all see that the next thing coming will be from London.',
			'In August 1833 Parliament passes the Act to abolish slavery. It gives £20 million in compensation, and every penny goes to the enslavers. Barbados gets about £1.7 million of it. The claim forms list people by category and value. The Church of England’s society is paid for the people at Codrington.'
		],
		family: 'Betty Ann’s nephew can read. After dark he reads the newspaper aloud to a dozen people in her house, which could get all of them whipped. They want to know what an “apprentice” will be. One man asks what the enslavers are being compensated for, when the people who did the work get nothing.',
		wider: 'At Christmas 1831 as many as 60,000 enslaved people in Jamaica go on strike under a Baptist deacon called Sam Sharpe. Over 300 are hanged. It persuades a lot of people in London that slavery will end soon, one way or another.',
		rule: 'The last four years of legal slavery. In England they are the years of the Reform Act.',
		population: [{ who: 'People here', count: 'about 83,000 enslaved in 1834' }]
	},
	{
		id: 'c-1834',
		stage: 17,
		years: '1834–38',
		from: 1834,
		reign: 'William IV and the young Victoria',
		title: 'The First of August',
		since: 'On 1 August 1838 everyone here is free at last. The same family still owns the land.',
		marks: [
			{ status: 'new', x: 212, y: 176, text: 'People walking to church, all of them free.' },
			{ status: 'still', x: 232, y: 142, text: 'The mill.' },
			{ status: 'still', x: 332, y: 146, text: 'The great house.' },
			{ status: 'changed', x: 84, y: 204, text: 'The village. People own their houses, but the estate owns the ground under them.' }
		],
		view: [
			'It is 1 August 1838, five weeks after Victoria was crowned, and the road is full of people in their best clothes. The bell is ringing for church and for once it isn’t for work. The four years of unpaid “apprenticeship” are over. Everyone you can see is free.',
			'The same family owns the great house, the mill and the cane. No land has been set aside and nobody has been offered any. On an island where every acre is already owned, most people have to go on working for the same estate, for wages it sets.'
		],
		family: 'Betty Ann is sixty-one. This morning she puts on a white dress and walks to church with her children and grandchildren. She is the first woman in her family to be free since Cubah was brought here in the 1670s. The ground under her house still belongs to the estate, so she can only stay if she works there. On Monday she will be back in the cane, and this time she will be paid.',
		wider: 'Planters in Trinidad and British Guiana are short of workers and pay more, so tens of thousands of Barbadians will leave to work there over the next few decades. The planters will ask the government to stop them.',
		rule: 'Victoria is crowned on 28 June 1838. This stop runs on for five more weeks, to the most important day in the island’s history.',
		turningPoint: {
			title: '1834: Freedom, With Conditions',
			text: 'Slavery ends in law on 1 August 1834. Everyone over six then becomes an “apprentice”, who must work up to 45 hours a week for the same enslaver without pay. It is meant to last until 1840. People resist it and campaigners expose it, and it collapses early.'
		},
		crossing: { to: 'manchester', text: 'Manchester’s mills are busier than ever. Their cotton is still grown by enslaved people in the American South.' },
		events: 'Emancipation',
		population: [{ who: 'People here', count: 'about 83,000 people freed in 1834, on paper' }]
	}
];

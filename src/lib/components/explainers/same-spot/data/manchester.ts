import type { Stop } from './types';

/** Manchester, from market town to mill city. */
export const manchester: Stop[] = [
	{
		id: 't-henry-vii',
		stage: -11,
		years: '1485–1509',
		from: 1485,
		reign: 'Henry VII',
		title: 'A Market Town You Can Cross in Ten Minutes',
		since: 'A town of perhaps 2,000 people: a few streets, one very large church and fields behind.',
		marks: [
			{ status: 'still', x: 94, y: 122, text: 'The Collegiate Church, being rebuilt. It is now Manchester Cathedral.' },
			{ status: 'still', x: 200, y: 168, text: 'Timber-framed houses.' },
			{ status: 'still', x: 330, y: 128, text: 'Fields. They start where the gardens end.' },
			{ status: 'still', x: 32, y: 188, text: 'The stone bridge to Salford.' }
		],
		view: [
			'You are on the Salford bank of the River Irwell, looking across at Manchester. It is a few streets of timber houses around one very large church, with fields behind. Perhaps 2,000 people live here. There is no mayor and no council. A manor court runs the place, as it would run a village.',
			'The church is covered in scaffolding, because there is money about. Its warden is James Stanley, whose family’s soldiers decided the battle of Bosworth by joining Henry at the last minute. The new king’s mother is married to the head of that family.'
		],
		family: 'The Hulmes weave cloth in the front room of their house on Long Millgate. It is wool or linen. Cotton comes from the far end of the Mediterranean and they may never have touched it. A loom, a spinning wheel, a few pots and a bed are most of what they own. They work at home, and Ralph Hulme decides when the day starts.',
		wider: 'London has around 50,000 people, and it is the only place in England that a visitor from Italy or Flanders would call a city.',
		rule: 'The starting point. Henry Tudor beats Richard III at Bosworth in August 1485, and everything after this is measured against what you see here.',
		population: [{ who: 'England', count: 'about 2.2 million' }, { who: 'Manchester', count: 'perhaps 2,000' }]
	},
	{
		id: 't-henry-viii-early',
		stage: -10,
		years: '1509–34',
		from: 1509,
		reign: 'Henry VIII, before the break with Rome',
		title: 'A Free School and Woollen “Cottons”',
		since: 'The church is finished, and there is a free school beside it.',
		marks: [
			{ status: 'new', x: 149, y: 174, text: 'The grammar school. It charges no fees.' },
			{ status: 'new', x: 356, y: 132, text: 'Woollen cloth hung out to dry.' },
			{ status: 'changed', x: 94, y: 122, text: 'The church. The rebuilding is finished.' }
		],
		view: [
			'The scaffolding is down, and the church is one of the finest in the north. Beside it is a new building: a grammar school, endowed in 1515 by Hugh Oldham, a local man who had become Bishop of Exeter. It teaches boys Latin and charges no fees.',
			'The long white lines in the fields are cloth, stretched out to dry. The town’s speciality is a fluffy woollen cloth known, confusingly, as “cottons”. There is no cotton in it at all.'
		],
		family: 'The Hulmes are doing well enough to think about the new school for their youngest boy. If he learns Latin he can become a priest. It is respected, it pays and he would never have to weave.',
		wider: 'London is growing quickly, and most of the country’s cloth goes out through it to Antwerp. Some of Manchester’s cloth goes the same way.',
		rule: 'Henry VIII becomes king at seventeen. England is still a Catholic country and he is a keen Catholic.',
		population: [{ who: 'England', count: 'about 2.4 million' }, { who: 'Manchester', count: 'perhaps 2,000' }]
	},
	{
		id: 't-henry-viii-late',
		stage: -9,
		years: '1534–47',
		from: 1534,
		reign: 'Henry VIII, after the break with Rome',
		title: 'The Fairest Town in Lancashire',
		since: 'There are more houses and a bigger market. Losing the monasteries has hardly touched this town.',
		marks: [
			{ status: 'changed', x: 212, y: 168, text: 'The main street. There are more houses than there were.' },
			{ status: 'changed', x: 300, y: 190, text: 'The market. Buyers come from all over the north.' }
		],
		view: [
			'Henry’s Reformation makes less difference here than you might expect. There was no abbey in the town to pull down. John Leland, touring England for the king in about 1536, calls Manchester the best built, busiest and most populous town in Lancashire. The other towns in Lancashire were very small.',
			'It has been too popular in one respect. The town had been named as a sanctuary, where certain criminals could live safe from arrest. The residents complain about living among thieves and debtors, and in 1541 it is moved to Chester.'
		],
		family: 'The Hulmes have a boy at the grammar school learning Latin, but there are now far fewer jobs for priests. His mother used to light a candle in front of a statue of St Mary. That is now forbidden. His father’s cloth is selling well, so the boy will probably end up at the loom.',
		wider: 'London’s monasteries become warehouses, houses for courtiers and in one case a tennis court. A third of the land inside the City changes hands.',
		rule: 'Henry wants to end his marriage because he has no son. The Pope refuses to allow it, so Henry makes himself head of the Church in England and grants his own divorce.',
		turningPoint: {
			title: 'The 1530s: The Break With Rome',
			text: 'Henry makes himself head of the English Church in 1534. Within six years every monastery in the country has been closed and its land taken, which is the largest transfer of property since the Norman Conquest. Religion had also been the calendar, the welfare system and most of the entertainment, so this reaches people who have never thought about the Pope in their lives.'
		},
		population: [{ who: 'England', count: 'about 2.7 million' }, { who: 'Manchester', count: 'more than 2,000' }]
	},
	{
		id: 't-edward-vi',
		stage: -8,
		years: '1547–53',
		from: 1547,
		reign: 'Edward VI',
		title: 'The College Is Closed',
		since: 'The priests who ran the church have been turned out, and carts are taking their goods away.',
		marks: [
			{ status: 'changed', x: 65, y: 160, text: 'The college next to the church. The priests who lived there have been turned out.' },
			{ status: 'changed', x: 94, y: 122, text: 'The church. Its silver and its statues have been taken.' },
			{ status: 'new', x: 279, y: 158, text: 'A tall timber house by the market. It still exists, as a pub called the Old Wellington.' }
		],
		view: [
			'The big church has lost its priests. It was run by a college of clergy, and in 1547 the government dissolves it along with nearly every similar foundation in England. The lands go to the crown. The priests’ house, next door, ends up with the Earl of Derby.',
			'For the town this means one overworked minister and a very large, very bare building. The silver is taken too. Meanwhile business carries on, and in 1552 somebody puts up a timber house by the market that is still there: it is now a pub called the Old Wellington.'
		],
		family: 'The cloth trade booms and then collapses in 1551, when the coinage loses its value and the merchants of Antwerp stop buying. The Hulmes have a loft full of cloth and nobody to sell it to. It is the first time that a crisis abroad has left them short of food.',
		wider: 'London’s Protestants are the most enthusiastic in England. Refugees from France and the Low Countries open their own churches there, and bring new kinds of weaving with them.',
		rule: 'Henry’s son is nine when he inherits. The men ruling in his name are committed Protestants, and they go much further than Henry did.',
		population: [{ who: 'England', count: 'about 2.9 million' }, { who: 'Manchester', count: 'more than 2,000' }]
	},
	{
		id: 't-mary-i',
		stage: -7,
		years: '1553–58',
		from: 1553,
		reign: 'Mary I',
		title: 'The Priests Come Back',
		since: 'The priests are back and Catholic processions have started again. In 1557 a fever begins killing people.',
		marks: [
			{ status: 'changed', x: 65, y: 160, text: 'The college. The priests are back.' },
			{ status: 'new', x: 108, y: 178, text: 'A Catholic procession.' },
			{ status: 'new', x: 38, y: 165, text: 'Graves from the fevers of 1557 to 1559.' }
		],
		view: [
			'Mary restores the college, and some of the old priests return to their old seats. Lancashire is pleased. This is one of the most Catholic counties in England and will go on being so, stubbornly, for generations.',
			'The town also has the other sort. John Bradford grew up here and was one of the best-known Protestant preachers in the country. In July 1555 he is burned at Smithfield in London. People in the street remember him as a boy.'
		],
		family: 'The Hulmes are divided. The grandmother goes to mass every morning and is glad to have it back. Her eldest grandson agrees with John Bradford and owns one of his letters, which could get him arrested.',
		wider: 'The London burnings are meant to frighten people out of heresy. They leave behind a book instead: John Foxe’s account of the martyrs, which is in half the churches in England by the 1580s.',
		rule: 'Edward dies at fifteen. After nine days of Lady Jane Grey, his Catholic half-sister takes the throne and sets about reversing everything.',
		population: [{ who: 'England', count: 'about 3.1 million' }, { who: 'Manchester', count: 'more than 2,000' }]
	},
	{
		id: 't-elizabeth-early',
		stage: -6,
		years: '1558–88',
		from: 1558,
		reign: 'Elizabeth I, the settled years',
		title: 'An Inspector for the Cloth',
		since: 'A government inspector is measuring the cloth, and the town is growing.',
		marks: [
			{ status: 'new', x: 223, y: 184, text: 'An official measuring cloth and stamping it.' },
			{ status: 'changed', x: 300, y: 168, text: 'The main street, longer again as trade grows.' },
			{ status: 'changed', x: 94, y: 122, text: 'The church. The queen refounds its college in 1578.' }
		],
		view: [
			'Manchester is making enough cloth for the government to worry about its quality. An Act of 1566 puts an official in the town to measure each piece and stamp it. The local reputation is for cloth that has been stretched until it looks longer than it is.',
			'The college has been let go to ruin by an absentee warden, and the townspeople petition the queen about him. In 1578 she refounds it.'
		],
		family: 'The Hulmes have a chimney and a feather bed. James Hulme has two apprentices, and he buys linen yarn from Ireland as well as local wool. Once the inspector arrives he can no longer stretch his cloth to make it look longer. He complains about the fee, and then finds that stamped cloth sells for more.',
		wider: 'London has passed 100,000. It has permanent theatres from the 1570s, and preachers who say that God sends the plague to punish people for going to them.',
		rule: 'The third change of official religion in twelve years, and the one that sticks.',
		population: [{ who: 'England', count: 'about 3.1 million' }, { who: 'Manchester', count: 'about 2,000 to 3,000' }]
	},
	{
		id: 't-elizabeth-late',
		stage: -5,
		years: '1588–1603',
		from: 1588,
		reign: 'Elizabeth I, war and hunger',
		title: 'A Famine, and Dr Dee',
		since: 'The town is short of food, and hungry soldiers keep marching through on their way to Ireland.',
		marks: [
			{ status: 'changed', x: 65, y: 160, text: 'The college. It is in debt, and Dr John Dee is in charge of it.' },
			{ status: 'new', x: 110, y: 174, text: 'Recruits marching to the war in Ireland.' }
		],
		view: [
			'The new warden of the church, installed in February 1596, is Dr John Dee: mathematician, astrologer and a man widely believed to talk to angels. He finds a college with debts, a hostile staff and a town in the middle of a famine.',
			'Soldiers keep coming through, because Manchester is on the road to Chester and the boats for Ireland. In years when bread costs double, the town has to feed several hundred recruits at a time.'
		],
		family: 'The Hulmes run out of bread and live on oatcakes, and then on fewer oatcakes. They send one apprentice home because they can’t feed him. A neighbour believes that her child is possessed by a demon and asks Dr Dee to help. He tells her to find a preacher.',
		wider: 'London is at about 200,000 people and the plague of 1592–93 closes its theatres for most of two years. Shakespeare publishes two long poems while they are shut.',
		rule: 'The same queen, in much harder times. The Armada of 1588 begins fifteen years of war, and then the harvests fail.',
		turningPoint: {
			title: 'The 1590s: The Parish Becomes the Safety Net',
			text: 'The population has grown by nearly half since the 1530s and wages have not kept up with prices. When four harvests in a row fail in the 1590s, people starve in parts of England. The answer is the Poor Law of 1598 and 1601: every parish must tax its better-off residents to support its poor. That system lasts until 1834, so it shapes nearly everything that follows.'
		},
		population: [{ who: 'England', count: 'about 3.9 million' }, { who: 'Manchester', count: 'about 2,000 to 3,000' }]
	},
	{
		id: 't-james-i',
		stage: -4,
		years: '1603–25',
		from: 1603,
		reign: 'James I',
		title: 'Plague, Then a New Kind of Cloth',
		since: 'Plague kills about a quarter of the town in 1605. Afterwards the weavers start using cotton.',
		marks: [
			{ status: 'new', x: 340, y: 132, text: 'Huts for people with plague, outside the town.' },
			{ status: 'new', x: 222, y: 184, text: 'Packhorses bringing bales of cotton.' }
		],
		view: [
			'In about 1605 plague kills something like a quarter of the town. The sick are moved out to cabins, the market stops and the graves are dug in a field.',
			'The town recovers fast, partly thanks to a new product. Fustian is a tough cloth with a linen warp and a cotton weft, brought to England by refugees from the Low Countries. By the 1620s Manchester is known for it. This time the cotton is real, and it comes by way of London from Turkey and Cyprus.'
		],
		family: 'Most of the Hulmes die in the plague of 1605, and the house stands empty for a year with a cross painted on the door. A cousin called Adam Hulme moves in, because the loom is still there. He learns to weave fustian, using cotton for the first time. People in this house will work with cotton for the next two centuries.',
		wider: 'London loses about 30,000 people to plague in 1603 and 35,000 more in 1625, and is bigger than ever within a couple of years each time.',
		rule: 'The Tudors run out and the King of Scotland inherits. In this reign the English also begin to settle in America.',
		population: [{ who: 'England', count: 'about 4.2 million' }, { who: 'Manchester', count: 'about 3,000' }]
	},
	{
		id: 't-charles-i',
		stage: -3,
		years: '1625–42',
		from: 1625,
		reign: 'Charles I, before the Civil War',
		title: 'The Merchants Take Over the Cloth',
		since: 'The plague huts have gone, and merchants who buy and sell cloth have built bigger houses.',
		marks: [
			{ status: 'new', x: 331, y: 158, text: 'Merchants’ houses, larger and with more glass.' },
			{ status: 'changed', x: 94, y: 122, text: 'The church. The king refounds its college in 1635.' },
			{ status: 'new', x: 216, y: 186, text: 'Packhorses leaving for London with finished cloth.' }
		],
		view: [
			'Some people here are getting rich. Men like Humphrey Chetham buy cloth from weavers all over the district, finish it and sell it in London. Chetham becomes so rich that the king fines him for refusing a knighthood.',
			'It is also a very Protestant town now, with long sermons and strict Sundays, surrounded by countryside that is still half Catholic. In 1635 the king refounds the college yet again. People here are openly critical of the king’s government.'
		],
		family: 'Adam Hulme used to buy his own yarn and sell his own cloth. Now a merchant’s man brings him the cotton and collects the finished cloth. Adam no longer has to find buyers or risk being left with unsold cloth. The merchant sets the price.',
		wider: 'London is on its way to 350,000 people. Coffee has not arrived, tea has not arrived and sugar is a luxury. Tobacco is everywhere.',
		rule: 'Charles believes that kings answer only to God. From 1629 he rules for eleven years without calling Parliament.',
		crossing: { to: 'barbados', text: 'Some of the cotton reaching England in the 1630s is grown in Barbados, by English servants and enslaved Africans.' },
		population: [{ who: 'England', count: 'about 4.7 million' }, { who: 'Manchester', count: 'about 3,000 to 4,000' }]
	},
	{
		id: 't-civil-war',
		stage: -2,
		years: '1642–49',
		from: 1642,
		reign: 'Charles I and the Civil War',
		title: 'The First Man Killed',
		since: 'The town is under siege. The king’s guns are on your side of the river.',
		marks: [
			{ status: 'new', x: 58, y: 174, text: 'A barricade across the bridge.' },
			{ status: 'new', x: 166, y: 234, text: 'Royalist guns on the Salford bank, where you are standing.' },
			{ status: 'new', x: 336, y: 136, text: 'Huts for people with plague again, in 1645.' }
		],
		view: [
			'In July 1642, before the war has officially begun, a Royalist nobleman comes to seize the town’s gunpowder. In the scuffle a linen weaver called Richard Percival is shot dead. He is usually counted as the first casualty of the Civil War.',
			'In late September the Royalists come back with several thousand men and set up their guns about where you are standing. The town has mud walls, chains across the streets and a German engineer. It holds out for a week in the rain and the besiegers go home. Then in 1645 the plague returns, and does more harm than the siege.'
		],
		family: 'During the siege Adam Hulme’s son stands guard on the mud wall with a borrowed musket, and his wife carries bread to the men beside him. Trade with London stops, so there is no cotton to weave. In 1645 the plague comes back. The constables shut the family inside the house, seven of them, and four die.',
		wider: 'London backs Parliament from the start. It pays for the war, digs eleven miles of earthworks around itself and never sees a battle.',
		rule: 'Manchester supports Parliament, and the war reaches it early. After the siege of 1642, trade with London is cut off for months at a time. The king is put on trial by Parliament’s army and beheaded in January 1649.',
		turningPoint: {
			title: '1642: The War Comes to the Door',
			text: 'King and Parliament go to war in August 1642, over who controls taxes, the army and the Church. A larger share of the population probably dies in the next nine years, across Britain and Ireland, than in the First World War. In Manchester it begins with a siege.'
		},
		events: 'English Civil War',
		population: [{ who: 'England', count: 'about 5.1 million' }, { who: 'Manchester', count: 'about 3,000 to 4,000' }]
	},
	{
		id: 't-republic',
		stage: -1,
		years: '1649–60',
		from: 1649,
		reign: 'The Republic',
		title: 'A Free Library and a Member of Parliament',
		since: 'The siege is long over. The old college is now a school and a free library.',
		marks: [
			{ status: 'changed', x: 65, y: 160, text: 'The old college. It is now Chetham’s: a school for poor boys and a free library.' },
			{ status: 'new', x: 122, y: 182, text: 'Chetham’s schoolboys in their blue coats.' },
			{ status: 'changed', x: 300, y: 168, text: 'The street, with the damage from the siege repaired.' }
		],
		view: [
			'Humphrey Chetham died in 1653 and left his fortune to the town. The old college buildings are now a school for poor boys and a library open to anyone. It is still a library today.',
			'In 1654 Manchester gets its first MP, a local officer called Charles Worsley. He becomes one of Cromwell’s major-generals, army officers sent to govern the regions, and closes a great many alehouses. He dies at thirty-four, reportedly of overwork.'
		],
		family: 'One of the Hulme boys has a place at Chetham’s school, with a blue coat and free meals. He learns to read and write, and at fourteen he is apprenticed to a tailor. His father misses the alehouse, which Worsley has closed.',
		wider: 'London’s first coffee house opens in 1652. The theatres have been closed since 1642.',
		rule: 'There is no monarch for eleven years. Oliver Cromwell rules as Lord Protector from 1653 until he dies in 1658, and the whole thing falls apart soon afterwards.',
		population: [{ who: 'England', count: 'about 5.3 million' }, { who: 'Manchester', count: 'a few thousand' }]
	},
	{
		id: 't-charles-ii',
		stage: 0,
		years: '1660–85',
		from: 1660,
		reign: 'Charles II',
		title: 'The King Is Back and the MP Has Gone',
		since: 'The town is celebrating the king’s return. It has lost its MP, because Cromwell’s changes have been cancelled.',
		marks: [
			{ status: 'new', x: 210, y: 186, text: 'The town’s water supply, running with wine for the coronation.', below: true },
			{ status: 'changed', x: 94, y: 122, text: 'The church. It has its bishops back.' },
			{ status: 'changed', x: 300, y: 168, text: 'The houses. They now fill the whole street.' }
		],
		view: [
			'Manchester celebrates the coronation in 1661 by making the public water conduit run with wine. It then discovers what it has lost. The Restoration takes away the MP that Cromwell gave it, and it will be 1832 before it has another.',
			'The college of clergy is restored too. The town’s most popular preacher, Henry Newcome, is forced out in 1662 because he won’t accept the new rules. This is a prosperous town with a lot of strict Protestants in it, and many of them go on listening to Newcome in private.'
		],
		family: 'The loom still takes up the Hulmes’ best room. Samuel Hulme weaves fustian for a dealer, who supplies the cotton and buys the finished cloth. His wife and children prepare the cotton and wind the yarn. They work at home, and Samuel decides when the day starts.',
		wider: 'London has getting on for half a million people. The plague of 1665 kills about 100,000 of them. The fire of 1666 then destroys more than 13,000 houses, and the City is rebuilt in brick.',
		rule: 'The monarchy is back after eleven years of republic. The bishops, the prayer book and the squires get back most of what they had lost.',
		population: [{ who: 'England', count: 'about 5.1 million' }, { who: 'Manchester', count: 'a few thousand' }]
	},
	{
		id: 't-james-ii',
		stage: 1,
		years: '1685–88',
		from: 1685,
		reign: 'James II',
		title: 'Henry Newcome Preaches in Public',
		since: 'Crowds are going to the races and to a barn where Henry Newcome can preach again. The buildings haven’t changed.',
		marks: [
			{ status: 'changed', x: 362, y: 176, text: 'The barn. Henry Newcome’s followers can now fill it openly.' },
			{ status: 'new', x: 268, y: 108, text: 'Horse racing on Kersal Moor.' }
		],
		view: [
			'There is horse racing out on Kersal Moor by 1687, and Henry Newcome is preaching in public again.',
			'Newcome was the town’s most popular minister until 1662, when the government threw out clergy who wouldn’t conform. For most of the years since then his followers have had to be careful. When James suspends the penalties in 1687, they fit out a barn and fill it.'
		],
		family: 'The Hulmes are among Henry Newcome’s followers and can now walk to the barn in daylight. At work nothing has changed. Their cotton still comes from Cyprus and Turkey by way of London. Within fifty years most of it will be grown by enslaved people in the Caribbean.',
		wider: 'London is filling up with Huguenots, Protestants escaping persecution in France. Tens of thousands settle over the next few decades, many of them silk weavers in Spitalfields.',
		rule: 'James is Catholic in a mostly Protestant country. In November 1688 his Protestant son-in-law, William of Orange, invades from the Netherlands and James flees to France.',
		population: [{ who: 'England', count: 'about 4.9 million' }, { who: 'Manchester', count: 'under 10,000' }]
	},
	{
		id: 't-william-mary',
		stage: 2,
		years: '1689–1702',
		from: 1689,
		reign: 'William and Mary',
		title: 'The First Brick Fronts',
		since: 'The first brick houses have gone up, and the Dissenters have a chapel.',
		marks: [
			{ status: 'new', x: 326, y: 168, text: 'Brick houses, built by the richer cloth dealers.' },
			{ status: 'new', x: 358, y: 170, text: 'The Dissenters’ chapel. Dissenters are Protestants who worship outside the Church of England.' }
		],
		view: [
			'Red has started to appear among the black and white. The more successful cloth dealers are replacing timber houses with brick ones, with flat fronts and rows of matching windows. Celia Fiennes, who rode all over England and wrote down what she saw, came through in 1698 and thought the town looked well built and prosperous.',
			'Newcome’s followers now have a proper chapel, opened in 1694.'
		],
		family: 'The dealer who employs the Hulmes has moved into one of the new brick houses. He still knows them by name and buys his food at the same market. The new chapel is five minutes’ walk away and the whole family can go to it openly.',
		wider: 'London has about 600,000 people in 1700, more than one in ten of everyone in England. The Bank of England opens in 1694, and in 1695 the law licensing printed news lapses, so newspapers multiply.',
		rule: 'Parliament gives James II’s daughter Mary and her husband William the throne in February 1689. William rules alone after Mary dies in 1694.',
		turningPoint: {
			title: '1689: The State Gets Bigger',
			text: 'Parliament now meets every year and William is at war with France for most of his reign. Paying for that war needs regular taxes, long-term government borrowing and officials to run both. For ordinary people this is the start of a government that turns up at the door.'
		},
		population: [{ who: 'England', count: 'about 4.9 million' }, { who: 'Manchester', count: 'under 10,000' }]
	},
	{
		id: 't-anne',
		stage: 3,
		years: '1702–14',
		from: 1702,
		reign: 'Anne',
		title: 'Two Churches, Two Parties',
		since: 'A second church has been built, with a smart new square.',
		marks: [
			{ status: 'new', x: 250, y: 118, text: 'St Ann’s Church.' },
			{ status: 'new', x: 312, y: 186, text: 'St Ann’s Square, where well-off people come to walk.' }
		],
		view: [
			'St Ann’s Church was consecrated in 1712, and a smart square is being laid out in front of it on what used to be a cornfield. The new church is in the latest classical style, and the people who paid for it are mostly Whigs. The old church is solidly Tory.',
			'People tend to go to the church that matches their politics.'
		],
		family: 'The Hulmes can’t vote, because Manchester has no MP. They argue about politics all the same: pamphlets are cheap, sermons are political and there is always someone at the alehouse who can read. When the war disrupts trade there is no cotton, so in some weeks there is no work at all.',
		wider: 'London gets its first daily newspaper in 1702 and The Spectator in 1711, both read in hundreds of coffee houses. The rebuilt St Paul’s Cathedral is declared finished in 1711.',
		rule: 'A new queen, another long war with France, and elections roughly every two years.',
		population: [{ who: 'England', count: 'about 5.2 million' }, { who: 'Manchester', count: 'under 10,000' }]
	},
	{
		id: 't-george-i',
		stage: 4,
		years: '1714–27',
		from: 1714,
		reign: 'George I',
		title: 'A Chapel Wrecked by a Mob',
		since: 'A mob has wrecked the Dissenters’ chapel. New streets are spreading behind it.',
		marks: [
			{ status: 'changed', x: 358, y: 170, text: 'The Dissenters’ chapel, wrecked by a mob in June 1715.' },
			{ status: 'new', x: 200, y: 150, text: 'A second row of brick houses.' },
			{ status: 'still', x: 343, y: 128, text: 'Cloth stretched out to dry and bleach.' }
		],
		view: [
			'In June 1715 a crowd shouting for the exiled Stuarts wrecks the Dissenters’ chapel. The government responds with the Riot Act, which lets magistrates use force on any crowd that hasn’t gone home within an hour of being told to.',
			'After that the town gets on with making money. When Daniel Defoe passes through in the 1720s he calls it one of the greatest “mere villages” in England. He means it literally: about 10,000 people, with the legal standing of a hamlet.'
		],
		family: 'Joseph Hulme repairs the chapel’s benches after the riot, with money from the government. Trade is good. Printed all-cotton cloth is banned from 1722, so people buy Manchester’s mixture of cotton and linen in its place. Joseph takes on an apprentice, who sleeps under the loom.',
		wider: 'In London, thousands of investors lose money when the South Sea Company’s share price collapses in 1720. Grand new squares are going up in the West End while the East End fills with workshops.',
		rule: 'Anne has no surviving children. The crown passes to her closest Protestant relative, a German prince called George. The Whig party then stays in power for decades.',
		population: [{ who: 'England', count: 'about 5.3 million' }, { who: 'Manchester', count: 'about 10,000 in 1717' }]
	},
	{
		id: 't-george-ii-early',
		stage: 5,
		years: '1727–40',
		from: 1727,
		reign: 'George II, the cheap-bread years',
		title: 'Boats From the Sea',
		since: 'Boats can now reach the town from the sea, so there is a quay.',
		marks: [
			{ status: 'new', x: 340, y: 197, text: 'The quay. Boats now come up the river from Liverpool.' },
			{ status: 'new', x: 232, y: 166, text: 'The Exchange, where cloth is bought and sold.' },
			{ status: 'changed', x: 250, y: 168, text: 'The main street. It is now mostly brick.' }
		],
		view: [
			'By 1736 the rivers have been deepened and straightened so that boats can come all the way up from Liverpool. Until now nearly everything arrived by packhorse.',
			'More and more of the raw cotton is grown by enslaved people in the Caribbean, and some of the finished cloth goes back through Liverpool to be traded for people on the African coast. Manchester has no slave ships, but it profits from the slave trade.'
		],
		family: 'Bread is cheap and the Hulmes have a little to spare. They spend some of it on crockery and a printed ballad for the wall. The father spends some on gin, which is very cheap and very strong. Two of their six children died in the fevers of the late 1720s. In towns at this date, that is about normal.',
		wider: 'London’s gin craze is nearing its height. Spirits are cheaper than strong beer and are sold from cellars and barrows. More people die in London each year than are born there, and it grows only because newcomers keep arriving.',
		rule: 'A new king. The population has hardly grown for seventy years, and that is about to end.',
		crossing: { to: 'barbados', text: 'In Barbados, enslaved people grow cotton and sugar, and Manchester cloth is used to buy more people in Africa.' },
		population: [{ who: 'England', count: 'about 5.5 million' }, { who: 'Manchester', count: 'more than 10,000' }]
	},
	{
		id: 't-george-ii-late',
		stage: 6,
		years: '1740–60',
		from: 1740,
		reign: 'George II, as the population climbs',
		title: 'The Town Nearly Doubles',
		since: 'The town has nearly doubled. The gardens are built over and there is a hospital.',
		marks: [
			{ status: 'new', x: 338, y: 140, text: 'The Infirmary, a hospital for the poor, opened here in 1755.' },
			{ status: 'changed', x: 200, y: 144, text: 'The space behind the main street. It has been filled with houses.' }
		],
		view: [
			'A count in 1758 finds 17,101 people, against roughly 10,000 forty years earlier. The gaps between the streets have filled in. There is an infirmary for the sick poor, a theatre and a weekly newspaper.',
			'There is also trouble. Bonnie Prince Charlie marches in during November 1745 and gets cheers and about 300 recruits. Most are captured within weeks. Twenty-seven are executed and others are sent to the colonies. In 1757 hungry people from the surrounding villages attack the food market at Shudehill, and soldiers shoot several of them dead.'
		],
		family: 'There is a teapot on the Hulmes’ table. The father’s working week is his own to arrange. Like many weavers he takes Monday off, starts slowly and works half the night before the cloth is due on Saturday. He has a new device called a flying shuttle, invented by John Kay. It lets him weave faster than his wife and children can spin, so he is often short of yarn.',
		wider: 'London has about 675,000 people in 1750, more than ten times as many as anywhere else in England. A tougher Gin Act in 1751 and dearer grain finally bring the drinking down.',
		rule: 'The same king. From about now there are more people every year.',
		turningPoint: {
			title: 'The 1740s: The Population Starts Climbing',
			text: 'England had roughly the same number of people in 1740 as in 1650. From here the total climbs and never falls back. The main cause is births: people marry a little younger and more of them marry at all. Almost everything that follows (crowded cottages, dear bread, workers for the mills) has this underneath it.'
		},
		events: 'Bonnie Prince Charlie',
		population: [{ who: 'England', count: 'about 5.6 million' }, { who: 'Manchester', count: '17,101 counted in 1758' }]
	},
	{
		id: 't-george-iii-early',
		stage: 7,
		years: '1760–70',
		from: 1760,
		reign: 'George III, the early years',
		title: 'Coal at Half the Price',
		since: 'A canal has arrived and coal now costs half as much.',
		marks: [
			{ status: 'new', x: 389, y: 190, text: 'A canal, with boats bringing coal.' },
			{ status: 'new', x: 352, y: 166, text: 'Warehouses beside the water.' },
			{ status: 'new', x: 226, y: 130, text: 'Smoke. Coal is now cheap enough for ordinary houses to burn.' }
		],
		view: [
			'The Duke of Bridgewater owns coal mines at Worsley, a few miles west. In 1761 he opens a canal to bring the coal towards Manchester, and by 1765 it reaches the edge of the town. One horse can pull a boatload that would have needed a long train of pack animals. The price of coal falls by about half.',
			'For now that means warmer rooms and more smoke.'
		],
		family: 'The Hulmes have bought a spinning jenny, a hand-turned machine that spins many threads at once. It fits in the back room and belongs to them. The mother can now keep up with her husband’s loom, so the family earns more. The first machines made home working more profitable.',
		wider: 'London begins to pave and light its streets properly in the 1760s and clears the old houses off London Bridge.',
		rule: 'A new king, and the last decade in which most work is done the way it was done in 1660.',
		population: [{ who: 'England', count: 'about 6.2 million' }, { who: 'Manchester', count: 'around 20,000' }]
	},
	{
		id: 't-george-iii-1770s',
		stage: 8,
		years: '1770–93',
		from: 1770,
		reign: 'George III, as work changes',
		title: 'One Tall Chimney',
		since: 'The first big cotton mill is up, with the first tall chimney.',
		marks: [
			{ status: 'new', x: 304, y: 112, text: 'The Shudehill mill, opened in 1782.' },
			{ status: 'new', x: 200, y: 150, text: 'Streets of small brick houses, built all at once to rent out.' }
		],
		view: [
			'The Shudehill mill opens in 1782, five storeys high, spinning cotton with machines under one roof. By 1790 there are only about three such mills here. Most of the change is still in ordinary houses, where families spin and weave in attics and cellars.',
			'The population passes 23,000 in the early 1770s and trebles in the next thirty years. Whole streets of small brick houses go up at once, built quickly, by landlords, for rent.'
		],
		family: 'These are the best years that a weaver ever has. The mill makes cheap yarn by the ton and somebody has to weave it, so Daniel Hulme’s skill is in short supply. He has a clock, a good coat and Monday off. His wife no longer spins. That is done in the mill now, mostly by children and young women.',
		wider: 'In June 1780 London sees a week of anti-Catholic rioting. Prisons are burned and hundreds are killed. In the winter of 1787–88 more than 10,000 people in Manchester sign a petition against the slave trade.',
		rule: 'Same king, but how people earn a living begins to change in the village and in Manchester.',
		turningPoint: {
			title: 'The 1770s: Work Changes',
			text: 'Spinning machines are moving out of houses and into purpose-built mills. Manchester gains the machines, and then the people, many of them from villages that have less and less work.'
		},
		population: [{ who: 'England', count: 'about 6.5 million' }, { who: 'Manchester', count: 'about 23,000 in 1773' }]
	},
	{
		id: 't-george-iii-war',
		stage: 9,
		years: '1793–1811',
		from: 1793,
		reign: 'George III, at war with France',
		title: 'Mills and Smoke',
		since: 'Dozens of mills are working. The sky is full of smoke and hardly any fields are left.',
		marks: [
			{ status: 'new', x: 165, y: 108, text: 'Steam-powered cotton mills at Ancoats.' },
			{ status: 'changed', x: 180, y: 50, text: 'The sky, permanently full of smoke.', below: true },
			{ status: 'new', x: 200, y: 150, text: 'Back-to-back houses: one room deep, sharing their rear wall with another row.' },
			{ status: 'changed', x: 28, y: 130, text: 'The fields. There are hardly any left.' }
		],
		view: [
			'The first census, in 1801, finds about 75,000 people. Dozens of mills are working, many driven by steam, and the biggest stand together at Ancoats beside a new canal. Smoke sits over everything and washing comes in dirtier than it went out.',
			'Work now has a start time. A bell rings before dawn, the gates shut and anyone late is fined. A normal day is twelve to fourteen hours, and many of the workers are children.'
		],
		family: 'At the start of the 1800s Daniel Hulme can still earn up to 23 shillings a week at his loom, and people pour into the trade because of it. His children work in the mill, on different shifts, so the family is hardly ever at home together. They have more money than before until bread doubles in price in 1800.',
		wider: 'London has about a million people. Combinations of workers are banned from 1799, income tax arrives the same year, and Pall Mall is lit by gas for a demonstration in 1807. Parliament ends Britain’s slave trade that year, though not slavery.',
		rule: 'Still the same king, now at war with revolutionary France.',
		turningPoint: {
			title: '1793: Twenty-Two Years of War',
			text: 'Britain fights France almost without a break until 1815. War makes food dear, taxes high and the government frightened of its own people, and daily life in 1800 makes little sense without it.'
		},
		population: [{ who: 'England', count: 'about 7.9 million' }, { who: 'Manchester', count: 'about 75,000 in 1801' }]
	},
	{
		id: 't-regency',
		stage: 10,
		years: '1811–20',
		from: 1811,
		reign: 'The Regency',
		title: 'Sixty Thousand People in a Field',
		since: 'A crowd has filled St Peter’s Field to ask for the vote, and soldiers are riding into it.',
		marks: [
			{ status: 'new', x: 330, y: 166, text: 'The crowd at St Peter’s Field, asking for the vote.' },
			{ status: 'new', x: 378, y: 160, text: 'Soldiers on horseback, riding into the crowd.' },
			{ status: 'new', x: 215, y: 178, text: 'Gas lamps.' },
			{ status: 'changed', x: 165, y: 108, text: 'The mills. They now work after dark.' }
		],
		view: [
			'On 16 August 1819 perhaps 60,000 people walk into St Peter’s Field, in their Sunday clothes, to ask for the vote. Magistrates send in mounted troops with sabres. About eighteen people die and hundreds are hurt. Newspapers call it Peterloo, a bitter joke about Waterloo.',
			'The town is past 100,000 and still has no MP, no elected council and the constitution of a village. Gas lamps now light the main streets and the mills run after dark.'
		],
		family: 'Daniel Hulme’s son is a weaver too, and his pay is falling. Too many people have joined the trade, and soldiers have come home looking for work. He walks to St Peter’s Field with his wife and their two oldest children. When the horses come he gets the children over a wall. He has a sabre cut on his arm for the rest of his life.',
		wider: 'In London, Regent Street is being driven through the West End, and this is the Regency of the costume dramas. In Nottinghamshire, and by 1812 in Lancashire, Luddites are breaking machines, and the government sends thousands of troops to stop them.',
		rule: 'George III is too ill to rule, so his son does the job as Prince Regent. This is the period the word “Regency” properly refers to: nine years.',
		events: 'Peterloo, Luddites',
		population: [{ who: 'England', count: 'about 9.9 million' }, { who: 'Manchester', count: 'more than 100,000' }]
	},
	{
		id: 't-george-iv',
		stage: 11,
		years: '1820–30',
		from: 1820,
		reign: 'George IV',
		title: 'Weaving Moves Into the Mills',
		since: 'Weaving has gone into the factories too, and the first buses are running.',
		marks: [
			{ status: 'new', x: 308, y: 152, text: 'Weaving sheds, built on to the spinning mills.' },
			{ status: 'changed', x: 250, y: 86, text: 'Chimneys in every direction.' },
			{ status: 'new', x: 47, y: 164, text: 'A horse-drawn bus from Pendleton, a suburb outside the smoke.' }
		],
		view: [
			'Some of the newest buildings are long, low sheds, and the noise inside is astonishing. Spinning went into the mills a generation ago; now weaving is following. One young woman can mind two power looms and turn out several times what a man makes by hand.',
			'By 1830 the town has about 99 spinning mills. It also has a serious newspaper, the Manchester Guardian, from 1821, and a horse-drawn omnibus from 1824, because the better-off are beginning to live out of the smoke and travel in.'
		],
		family: 'By 1826 a handloom weaver may earn only five to eight shillings a week. John Hulme works longer hours than he ever has, for between a quarter and a third of what his father could make. His daughter minds two power looms in the mill and earns more than he does. The family lives on her wages.',
		wider: 'Trade unions become legal in 1824, with tight limits added in 1825. London gets its Metropolitan Police in 1829. Catholics can sit in Parliament from the same year, and many crimes that used to carry the death penalty no longer do.',
		rule: 'The Regent becomes king. Old restrictions on religion, unions and punishment begin to be repealed.',
		population: [{ who: 'England', count: 'about 11.4 million' }, { who: 'Manchester', count: 'about 126,000 in 1821, with its suburbs' }]
	},
	{
		id: 't-william-iv-early',
		stage: 12,
		years: '1830–34',
		from: 1830,
		reign: 'William IV, the years of reform',
		title: 'A Train, an Epidemic and Two MPs',
		since: 'The railway has arrived, and so has cholera.',
		marks: [
			{ status: 'new', x: 318, y: 164, text: 'The railway from Liverpool. It really ends half a mile downstream, and has been moved into view.' },
			{ status: 'changed', x: 230, y: 168, text: 'Houses crammed together beside the polluted river.' },
			{ status: 'changed', x: 165, y: 108, text: 'Mills and smoke across the whole skyline.' }
		],
		view: [
			'On 15 September 1830 a railway opens from Liverpool: the first anywhere to link two major towns using steam locomotives and a timetable. A journey that took most of a day now takes about two hours.',
			'In May 1832 cholera arrives. It spreads through dirty water, which nobody yet knows, and it kills people within hours. Dr James Kay goes into the worst streets to find out why, and reports one privy between about 380 people. In December of the same year Manchester elects its first MPs since the 1650s.'
		],
		family: 'The Hulmes live in two rooms, and another family has the cellar underneath. By Dr James Kay’s reckoning, more than half the children of the poor here die before they are five. (He is no relation of the Kay who invented the flying shuttle.) The new vote is for men in houses worth £10 a year or more. The Hulmes’ rooms are worth about £4.',
		wider: 'Parliament abolishes slavery in most of the empire in 1833. The enslavers get £20 million in compensation. The people they enslaved get nothing, plus years of forced “apprenticeship”. Manchester’s cotton now comes mainly from the American South, where slavery is still growing.',
		rule: 'A new king, and four extraordinary years of riot, epidemic and reform.',
		turningPoint: {
			title: 'The 1830s: Government Starts Reorganising Daily Life',
			text: 'Within about seven years Parliament changes who can vote, who can be employed in a textile mill, how the poor are treated and how births and deaths are recorded. It also abolishes slavery in most of the empire.'
		},
		events: 'Liverpool and Manchester Railway, cholera',
		population: [{ who: 'England', count: 'about 13 million' }, { who: 'Manchester', count: 'about 182,000 in 1831, with its suburbs' }]
	},
	{
		id: 't-william-iv-late',
		stage: 13,
		years: '1834–38',
		from: 1834,
		reign: 'William IV and the young Victoria',
		title: 'A City in Everything but Name',
		since: 'Mills and smoke fill the skyline, and the town finally has a council of its own.',
		marks: [
			{ status: 'still', x: 94, y: 122, text: 'The Collegiate Church, here since before 1485.' },
			{ status: 'changed', x: 165, y: 108, text: 'The mills. A bell tells the people inside when to start and when to stop.' },
			{ status: 'changed', x: 200, y: 222, text: 'The river. It is black with waste from the mills and dye works.' }
		],
		view: [
			'Three things here were also here in 1485: the old church, the college beside it and the river, which is now filthy. The old stone bridge closed in 1837 and is being replaced. Everything else you can see has been built since.',
			'From 1834 children under nine can’t be employed in most textile mills, and those under thirteen can work nine hours a day at most. Four inspectors cover the entire country, so enforcement is a matter of luck. In October 1838, a few months after the coronation, Manchester finally gets a charter and an elected council.'
		],
		family: 'The Hulmes have sold the loom. Four of them work in the mill, and a bell decides when they get up, eat and sleep. They wear cheap cotton, eat white bread, bacon and potatoes, and have been to Liverpool once by train. They rent the back room to a lodger from the south: the Tews’ eldest son, from our English village.',
		wider: 'London is well past one and a half million. From July 1837 every birth, marriage and death in England is recorded by the state. That same month the first trains leave Euston.',
		rule: 'William dies in June 1837 and his niece Victoria is crowned in June 1838.',
		population: [{ who: 'England', count: 'about 14 million' }, { who: 'Manchester', count: 'approaching 200,000, with its suburbs' }]
	}
];

// Every email after the welcome email, in one place.
//
// SEQUENCES run in Resend automations after a signup (day 2, day 6, day 10).
// They're loaded into Resend as templates by scripts/render-templates.mjs.
// The day-10 letter only goes to readers who signed up after Book 1 came out.
//
// RELEASES are sent by netlify/functions/release-mail.mjs on their date, once the
// book they're about is ready (an ASIN in books.mjs, or a pen switched to "live").

const SITE = "https://quincelanepress.com";

export const SEQUENCES = {
  "poppy-parks": [
    {
      key: "poppy-2", day: 2,
      subject: "Why my sleuth is a midwife",
      preview: "Sooner or later she's in every kitchen in the district.",
      paras: [
        "I hope <em>Before the Honey</em> made it onto your Kindle or phone without any trouble. If it didn't, the button in my first letter still works.",
        "I wanted to tell you why Miriam catches babies for a living. A midwife in an Amish district walks into more kitchens in a year than anyone else does. She's there at two in the morning, and again a week later to check on mother and baby, and people tell her things they'd never say to the sheriff.",
        "So she notices whose lamp is still lit at midnight, and which neighbor brought a casserole to a house that didn't need one.",
        "Honey Ridge sits in the farm country of northern Indiana, where buggies share the shoulder with pickup trucks and the auction barn is still the best place in town to hear the news."
      ],
      signoff: "Warmly,<br>Poppy"
    },
    {
      key: "poppy-6", day: 6,
      subject: "What you'll find in Honey Ridge",
      preview: "A case in every book, and a romance that takes its time.",
      paras: [
        "Since you're new here, I wanted to tell you what to expect from these books.",
        "Every Honey Ridge book has its own mystery, solved by the last chapter. Miriam's life carries on from book to book, and so does her slow, careful friendship with Dr. Caleb Rhodes, the English doctor who's learned to wait for her answers.",
        "They're clean reads, with no swearing and nothing graphic on the page. The district gets shown honestly, quarrels and kindness included.",
        "<em>Before the Honey</em> is the prequel you already have. <em>A Bitter Tea</em> is Book 1, <em>A Debt in Wood</em> is Book 2, and <em>A Stone in the Well</em> is Book 3.",
        "I'll write when a new book comes out, and now and then in between when there's something from Honey Ridge worth telling you."
      ],
      signoff: "Warmly,<br>Poppy"
    },
    {
      key: "poppy-10", day: 10, book1: "a-bitter-tea",
      subject: "Miriam's first real case",
      preview: "A cup of chamomile, a lost baby and a wedding two weeks off.",
      paras: [
        "If you've finished <em>Before the Honey</em> and you'd like more of Miriam, <em>A Bitter Tea</em> picks up her story four years later.",
        "Young Rachel Miller loses her baby after drinking chamomile her sister Hannah brought over, and the district decides Hannah did it. Miriam doesn't believe a word of it. When Dr. Rhodes tests what's left in the cup, he finds tansy, dried and cut small. Someone put it there on purpose, and whoever it was knows Miriam's name."
      ],
      button: { label: "Read A Bitter Tea", href: `${SITE}/buy/a-bitter-tea` },
      signoff: "Warmly,<br>Poppy"
    }
  ],

  "cw-langdon": [
    {
      key: "langdon-2", day: 2,
      subject: "The navy that almost wasn't",
      preview: "In 1798 the United States had to find a fleet in a hurry.",
      paras: [
        "I hope <em>The Sally Ann</em> came through all right. If the download gave you any trouble, the button in my first letter still works.",
        "A little history, since it's the water Tom sails in. After the Revolution the United States sold off its last warship and went without a navy for nearly a decade. Congress ordered six frigates in 1794, and they were barely afloat when trouble came.",
        "France was at war with Britain, and French privateers were taking American merchant ships in the Caribbean by the hundreds. In 1798 Congress created a Navy Department and sent it to sea against France without ever declaring war. Historians call it the Quasi-War.",
        "To fill out the fleet in time, the navy bought merchant ships and bolted guns into them. That's how Tom ends up aboard <em>Hesper</em>, an old flour carrier with twenty guns and a crew that has never reefed a sail together."
      ],
      signoff: "Fair winds,<br>C.W. Langdon"
    },
    {
      key: "langdon-6", day: 6,
      subject: "What's history and what's mine",
      preview: "Tom and Hesper are invented. The war they sail into is real.",
      paras: [
        "A word on how these books work. Tom Sayre and his ships are my invention. The war, the convoys, the islands and how a sloop of war was actually run are as close to the record as I can get them.",
        "Blue Water Republic follows Tom from the Quasi-War through the War of 1812 and beyond, one voyage to a book. Each one is a complete voyage, though they're best read in order.",
        "I'll write when a new book comes out. In between, I may send the odd note about a real ship or sailor who turned up in the research."
      ],
      signoff: "Fair winds,<br>C.W. Langdon"
    },
    {
      key: "langdon-10", day: 10, book1: "leeward-passage",
      subject: "Tom's first cruise",
      preview: "1799, a sloop of war, and a privateer who keeps very neat accounts.",
      paras: [
        "If <em>The Sally Ann</em> left you wanting more of Tom, <em>Leeward Passage</em> picks him up a year later, fifteen and newly aboard the sloop of war <em>Hesper</em>.",
        "She's bound for the Leeward Islands to guard American convoys from French privateers. One of them, Citizen Brisard, has Tom's name in his ledger, and a price written beside the name of Tom's friend Isaiah Freeman. Then Tom gets a captured brig of his own, six men and a falling glass."
      ],
      button: { label: "Read Leeward Passage", href: `${SITE}/buy/leeward-passage` },
      signoff: "Fair winds,<br>C.W. Langdon"
    }
  ],

  "hollis-teague": [
    {
      key: "teague-2", day: 2,
      subject: "Where the traps came from",
      preview: "In 1829 a beaver pelt was worth a lot of cold water.",
      paras: [
        "I hope <em>The One-Cent Reward</em> came through fine. If not, the button in my first letter will still get it to you.",
        "Eli's story runs through the Rocky Mountain fur trade, so here's how that worked. Beaver fur made the felt for gentlemen's hats back East and in Europe, and a good pelt paid well. Trappers worked the mountain streams in spring and fall and holed up through the worst of the winter.",
        "Come summer they rode in to the rendezvous. A supply caravan came up from St. Louis, and trappers, traders and whole bands of mountain people met for a few weeks to trade. Furs went one way. Powder, lead, coffee, blankets and guns went the other.",
        "A cheap trade gun with a bad barrel could blow apart in a man's hands. That's the thread Eli is pulling on in <em>Dead Man's Traps</em>."
      ],
      signoff: "Hollis"
    },
    {
      key: "teague-6", day: 6,
      subject: "What you're in for",
      preview: "No romance, no cussing, and one ornery horse.",
      paras: [
        "Here's what to expect from these books, so you know what you signed up for.",
        "They're clean historical westerns. There's no romance and no profanity. There's plenty of cold water and hard riding, and some men who'd rather Eli kept his mouth shut.",
        "Eli and his troubles are made up. The rivers, the trade and the rendezvous are as close to the record as I can get them.",
        "I'll send word when a new book's out, and now and again a note about something I dug up along the way."
      ],
      signoff: "Hollis"
    },
    {
      key: "teague-10", day: 10, book1: "dead-mans-traps",
      subject: "What happened to Daniel Strode",
      preview: "A dead man's name, a burst gun barrel and a mark he knows.",
      paras: [
        "If you've read <em>The One-Cent Reward</em>, you know how Daniel Strode ended up carrying a dead man's name. <em>Dead Man's Traps</em> is what happened next.",
        "It's October in the mountains, and Eli finds a Crow boy dying beside a trade gun that blew up in his hands. He knows the mark stamped on that barrel, because he put it there. There are more of those guns out there, and the outfit selling them had his master killed. Come summer he'll have to follow them all the way to the rendezvous, where a thousand people might learn who he really is."
      ],
      button: { label: "Read Dead Man's Traps", href: `${SITE}/buy/dead-mans-traps` },
      signoff: "Hollis"
    }
  ],

  "rosa-dellinger": [
    {
      key: "rosa-2", day: 2,
      subject: "Who the Hidden Light Collective are",
      preview: "A few women in northern New Mexico who help others get out.",
      paras: [
        "Thank you again for joining. I wanted to tell you a little about the women you'll meet in these books.",
        "The Hidden Light Collective is a small group in northern New Mexico. They help women and children leave high-control groups, where one man decides who you marry and whether you're allowed to see a doctor.",
        "Mira Delgado is a social worker who has walked dozens of women out. Jo Benedetti is the one who digs up who owns what. Elena and Ruth are at the kitchen table too, and you'll get to know them as the series goes on.",
        "Each book follows one of them through a case that puts her in danger, alongside a man who ends up on her side. Faith runs through all of it, and the romance stays clean."
      ],
      signoff: "Grace and peace,<br>Rosa"
    },
    {
      key: "rosa-6", day: 6,
      subject: "Where to start",
      preview: "The order of the books, and what I'll send you.",
      paras: [
        "Here's the order, in case you want to read along from the start.",
        "<em>The Last Light on Highway 4</em> is the prequel, the free novella that comes with this list. It's one night, and one mother trying to get her son out through the gate of the Fold. <em>Out of the Fold</em> is Book 1, Mira's story, and Book 2 belongs to Jo.",
        "I'll write when a new book comes out, and now and then when there's something from the Collective worth sharing."
      ],
      signoff: "Grace and peace,<br>Rosa"
    },
    {
      key: "rosa-10", day: 10, book1: "out-of-the-fold",
      subject: "She walked out of the mountains barefoot",
      preview: "Mira's story, Book 1 of the Hidden Light Collective.",
      paras: [
        "She walked out of the mountains barefoot, pregnant and too scared to say her own name.",
        "Nineteen-year-old Hannah is the first woman Mira has seen someone try to drag out of a hospital bed. State Police Agent Rafe Montoya needs answers to keep Hannah alive, and Mira can't give him a single one without Hannah's consent. Meanwhile the leader of the Fold is sending his watchmen down the mountain, and Hannah's little sister is still behind his gate."
      ],
      button: { label: "Read Out of the Fold", href: `${SITE}/buy/out-of-the-fold` },
      signoff: "Grace and peace,<br>Rosa"
    }
  ],

  "abigail-rowe": [
    {
      key: "abigail-2", day: 2,
      subject: "The winter that changed the West",
      preview: "Larkspur's first winter is the worst one on record.",
      paras: [
        "Thank you for signing up. Before Lydia steps off the train in Larkspur, I wanted to tell you about the winter she's walking into.",
        "In the 1880s, cattle ranching on the northern plains was a boom business. Investors back East and in Britain poured money into it, and the open range filled with more cattle than the grass could carry.",
        "Then came the winter of 1886. A hot, dry summer left the grass thin, and the snow started early and kept coming. In January a blizzard sat on the plains for days. When spring finally came, ranchers found their cattle dead by the thousands in the draws and coulees. People called it the Big Die-Up, and plenty of outfits never recovered.",
        "Larkspur is my own invention, but that winter is real, and it's the one Lydia and Wade have to get through."
      ],
      signoff: "Warmly,<br>Abigail"
    },
    {
      key: "abigail-6", day: 6,
      subject: "What to expect from Larkspur",
      preview: "Six brides, one cattle town and a closed bedroom door.",
      paras: [
        "A quick word on these books, so you know what you're getting.",
        "Brides of Larkspur is a six-book series. Each book brings a new couple together in the same Wyoming cattle town, so old friends turn up again in every story.",
        "They're clean Christian romances, with no profanity, chaste kisses and a closed bedroom door. Faith matters to these characters, and it's part of every story.",
        "I'll write when a new book comes out. <em>Ruby's Letters</em>, the prequel, comes to you free with this list."
      ],
      signoff: "Warmly,<br>Abigail"
    },
    {
      key: "abigail-10", day: 10, book1: "widowed-rancher",
      subject: "She came west to marry a rancher",
      preview: "He never sent for her. Book 1 of Brides of Larkspur.",
      paras: [
        "She came west to marry a rancher. He never sent for her.",
        "Lydia Ames steps off the train in Larkspur in the first heavy snow of November 1886 with one trunk and eleven dollars. The letters that brought her were written by a six-year-old girl and the town's matchmaking widow, and the groom doesn't know she exists.",
        "Wade Tolliver has a ranch to hold through the winter and a daughter who has already decided Lydia is staying. So they agree to a marriage in name only, until spring. Then the worst winter anyone has seen comes down on the valley."
      ],
      button: { label: "Read A Bride for the Widowed Rancher", href: `${SITE}/buy/widowed-rancher` },
      signoff: "Warmly,<br>Abigail"
    }
  ]
};

// Release-day and follow-up emails. "ready" decides whether a letter can go out:
// { book: slug } waits for that book's ASIN, { penLive: id } waits for the pen's
// free book to be switched to "live" in pens.mjs.
// A letter is only sent within 3 days of its date, so a late ASIN never sends a stale email.

const reviewParas = (title) => [
  `<em>${title}</em> has been out about ten days now. Thank you for reading it.`,
  "If you've finished it and you'd like to tell other readers what you thought, you can leave a review on Amazon. A sentence or two in your own words is plenty. Whatever you thought, I'd like it to be honest, because honest reviews are the ones that help the next reader decide."
];
const reviewAfter = (next) =>
  `If you haven't finished it, or reviews aren't your thing, please don't give this another thought. ${next}`;

export const RELEASES = [
  {
    id: "range-hold-release", date: "2027-01-05", pen: "dw-harlan", ready: { book: "range-hold" },
    subject: "Range Hold is out",
    preview: "Cape Canaveral, August, 2:41 in the afternoon.",
    paras: [
      "<em>Range Hold</em> is out today, on Kindle and in paperback.",
      "At 2:41 on a Tuesday afternoon in August, every screen, radio and engine on Cape Canaveral dies at once. Retired Master Sergeant Dale Kessler is a hundred miles from his wife in the Ocala forest, and his daughter is somewhere in the dark at a dorm in Orlando. He has a bad knee, a get-home bag and no gun.",
      "So he walks."
    ],
    button: { label: "Get Range Hold", href: `${SITE}/buy/range-hold` },
    signoff: "D.W. Harlan"
  },
  {
    id: "range-hold-review", date: "2027-01-15", pen: "dw-harlan", ready: { book: "range-hold" },
    subject: "Thanks for reading Range Hold",
    preview: "If you've finished it, other readers would like to know what you thought.",
    paras: reviewParas("Range Hold"),
    after: reviewAfter("Book 2 is on the way, and I'll tell you the day it's out."),
    button: { label: "Leave a review on Amazon", href: `${SITE}/review/range-hold` },
    signoff: "D.W. Harlan"
  },
  {
    id: "debt-in-wood-release", date: "2027-01-07", pen: "poppy-parks", ready: { book: "a-debt-in-wood" },
    subject: "A Debt in Wood is out today",
    preview: "Book 2 of the Honey Ridge Midwife Mysteries.",
    paras: [
      "<em>A Debt in Wood</em> is out today. If you preordered, it should already be on your Kindle. Thank you for waiting for it.",
      "When the man who runs the Honey Ridge sawmill dies under his own lumber, the district settles on an accident, and then on a suspect. The suspect is Nathan, Miriam's brother-in-law, who owed the dead man money and has been courting his daughter. Miriam follows the case into a set of account books that don't balance, kept by a man everyone trusted. It's set in December, and it ends on Second Christmas."
    ],
    button: { label: "Read A Debt in Wood", href: `${SITE}/buy/a-debt-in-wood` },
    after: "If you haven't started the series yet, <a href=\"" + SITE + "/buy/a-bitter-tea\">A Bitter Tea</a> is Book 1.",
    signoff: "Warmly,<br>Poppy"
  },
  {
    id: "debt-in-wood-review", date: "2027-01-17", pen: "poppy-parks", ready: { book: "a-debt-in-wood" },
    subject: "Thank you for reading A Debt in Wood",
    preview: "If you've finished it, other readers would like to know what you thought.",
    paras: reviewParas("A Debt in Wood"),
    after: reviewAfter("I'm getting Book 3, <em>A Stone in the Well</em>, ready for February."),
    button: { label: "Leave a review on Amazon", href: `${SITE}/review/a-debt-in-wood` },
    signoff: "Warmly,<br>Poppy"
  },
  {
    id: "widowed-rancher-release", date: "2027-01-12", pen: "abigail-rowe", ready: { book: "widowed-rancher" },
    subject: "A Bride for the Widowed Rancher is out today",
    preview: "Book 1 of Brides of Larkspur. She came west to marry a man who never sent for her.",
    paras: [
      "The first Brides of Larkspur book is out today.",
      "Lydia Ames steps off the train in Larkspur, Wyoming Territory, in November 1886 with one trunk and eleven dollars, to marry a rancher who never sent for her. Wade Tolliver hasn't prayed since he buried his wife, and his six-year-old daughter has already decided Lydia is staying. They agree to a marriage in name only, until spring. Then the worst winter the northern plains have ever seen comes down on the valley."
    ],
    button: { label: "Read A Bride for the Widowed Rancher", href: `${SITE}/buy/widowed-rancher` },
    signoff: "Warmly,<br>Abigail"
  },
  {
    id: "widowed-rancher-review", date: "2027-01-22", pen: "abigail-rowe", ready: { book: "widowed-rancher" },
    subject: "Thank you for reading Lydia and Wade's story",
    preview: "If you've finished it, other readers would like to know what you thought.",
    paras: reviewParas("A Bride for the Widowed Rancher"),
    after: reviewAfter("Book 2, <em>A Bride for the Sheriff</em>, is coming in February."),
    button: { label: "Leave a review on Amazon", href: `${SITE}/review/widowed-rancher` },
    signoff: "Warmly,<br>Abigail"
  },
  {
    id: "last-light-free", date: "2027-01-13", pen: "rosa-dellinger", ready: { penLive: "rosa-dellinger" },
    subject: "Your copy of The Last Light on Highway 4",
    preview: "The free novella you signed up for is ready.",
    paras: [
      "You signed up for this a little while ago, and here it is. <em>The Last Light on Highway 4</em> is one October night, and one mother lying under a tarp in the bed of a supply truck with her son in her arms, waiting for the gate of the Fold to open.",
      "On a phone or tablet, tap the button and open the file in the Kindle app or Apple Books. To read it on a Kindle, download the file and upload it at amazon.com/sendtokindle."
    ],
    button: { label: "Download The Last Light on Highway 4", href: `${SITE}/books/etdwfBZCil5y/The-Last-Light-on-Highway-4.epub` },
    after: "<em>Out of the Fold</em>, Book 1, comes out this week. I'll send you a note when it's live.",
    signoff: "Grace and peace,<br>Rosa"
  },
  {
    id: "out-of-the-fold-release", date: "2027-01-14", pen: "rosa-dellinger", ready: { book: "out-of-the-fold" },
    subject: "Out of the Fold is out today",
    preview: "Book 1 of the Hidden Light Collective.",
    paras: [
      "<em>Out of the Fold</em>, the first Hidden Light Collective book, is out today.",
      "A pregnant nineteen-year-old walks out of the mountains barefoot, too scared to say her own name, and somebody tries to drag her out of her hospital bed that same night. Social worker Mira Delgado can't tell State Police Agent Rafe Montoya anything without Hannah's consent, and he needs answers to keep Hannah alive. Hannah's little sister is still behind the gate of the Fold."
    ],
    button: { label: "Read Out of the Fold", href: `${SITE}/buy/out-of-the-fold` },
    signoff: "Grace and peace,<br>Rosa"
  },
  {
    id: "out-of-the-fold-review", date: "2027-01-24", pen: "rosa-dellinger", ready: { book: "out-of-the-fold" },
    subject: "Thank you for reading Out of the Fold",
    preview: "If you've finished it, other readers would like to know what you thought.",
    paras: reviewParas("Out of the Fold"),
    after: reviewAfter("Book 2, Jo's story, is coming in February."),
    button: { label: "Leave a review on Amazon", href: `${SITE}/review/out-of-the-fold` },
    signoff: "Grace and peace,<br>Rosa"
  },
  {
    id: "leeward-passage-release", date: "2027-01-19", pen: "cw-langdon", ready: { book: "leeward-passage" },
    subject: "Leeward Passage is out",
    preview: "Book 1 of Blue Water Republic. Tom Sayre goes to war.",
    paras: [
      "<em>Leeward Passage</em> is out today.",
      "It's 1799, and Tom Sayre is fifteen, aboard the sloop of war <em>Hesper</em>, bound for the Leeward Islands to guard American convoys from French privateers. A newspaper has made him out to be a hero. By the end of his first squall the ship knows better. Then he's handed a captured brig, six men and a falling glass."
    ],
    button: { label: "Read Leeward Passage", href: `${SITE}/buy/leeward-passage` },
    signoff: "Fair winds,<br>C.W. Langdon"
  },
  {
    id: "leeward-passage-review", date: "2027-01-29", pen: "cw-langdon", ready: { book: "leeward-passage" },
    subject: "Thanks for sailing with Tom",
    preview: "If you've finished Leeward Passage, other readers would like to know what you thought.",
    paras: reviewParas("Leeward Passage"),
    after: reviewAfter("Book 2, <em>The Bight of Léogâne</em>, is coming in February."),
    button: { label: "Leave a review on Amazon", href: `${SITE}/review/leeward-passage` },
    signoff: "Fair winds,<br>C.W. Langdon"
  },
  {
    id: "dead-mans-traps-release", date: "2027-01-21", pen: "hollis-teague", ready: { book: "dead-mans-traps" },
    subject: "Dead Man's Traps is out",
    preview: "The first Eli Cade western.",
    paras: [
      "<em>Dead Man's Traps</em> is out today.",
      "Eli Cade isn't his name. It belonged to a dead man, and so did the traps. Now a Crow boy is dying beside a trade gun that blew up in his hands, and Eli knows the mark on that barrel because he stamped it there himself. Come summer he has to track the rest of those guns to the rendezvous, where a thousand people might learn who he really is."
    ],
    button: { label: "Read Dead Man's Traps", href: `${SITE}/buy/dead-mans-traps` },
    signoff: "Hollis"
  },
  {
    id: "dead-mans-traps-review", date: "2027-01-31", pen: "hollis-teague", ready: { book: "dead-mans-traps" },
    subject: "Thanks for riding along with Eli",
    preview: "If you've finished Dead Man's Traps, other readers would like to know what you thought.",
    paras: reviewParas("Dead Man's Traps"),
    after: reviewAfter("Book 2, <em>No Goods Came</em>, is coming in February."),
    button: { label: "Leave a review on Amazon", href: `${SITE}/review/dead-mans-traps` },
    signoff: "Hollis"
  }
];

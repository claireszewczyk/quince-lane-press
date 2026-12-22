// One entry per pen name. The landing page and the welcome email both read from here.
// status "live" sends the book right away. "waitlist" adds the reader and sends a short note.

// Resend: every reader goes in one segment, and each author has an opt-out topic.
// A broadcast to READERS_SEGMENT scoped to an author's topic reaches only that author's readers.
export const READERS_SEGMENT = "520b4709-b4cf-4ddc-afcb-64944e34c974";
// Topics made before this site that default to opted in ("Sallowmere early copies").
export const DEFAULT_IN_TOPICS = ["16a16ff5-6d7d-4fc1-be93-d9ec541649c5"];

// D.W. Harlan has his own site (dwharlan.com) and list; release-day emails for him
// go to the Range Hold readers segment from his own address.
export const OTHER_AUTHORS = {
  "dw-harlan": {
    name: "D.W. Harlan",
    series: "Range Hold",
    sender: "D.W. Harlan <harlan@dwharlan.com>",
    segment: "30941dfe-86e2-4107-b70a-4c2f546cf09a",
    topic: null,
    color: "#141414",
    reason: "you signed up at dwharlan.com"
  }
};

export const BOOKS_DIR = "/books/etdwfBZCil5y";

export const PENS = {
  "poppy-parks": {
    topic: "663d48c2-50a0-4d71-b393-08bdfd05f0e7",
    name: "Poppy Parks",
    first: "Poppy",
    from: "poppy",
    theme: "t-poppy",
    status: "live",
    series: "The Honey Ridge Midwife Mysteries",
    kicker: "A Honey Ridge Midwife Mysteries prequel",
    title: "Before the Honey",
    cover: null,
    blurb: "Four years before <em>A Bitter Tea</em>, Miriam Graber is a young wife on the night of her first solo delivery. By the next afternoon the English family’s christening gown, a hundred years old, is gone, and the baby’s grandmother says Miriam took it.",
    meta: "A clean Amish cozy mystery novella, about 18,000 words. Free when you join Poppy’s letters.",
    button: "Send me the book",
    file: "Before-the-Honey.epub",
    subject: "Your copy of Before the Honey",
    intro: "Thank you for joining my letters. Here’s your copy of <em>Before the Honey</em>, the night Miriam Graber caught her first baby on her own and the morning everything went wrong after.",
    next: "Miriam’s story goes on in <em>A Bitter Tea</em>, Book 1 of the Honey Ridge Midwife Mysteries.",
    nextLink: { href: "https://www.amazon.com/dp/B0H7BVDRMC", label: "Read A Bitter Tea" },
    signoff: "With thanks,<br>Poppy",
    color: "#2f4a2b"
  },
  "cw-langdon": {
    topic: "3c3e662a-4350-4fe8-853d-4cc121a9c1b2",
    name: "C.W. Langdon",
    first: "C.W. Langdon",
    from: "cwlangdon",
    theme: "t-langdon",
    status: "live",
    series: "Blue Water Republic",
    kicker: "A Blue Water Republic novella",
    title: "The Sally Ann",
    cover: "the-sally-ann",
    blurb: "June 1798. Tom Sayre is fourteen, six days out of Philadelphia on a brig with a deck load of lumber that won’t stay lashed, and the Gulf Stream has turned against them. The navy that will make his name has six frigates and very few ideas.",
    meta: "Age of Sail fiction, about 18,000 words. Free when you join C.W. Langdon’s mailing list.",
    button: "Send me the book",
    file: "The-Sally-Ann.epub",
    subject: "Your copy of The Sally Ann",
    intro: "Thanks for signing up. Here’s <em>The Sally Ann</em>, Tom Sayre’s first voyage, the one that put him on the road to the navy.",
    next: "Tom’s story goes on in <em>Leeward Passage</em>, Book 1 of Blue Water Republic, out in January. I’ll write when it’s out.",
    nextLink: null,
    signoff: "Fair winds,<br>C.W. Langdon",
    color: "#14233a"
  },
  "hollis-teague": {
    topic: "7341b253-1001-4310-aed2-4ce9c5d614a8",
    name: "Hollis Teague",
    first: "Hollis",
    from: "hollis",
    theme: "t-teague",
    status: "live",
    series: "Eli Cade Frontier Westerns",
    kicker: "The story before Dead Man’s Traps",
    title: "The One-Cent Reward",
    cover: "one-cent-reward",
    blurb: "St. Louis, 1829. Daniel Strode is a gunsmith’s apprentice filing rifle barrels at four cents apiece, saving for a coat. Then five keelboat men carry a dying stranger into the shop with his rifle burst in pieces, and Daniel starts asking where the gun was bought.",
    meta: "A frontier western novella, about 18,500 words. Free when you join Hollis Teague’s mailing list.",
    button: "Send me the book",
    file: "The-One-Cent-Reward.epub",
    subject: "Your copy of The One-Cent Reward",
    intro: "Glad you’re here. Here’s <em>The One-Cent Reward</em>, the winter in St. Louis that sent a gunsmith’s apprentice up the Missouri under a name that wasn’t his.",
    next: "Eli Cade’s story goes on in <em>Dead Man’s Traps</em>, Book 1 of the Eli Cade Frontier Westerns, out in January. I’ll send word when it’s out.",
    nextLink: null,
    signoff: "Hollis",
    color: "#a8721d"
  },
  "rosa-dellinger": {
    topic: "5361450f-0349-495f-b55d-d89b2d21de48",
    name: "Rosa Dellinger",
    first: "Rosa",
    from: "rosa",
    theme: "t-rosa",
    status: "waitlist",
    series: "Hidden Light Collective",
    kicker: "A Hidden Light Collective prequel",
    title: "The Last Light on Highway 4",
    cover: "last-light",
    blurb: "At ten to three on an October morning, Ana Gallegos lies under a tarp in the bed of a supply truck with her six-year-old son in her arms, waiting for the gate of the Fold to open. She has one night to get him out.",
    meta: "A Christian romantic suspense novella, coming January 13. Join the list and it comes to you the day it’s out.",
    button: "Save my copy",
    file: null,
    subject: "You’re on the list for The Last Light on Highway 4",
    intro: "Thank you for signing up. <em>The Last Light on Highway 4</em> is in its final read now, and I’ll send it to you the day it’s ready, around January 13.",
    next: "It’s the story that comes right before <em>Out of the Fold</em>, Book 1 of the Hidden Light Collective.",
    nextLink: null,
    signoff: "Grace and peace,<br>Rosa",
    color: "#c56f14"
  },
  "abigail-rowe": {
    topic: "f128bd29-b767-4006-b45a-be95b22b766c",
    name: "Abigail Rowe",
    first: "Abigail",
    from: "abigail",
    theme: "t-abigail",
    status: "waitlist",
    series: "Brides of Larkspur",
    kicker: "A Brides of Larkspur prequel",
    title: "Ruby’s Letters",
    cover: null,
    blurb: "Before Lydia ever stepped off the train in Larkspur, two women in a Wyoming cattle town sat down to write the letters that would bring her west. This is how Ruby and Opal started matching hearts by mail.",
    meta: "A Christian western romance novella, coming in February. Join the list and it’s yours the day it’s out.",
    button: "Save my copy",
    file: null,
    subject: "Welcome to Larkspur",
    intro: "Thank you for signing up. <em>Ruby’s Letters</em> is still being written, and you’ll be the first to get it in February.",
    next: "Until then, <em>A Bride for the Widowed Rancher</em>, Book 1 of Brides of Larkspur, comes out in January. I’ll let you know the day it’s out.",
    nextLink: null,
    signoff: "Warmly,<br>Abigail",
    color: "#8e2a2a"
  }
};

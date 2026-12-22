// Every book the emails link to. Links in emails go through quincelanepress.com/buy/<slug>
// (and /review/<slug>), so they work before a book has an ASIN and switch to the
// Amazon page the moment one is filled in here.
//
// Release-day emails only go out once a book's asin is set. Fill it in after the
// book is published on KDP and shows up on Amazon.

export const BOOKS = {
  "a-bitter-tea":        { title: "A Bitter Tea", author: "Poppy Parks", asin: "B0H7BVDRMC" },
  "a-debt-in-wood":      { title: "A Debt in Wood", author: "Poppy Parks", asin: null },
  "range-hold":          { title: "Range Hold", author: "D.W. Harlan", asin: null },
  "widowed-rancher":     { title: "A Bride for the Widowed Rancher", author: "Abigail Rowe", asin: null },
  "out-of-the-fold":     { title: "Out of the Fold", author: "Rosa Dellinger", asin: null },
  "leeward-passage":     { title: "Leeward Passage", author: "C.W. Langdon", asin: null },
  "dead-mans-traps":     { title: "Dead Man's Traps", author: "Hollis Teague", asin: null }
};

export function buyUrl(slug) {
  const b = BOOKS[slug];
  if (!b) return "https://www.amazon.com/";
  if (b.asin) return `https://www.amazon.com/dp/${b.asin}`;
  const q = encodeURIComponent(`${b.title} ${b.author}`);
  return `https://www.amazon.com/s?k=${q}&i=digital-text`;
}

export function reviewUrl(slug) {
  const b = BOOKS[slug];
  if (!b || !b.asin) return buyUrl(slug);
  return `https://www.amazon.com/review/create-review?asin=${b.asin}`;
}

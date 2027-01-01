/**
 * Oodles case study content (Case 004). Every number here is on the checked
 * list in the Oodles handover (section 3 of 1_START_HERE.md, Dec 31, 2026).
 * Do not add: sales, ROAS, total spend, engagement rate, or BabbleBoxx totals.
 * No em dashes anywhere.
 */
export const oodles = {
  meta: {
    client: "Oodles",
    discipline: "Brand refresh, social",
    year: "2026",
  },
  hero: {
    eyebrow: "Case 004. Oodles",
    prefix: "+",
    digits: "12,729",
    sticker: { text: "Good boy!", angle: 6 },
    headline: "Nobody follows\na sweater.",
    subhead:
      "They follow the cat wearing it. We gave a pet fashion brand a sense of humor, and 3,907 Instagram followers became 16,636 in 14 weeks.",
    meta: ["Instagram + TikTok", "Brand refresh, content, creators, paid social"],
    image: "/oodles/wyd.webp",
    alt: "Oodles post: an orange cat in a pink puffer, looking unimpressed, under the words wyd on your days off?",
  },
  brief: {
    eyebrow: "The brief",
    headlineLines: ["Cute.", "Quiet.", "Lost."],
    body: [
      "Oodles makes clothes and toys for dogs and cats. You buy them at Walmart. When we showed up, the Instagram profile didn’t mention that. The bio link went to a newsletter form.",
      "The feed was almost all product. Lovely sweaters. Zero personality.",
      "So the brand got a refresh first, built on one idea. Oodles brings the fun. The enemy is boring.",
      "Then social had to prove it. We fixed the link and flipped the order. Make people care about the pet. Let the sweater come along for the ride.",
    ],
    breakdown: [
      {
        title: "Be funny first",
        body: "Dogs with jobs. Cats with plans. The product is usually in the shot. It rarely does the talking.",
      },
      {
        title: "Ask for one word",
        body: "Creators joined by commenting “Pawtner.” A DM did the paperwork.",
      },
      {
        title: "Make the ads fun too",
        body: "The best ad was a creator’s video of a dog getting dressed to go ruin someone’s day.",
      },
    ],
  },
  punchline: {
    image: "/oodles/cat-days-off.webp",
    alt: "The last slide of the same post: the cat flat on its back in a pink puffer, under the words recover from my days on",
  },
  posts: {
    title: "Give the pet a problem.",
    intro:
      "A manager nobody wants to meet. A pug with gossip. A dog who should not have internet access. The joke comes first. The outfit is just what they had on.",
    items: [
      { src: "/oodles/manager.webp", alt: "A French bulldog in glasses and a pink flower sweater behind an office desk", caption: "You asked to speak to the manager." },
      { src: "/oodles/search-history.webp", alt: "My dog's search history: a Pomeranian in a blue sweater at a laptop", caption: "“What does neuter mean?”" },
      { src: "/oodles/hydrant.webp", alt: "A pug in a strawberry harness peeking around a red fire hydrant", caption: "All the tea, one hydrant." },
      { src: "/oodles/zodiac.webp", alt: "A bull terrier in a red ruffle dress under the words what's your dog's sign?", caption: "Astrology, but for good boys." },
      { src: "/oodles/dear-santa.webp", alt: "A handwritten pet Christmas list with a strawberry sweater, a puffer and toys", caption: "The list is non-negotiable." },
      { src: "/oodles/dogs-job.webp", alt: "A French bulldog digging a hole under the words a dog's job", caption: "Full time. Paid in treats." },
    ],
  },
  creators: {
    title: "One word. 429 creators.",
    body: [
      "One post asked pet people to comment “Pawtner.” They got a DM, filled in a form, and they were in. Nobody had to build a list by hand.",
      "It pulled 711 comments before we put any ads behind it. The goal was 30 creators.",
    ],
    image: "/oodles/creator-call.webp",
    alt: "Calling all UGC creators: the Oodles sign-up post, with a doodle in a pink puffer",
    goal: 30,
    total: 429,
    goalLabel: "30. The goal.",
    totalLabel: "429. The sign-ups by December 22.",
  },
  growth: {
    title: "Then we bought ads. Funny ones.",
    body: "Most of this climb was paid, and we’d rather tell you than have you ask. But cheap follows come from good creative. The plan said about $1.30 each. A dog getting dressed got us there for $0.87.",
    before: "13 a day before ads",
    after: "246 a day after",
    goalLabel: "Goal: 15,000. Passed December 21, ten days early.",
    source: "Public follower counts, Sep 22 to Dec 28, 2026. No daily counts were saved before Nov 7 (dashed). Daily pace runs to Dec 23.",
  },
  receipts: {
    title: "The receipts.",
    body: "Including the awkward one.",
    cost: { caption: "Per new follower, against a plan of about $1.30. Ad spend only.", source: "Meta Ads Manager, Oct to Dec 2026" },
    paid: { caption: "Of the growth lines up with follows from ads. We’re not calling it organic.", source: "Meta Ads Manager + public counts" },
    views: { caption: "The jump in 30-day views in nine weeks, from 15.8K to 109.7K. Ads were running by then.", source: "Instagram dashboard, Sep 22 and Nov 24" },
  },
  replies: {
    title: "Week one, Walmart wrote back.",
    body: "We went where the audience already was, and we were funny in the comments. That was the whole plan.",
    items: [
      { who: "Walmart", said: "that’s a gourd one" },
      { who: "Petco", said: "main character bear behavior" },
      { who: "Rover", said: "very much so needed for a good walk!" },
    ],
  },
  credits: [
    { label: "Strategy, social + paid", name: "Briana Brugh" },
    { label: "Brand refresh, creative direction", name: "Noah Charnow" },
    { label: "Publishing + creators", name: "Micah Atienza, SportPet Designs" },
    { label: "Design, photo + video", name: "Alex Ponce, Jeremy Richie, Amanda Press, SportPet Designs" },
  ],
} as const;

/** Day offset from Sep 22, 2026 and follower count. Source: handover data. */
export const FOLLOWERS: ReadonlyArray<readonly [number, number]> = [
  [0, 3907], [46, 4514], [47, 4594], [48, 4761], [49, 4992], [51, 5289],
  [52, 5492], [53, 5511], [56, 6070], [58, 6400], [59, 6713], [63, 7619],
  [69, 9083], [72, 9344], [76, 10419], [79, 11397], [83, 12551], [90, 14999],
  [91, 15428], [92, 15830], [97, 16636],
];

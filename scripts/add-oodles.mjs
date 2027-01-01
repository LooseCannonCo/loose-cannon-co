/**
 * Adds the Oodles case (004) to Sanity so it shows on /work.
 * The page itself is custom code in src/app/work/oodles.
 * Safe to run twice: it stops if the Oodles entry already exists.
 *
 * Run with: node --env-file=.env.local scripts/add-oodles.mjs
 */
import { createReadStream } from "node:fs";
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
});

const existing = await client.fetch(
  '*[_type == "caseStudy" && slug.current == "oodles"][0]._id',
);
if (existing) {
  console.log("Oodles is already in Sanity. Nothing changed.");
  process.exit(0);
}

const cover = await client.assets.upload(
  "image",
  createReadStream("public/oodles/wyd.webp"),
  { filename: "oodles-cover.webp" },
);

await client.createIfNotExists({
  _id: "caseStudy.oodles",
  _type: "caseStudy",
  client: "Oodles",
  discipline: "Brand refresh, social",
  year: "2026",
  caseNumber: "004",
  featured: false,
  slug: { _type: "slug", current: "oodles" },
  coverImage: {
    _type: "image",
    asset: { _type: "reference", _ref: cover._id },
  },
  hero: {
    eyebrow: "Case 004. Oodles",
    prefix: "+",
    digits: "12,729",
    headline: "Nobody follows a sweater.",
  },
});
console.log("Done. Oodles is on the Work page.");

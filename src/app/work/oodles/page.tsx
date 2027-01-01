/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";

import { BackLink } from "@/components/BackLink/BackLink";
import { BarComparison } from "@/components/BarComparison/BarComparison";
import { Brief } from "@/components/Brief/Brief";
import { Credits } from "@/components/Credits/Credits";
import { Footer } from "@/components/Footer/Footer";
import { Hero } from "@/components/Hero/Hero";
import { MetaStrip } from "@/components/MetaStrip/MetaStrip";
import { Nav } from "@/components/Nav/Nav";
import { Page } from "@/components/Page/Page";
import { RingFill } from "@/components/RingFill/RingFill";
import { TrioNumber } from "@/components/StatsTrio/TrioNumber";
import { UpNext } from "@/components/UpNext/UpNext";
import { client } from "@/sanity/client";
import { getCaseStudyBySlug, type CaseStudy } from "@/sanity/queries/caseStudy";

import { CreatorDots, GrowthChart, ViewsBubbles } from "./charts";
import { oodles as c } from "./content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Oodles, social // Loose Cannon Co.",
  description:
    "How a pet fashion brand got funny and went from 3,907 to 16,636 Instagram followers in 14 weeks.",
};

/** Oodles, Case 004. Static route, like Ayye. It wins over work/[slug]. */
export default async function OodlesCasePage() {
  const next = await client.fetch<CaseStudy | null>(getCaseStudyBySlug, {
    slug: "smolotov",
  });

  const receipts = [
    { chart: <BarComparison prior={1.3} current={0.87} priorLabel="Plan" currentLabel="Actual" />, number: { prefix: "$", digits: "0.87" }, ...c.receipts.cost },
    { chart: <RingFill percent={91} />, number: { digits: "91", unit: "%" }, ...c.receipts.paid },
    { chart: <ViewsBubbles />, number: { digits: "7", unit: "x" }, ...c.receipts.views },
  ];

  return (
    <Page>
      <Nav />
      <BackLink href="/work" />
      <MetaStrip client={c.meta.client} discipline={c.meta.discipline} year={c.meta.year} />

      <Hero
        eyebrow={c.hero.eyebrow}
        number={{ prefix: c.hero.prefix, digits: c.hero.digits, sticker: c.hero.sticker }}
        headline={c.hero.headline}
        subhead={c.hero.subhead}
        meta={[...c.hero.meta]}
        artifact={<img className={styles.heroImg} src={c.hero.image} alt={c.hero.alt} fetchPriority="high" />}
      />

      <Brief
        eyebrow={c.brief.eyebrow}
        headlineLines={[...c.brief.headlineLines]}
        body={[...c.brief.body]}
        breakdown={c.brief.breakdown.map((b) => ({ ...b }))}
      />

      {/* The hero asks "wyd on your days off?". This is the answer. */}
      <section data-reveal-section className={styles.punch}>
        <img src={c.punchline.image} alt={c.punchline.alt} loading="lazy" data-reveal />
      </section>

      <section data-reveal-section className={styles.section}>
        <div className={styles.head}>
          <h2 className={styles.title} data-reveal>{c.posts.title}</h2>
          <p className={styles.copy} data-reveal>{c.posts.intro}</p>
        </div>
      </section>
      <div className={styles.wall}>
        {c.posts.items.map((p) => (
          <figure key={p.src} className={styles.post} data-reveal-section>
            <div data-reveal>
              <img src={p.src} alt={p.alt} loading="lazy" />
              <figcaption>{p.caption}</figcaption>
            </div>
          </figure>
        ))}
      </div>

      <section data-reveal-section className={styles.section}>
        <div className={styles.creators}>
          <img className={styles.callImg} src={c.creators.image} alt={c.creators.alt} loading="lazy" data-reveal />
          <div>
            <h2 className={styles.title} data-reveal>{c.creators.title}</h2>
            {c.creators.body.map((p) => (
              <p key={p} className={styles.copy} data-reveal>{p}</p>
            ))}
            <CreatorDots />
            <div className={styles.legend} data-reveal>
              <span><i className={styles.dotGoal} />{c.creators.goalLabel}</span>
              <span><i className={styles.dot} />{c.creators.totalLabel}</span>
            </div>
          </div>
        </div>
      </section>

      <section data-reveal-section className={styles.growth}>
        <div className={styles.growthInner}>
          <div className={styles.head}>
            <h2 className={styles.title} data-reveal>{c.growth.title}</h2>
            <p className={styles.copy} data-reveal>{c.growth.body}</p>
          </div>
          <GrowthChart />
          <p className={styles.source} data-reveal>{c.growth.source}</p>
        </div>
      </section>

      <section data-reveal-section className={styles.section}>
        <div className={styles.head}>
          <h2 className={styles.title} data-reveal>{c.receipts.title}</h2>
          <p className={styles.copy} data-reveal>{c.receipts.body}</p>
        </div>
        <div className={styles.trio}>
          {receipts.map((r) => (
            <div key={r.source} className={styles.cell}>
              <div className={styles.vis}>{r.chart}</div>
              <TrioNumber {...r.number} />
              <p className={styles.cap} data-reveal>{r.caption}</p>
              <p className={styles.source} data-reveal>{r.source}</p>
            </div>
          ))}
        </div>
      </section>

      <section data-reveal-section className={styles.section}>
        <div className={styles.head}>
          <h2 className={styles.title} data-reveal>{c.replies.title}</h2>
          <p className={styles.copy} data-reveal>{c.replies.body}</p>
        </div>
        <ul className={styles.replies}>
          {c.replies.items.map((r) => (
            <li key={r.who} data-reveal>
              <span className={styles.who}>{r.who}</span>
              <span className={styles.said}>{r.said}</span>
            </li>
          ))}
        </ul>
      </section>

      <Credits credits={c.credits.map((x) => ({ ...x }))} />

      <UpNext
        title="Smolotov."
        href="/work/smolotov"
        caseLabel={next?.discipline ?? "Performance creative"}
        descriptor="From 27 likes to 6.35 million views"
        posterImage={next?.coverImage ?? next?.heroVideo?.posterImage}
      />

      <Footer />
    </Page>
  );
}

import EducationSlideshow from "./EducationSlideshow";
import Link from "next/link";
import Image from "next/image";
import type { CopilotDeckSlide } from "./CopilotDeck";
import SiteFooter from "./SiteFooter";

export default function CampusHome({
  locale,
  slides,
  summary,
}: {
  locale: string;
  slides: CopilotDeckSlide[];
  summary: string;
}) {
  const ja = locale === "ja";
  const section = (id: string) => {
    const slide = slides.find((s) => s.id === id)!;
    return {
      ...slide,
      items: slide.items.filter(
        (item): item is typeof item & { href: string } => Boolean(item.href),
      ),
    };
  };
  const experience = section("experience"),
    education = section("education"),
    ventures = section("ventures"),
    credentials = section("credentials"),
    insights = section("insights");
  experience.items = experience.items.map((item) => {
    const slug = item.href.split("/").pop();
    if (slug === "minervia-partners") {
      return {
        ...item,
        summary: ja
          ? "日本のSAPパートナー企業に対し、AI時代のデリバリーモデルへの変革を支援。コンサルタント向けの実践的なAI人材育成を行い、SAP BTPとClaudeで見積もり、移行分析、プリセールス向けのAIエージェントを構築。"
          : "I help SAP partners in Japan rebuild their delivery model for the AI era: hands-on AI enablement for consulting teams, and working AI agents on SAP BTP and Claude for estimation, migration analysis and pre-sales.",
      };
    }
    if (slug === "capgemini-apac-delivery-gpo") {
      return {
        ...item,
        summary: ja
          ? "320件超、1億6,000万ユーロのポートフォリオを統括（利益率35.4%、顧客満足度4.5/5）。6地域、2,000名超のデリバリー組織を率い、Altranの統合とAI活用の本番展開を主導。"
          : "I led APAC engineering delivery: a €160M portfolio of 320+ projects at a 35.4% margin and 4.5/5 client satisfaction, across a 2,000+ person organization in six regions. I led the Altran integration and an AI efficiency pod that took use cases from pilot to production.",
      };
    }
    if (slug === "capgemini-japan") {
      return {
        ...item,
        summary: ja
          ? "日本のデジタルエンジニアリング事業をゼロから3年で2,000万ユーロ超に成長させ、チームを3名から70名に拡大。"
          : "I built Capgemini Engineering's Japan business from zero to €20M+ in three years, growing the team from 3 to 70 engineers and advising the Toyota ecosystem, MHI, Hitachi and healthcare OEMs.",
      };
    }
    if (slug === "hcl-eli-lilly-co-innovation-lab") {
      return ja
        ? item
        : {
            ...item,
            summary:
              "I led the HCL and Eli Lilly Co-Innovation Lab, where we delivered 42 proof-of-value initiatives and moved 9 into production within 18 months, earning a Best Project Award from Lilly senior executives.",
          };
    }
    if (slug === "mahindra-satyam-pfizer-japan") {
      const meta = item.meta || "";
      const separator = " | ";
      const period = meta.includes(separator)
        ? meta.split(separator).slice(1).join(separator)
        : meta;
      return {
        ...item,
        meta: ja
          ? `Tech Mahindra（旧Mahindra Satyam）${period ? `${separator}${period}` : ""}`
          : meta,
        summary: ja
          ? item.summary
          : "I built and scaled the outsourced application management organization for Pfizer Japan, running 120+ enterprise applications to Japanese quality standards.",
      };
    }
    if (slug === "dassault-systemes-delmia") {
      return ja
        ? item
        : {
            ...item,
            summary:
              "At Dassault Systèmes, I worked on digital manufacturing projects with Toyota and other industrial clients in Japan.",
          };
    }
    if (slug === "ys-inc-factory-automation") {
      return ja
        ? item
        : {
            ...item,
            summary:
              "My work at Y.S Inc. involved designing and programming factory automation systems for electro-ceramics manufacturing in Japan.",
          };
    }
    return item;
  });
  return (
    <>
      <main id="main-content" className="campus-home">
        <section
          className="campus-hero"
          id="about"
          aria-labelledby="hero-title"
        >
          <div className="campus-hero-copy">
            <p className="campus-eyebrow">
              {ja
                ? "リーダーシップ・テクノロジー・変革"
                : (
                  <Link className="profile-stanford" href="/en/education/stanford-executive-program">
                    <span className="profile-stanford-logo">
                      <Image src="/images/stanford-gsb-logo.svg" alt="Stanford Graduate School of Business" width={324} height={89} unoptimized />
                    </span>
                    <strong>Stanford GSB Alumni <span aria-hidden="true">↗</span></strong>
                    <span>Stanford Executive Program · 2025–2026</span>
                  </Link>
                )}
            </p>
            <h1 id="hero-title">
              {ja ? (
                <>
                  構想を、
                  <br />
                  <em>確かな実行へ。</em>
                </>
              ) : (
                <>
                  Learning, leading,
                  <br />
                  and <em>building together.</em>
                </>
              )}
            </h1>
            <p className="campus-intro">
              {ja ? "ラジクマール・ラジャゴバラン" : "Rajkumar Rajagobalan"}
            </p>
            <p className="campus-hero-summary">{summary}</p>
            <div className="campus-actions">
              <a className="campus-button" href="#insights">
                {ja ? "AI変革を探る" : "Explore this page"}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="campus-text-link" href="mailto:raj@innuir.com">
                {ja ? "お問い合わせ" : "Get in touch"}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="campus-location">
              <span />
              {ja ? "シンガポールと日本をつなぐ" : "Across Singapore & Japan"}
            </div>
          </div>
          <figure className="campus-hero-image">
            <Image
              src="/images/golden-gate.jpg"
              alt={
                ja
                  ? "霧に包まれたゴールデンゲートブリッジ"
                  : "The Golden Gate Bridge rising above the coastal fog"
              }
              width="1400"
              height="2100"
              priority
              sizes="(max-width: 640px) 100vw, 50vw"
            />
            <figcaption>
              <span>01 / CAMPUS & COAST</span>
              <span>
                {ja
                  ? "視点をつなぐ。可能性を広げる。"
                  : "Singapore and Japan have shaped much of my working life."}
              </span>
            </figcaption>
          </figure>
        </section>
        <div className="campus-context">
          <span>{ja ? "戦略と実践の接点" : "Areas I work in"}</span>
          <strong>{ja ? "エンタープライズAI" : "Enterprise AI deployment"}</strong>
          <i />
          <strong>{ja ? "APACリーダーシップ" : "APAC delivery leadership"}</strong>
          <i />
          <strong>
            {ja ? "ヘルスインテリジェンス" : "Connected healthcare"}
          </strong>
        </div>
        <section
          className="campus-section campus-perspective"
          aria-labelledby="perspective-title"
        >
          <div className="campus-portrait">
            <Image
              src="/raj-headshot.png"
              alt={ja ? "ラジクマール・ラジャゴバラン" : "Rajkumar Rajagobalan"}
              width="440"
              height="440"
              sizes="340px"
            />
            <span>
              {ja
                ? "リーダー・創業者・学び続ける人"
                : "Engineering, enterprise, and a continuing education."}
            </span>
          </div>
          <div>
            <p className="campus-eyebrow">
              {ja ? "私の視点" : "A little about me"}
            </p>
            <h2 id="perspective-title">
              {ja
                ? "戦略を描き、人と事業を動かす。"
                : "How I approach leadership."}
            </h2>
            <p className="campus-lead">
              {ja
                ? "企業の変革には、技術だけでなく、人、意思決定、そして実行の仕組みが必要です。"
                : "Leadership, for me, means connecting a clear direction with the everyday work of a team—and taking responsibility for the decisions and outcomes along the way."}
            </p>
            <p>
              {ja
                ? "APACのエンタープライズデリバリーからヘルステックの創業まで。StanfordとMITでの学びを、事業の現場での実践につなげています。"
                : "Over 30 years, I’ve led teams in different capacities across engineering, client delivery, regional portfolios, and venture building. That work has involved bringing people from different disciplines and cultures together, navigating change, and turning plans into shared progress. The contribution of colleagues and clients across Japan and APAC, alongside my studies at Stanford and MIT, continues to shape how I lead."}
            </p>
            <a className="campus-text-link" href="#experience">
              {ja ? "これまでの歩み" : "Read about my work"}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
        <section
          id="insights"
          className="campus-section campus-work"
          aria-labelledby="work-title"
        >
          <div className="campus-section-heading">
            <div>
              <p className="campus-eyebrow">
                02 / {ja ? "アイデアから実行へ" : "Notes and resources"}
              </p>
              <h2 id="work-title">
                {ja ? "AI変革のための道具。" : "Ideas and tools to share."}
              </h2>
            </div>
            <Link className="campus-text-link" href={`/${locale}/insights`}>
              {ja ? "すべての知見" : "All insights"}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="campus-tool-grid">
            {insights.items.map((item, i) => (
              <Link
                href={item.href}
                className={`campus-tool campus-tool-${i}`}
                key={item.id}
              >
                <div className="campus-tool-top">
                  <span>{item.eyebrow}</span>
                  <span aria-hidden="true">↗</span>
                </div>
                <div className="campus-tool-art" aria-hidden="true">
                  {i === 0 ? (
                    <div className="campus-pillars">
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <i key={n} />
                      ))}
                    </div>
                  ) : i === 1 ? (
                    <div className="campus-book">
                      <span>
                        ENTERPRISE
                        <br />
                        AI
                      </span>
                      <b>Reference Guide</b>
                    </div>
                  ) : (
                    <div className="campus-chart">
                      {[30, 55, 42, 72, 65, 94].map((n, j) => (
                        <i key={j} style={{ height: `${n}%` }} />
                      ))}
                    </div>
                  )}
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="campus-tool-bottom">
                  {ja ? "詳しく見る" : "Explore"}
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
          <Link className="campus-diary" href="/diary">
            <span className="campus-diary-icon" aria-hidden="true">
              ↗
            </span>
            <div>
              <p className="campus-eyebrow">
                {ja
                  ? "リーダーシップを、日々の習慣に"
                  : "Time to reflect"}
              </p>
              <h3>AI Leadership Diary</h3>
              <p>
                {ja
                  ? "12週間の振り返りで、AI変革への視点を深める。"
                  : "A twelve-week space for reflection on AI, decisions, and leadership."}
              </p>
            </div>
            <span className="campus-button">
              {ja ? "ダイアリーを開く" : "Open the diary"}
              <span aria-hidden="true">↗</span>
            </span>
          </Link>
        </section>
        <section
          id="experience"
          className="campus-section campus-experience"
          aria-labelledby="experience-title"
        >
          <div className="campus-section-heading">
            <div>
              <p className="campus-eyebrow">
                03 / {ja ? "実行実績" : "Along the way"}
              </p>
              <h2 id="experience-title">
                {ja ? "実践が築いた視点。" : "Leading teams, learning together."}
              </h2>
            </div>
            <Link className="campus-text-link" href={`/${locale}/experience`}>
              {ja ? "職歴一覧" : "All experience"}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="campus-career-list">
            {experience.items.map((item, i) => (
              <Link href={item.href} key={item.id} className="campus-career">
                <span className="campus-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="campus-eyebrow">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
                <span className="campus-round-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section id="ventures" className="campus-venture-band">
          <div className="campus-section">
            <div className="campus-section-heading">
              <div>
                <p className="campus-eyebrow">
                  04 / {ja ? "ベンチャー" : "Ventures"}
                </p>
                <h2>{ventures.title}</h2>
              </div>
              <Link className="campus-text-link" href={`/${locale}/ventures`}>
                {ja ? "ベンチャー一覧" : "All ventures"}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="campus-ventures">
              {ventures.items.map((item) => (
                <Link href={item.href} key={item.id}>
                  <span className="campus-eyebrow">{item.visualLabel}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="campus-text-link">
                    {ja ? "ベンチャーを見る" : "Read about the venture"}
                    <span aria-hidden="true">↗</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <section
          id="education"
          className="campus-section"
          aria-labelledby="education-title"
        >
          <div className="campus-section-heading">
            <div>
              <p className="campus-eyebrow">
                05 / {ja ? "学びの基盤" : "Education"}
              </p>
              <h2 id="education-title">
                {ja ? "学び続ける、という原動力。" : "Places I’ve learned."}
              </h2>
            </div>
            <Link className="campus-text-link" href={`/${locale}/education`}>
              {ja ? "学歴一覧" : "All education"}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <EducationSlideshow locale={locale} />
          <div className="campus-education">
            {education.items.map((item, i) => (
              <Link
                href={item.href}
                key={item.id}
                className={i < 2 ? "campus-school featured" : "campus-school"}
              >
                <span className="campus-school-label">{item.visualLabel}</span>
                <h3>{item.title}</h3>
                <p>{item.meta}</p>
                <span className="campus-text-link">
                  {ja ? "プログラムを見る" : "View programme"}
                  <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section id="credentials" className="campus-section campus-credentials">
          <div className="campus-section-heading">
            <div>
              <p className="campus-eyebrow">
                06 / {ja ? "専門性" : "Continuing development"}
              </p>
              <h2>
                {ja ? "知識を、実践につなぐ。" : "Continuing to learn."}
              </h2>
            </div>
            <Link href={`/${locale}/credentials`} className="campus-text-link">
              {ja ? "資格をすべて見る" : "View all credentials"}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="campus-credential-grid">
            {credentials.items.map((item) => (
              <Link href={item.href} key={item.id}>
                <span className="campus-eyebrow">{item.visualLabel}</span>
                <h3>{item.title}</h3>
                <p>{item.meta}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} heading={ja ? undefined : "Always glad to connect."} />
    </>
  );
}

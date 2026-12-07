import { buyerGuide, explainer, relatedSearches } from "@/lib/site";

/**
 * Content sections that exist for people arriving from search.
 * They answer the questions the page itself cannot: what the acronyms mean,
 * what to check before buying, and the phrases schools actually type.
 */

export function Explainer() {
  return (
    <section data-reveal className="section" id="what-is-emis">
      <div className="wrap">
        <header className="sec-head">
          <h2 className="sec-title">{explainer.title}</h2>
          <p className="sec-ne" lang="ne">
            {explainer.ne}
          </p>
          <p className="sec-lede">{explainer.lede}</p>
        </header>

        <div className="explain">
          <div className="explain__prose">
            {explainer.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="explain__terms">
            {explainer.terms.map((t) => (
              <div key={t.term}>
                <dt>{t.term}</dt>
                <dd>{t.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function BuyerGuide() {
  return (
    <section data-reveal className="section section--sage" id="buying-guide">
      <div className="wrap">
        <header className="sec-head">
          <h2 className="sec-title">{buyerGuide.title}</h2>
          <p className="sec-ne" lang="ne">
            {buyerGuide.ne}
          </p>
        </header>

        <div className="guide">
          {buyerGuide.items.map((item, i) => (
            <article className="guide__item" key={item.title}>
              <span className="guide__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SearchTerms() {
  return (
    <div className="search-terms">
      <h3 className="search-terms__title">
        What schools search for before they call us
      </h3>
      <ul className="terms">
        {relatedSearches.map((term) => (
          <li key={term} lang={/[\u0900-\u097F]/.test(term) ? "ne" : "en"}>
            {term}
          </li>
        ))}
      </ul>
    </div>
  );
}

import { favoriteQuotes } from '../lib/site-profile';

export function QuotesPage() {
  return (
    <div className="quotes-page">
      <header className="quotes-page__hero">
        <p className="quotes-page__eyebrow">Collected notes · {favoriteQuotes.length} quotes</p>
        <h1 className="quotes-page__title">Favorite Quotes</h1>
        <p className="quotes-page__copy">
          Lines I keep coming back to, who said them, and why they matter to me.
        </p>
      </header>

      <ul className="quotes-page__list">
        {favoriteQuotes.map((quote) => (
          <li className="quote-entry" key={quote.id}>
            <blockquote className="quote-entry__text">&ldquo;{quote.text}&rdquo;</blockquote>
            <p className="quote-entry__attribution">
              {'— '}
              {quote.href ? (
                <a href={quote.href} target="_blank" rel="noreferrer noopener">
                  {quote.attribution}
                </a>
              ) : (
                quote.attribution
              )}
              {quote.source && <span> - {quote.source}</span>}
            </p>
            <p className="quote-entry__note">{quote.why}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { NEWSLETTER_SUBSCRIBE_ACTION } from '../lib/site';
import { Icon } from './Icon';

type PostSubscribeCardProps = {
  /** Suffix for element ids, so a second copy (e.g. in the mobile sheet) stays unique. */
  idSuffix?: string;
  /** Where the card is shown; sent to Umami with the subscribe click. */
  placement?: string;
};

export function PostSubscribeCard({ idSuffix = '', placement = 'sidebar' }: PostSubscribeCardProps = {}) {
  return (
    <section className="post-sidebar-card post-subscribe-card" aria-labelledby={`post-subscribe-title${idSuffix}`}>
      <div className="post-subscribe-card__header">
        <span className="post-subscribe-card__icon-wrap" aria-hidden="true">
          <Icon name="mail" className="post-subscribe-card__icon" />
        </span>
        <h2 className="post-subscribe-card__title" id={`post-subscribe-title${idSuffix}`}>
          Get new posts in your inbox
        </h2>
      </div>
      <p className="post-subscribe-card__copy">No spam. Only new essays and experiments.</p>
      <form
        className="post-subscribe-card__form"
        action={NEWSLETTER_SUBSCRIBE_ACTION}
        method="get"
        target="_blank"
      >
        <label className="sr-only" htmlFor={`post-subscribe-email${idSuffix}`}>
          Email address
        </label>
        <input
          className="post-subscribe-card__input"
          id={`post-subscribe-email${idSuffix}`}
          name="email"
          type="email"
          placeholder="you@example.com"
          required
        />
        <button
          className="post-subscribe-card__button"
          type="submit"
          data-umami-event="Newsletter subscribe"
          data-umami-event-placement={placement}
        >
          Subscribe
        </button>
      </form>
      <a className="post-subscribe-card__rss" href="/feed.xml">
        <Icon name="rss" className="post-subscribe-card__rss-icon" />
        <span>RSS Feed</span>
        <Icon name="arrow-right" className="post-subscribe-card__rss-arrow" />
      </a>
    </section>
  );
}

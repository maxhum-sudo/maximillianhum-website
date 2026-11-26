'use client';

import { useSyncExternalStore } from 'react';
import quotes from '@/content/quotes.json';
import now from '@/content/now.json';
import LavaLamp from '@/components/LavaLamp';

const DAY_MS = 86_400_000;

type Quote = {
  text: string;
  attribution?: string;
};

function imageSrc(src: string) {
  if (typeof window === 'undefined') return src;
  const { hostname, pathname } = window.location;
  const onCustomDomain =
    hostname === 'maximillianhum.com' || hostname === 'www.maximillianhum.com';
  const basePath =
    !onCustomDomain && pathname.startsWith('/maximillianhum-website')
      ? '/maximillianhum-website'
      : '';
  return `${basePath}${src}`;
}

function dayNumber() {
  const now = new Date();
  return Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY_MS
  );
}

function subscribe() {
  return () => {};
}

export default function BusinessCard() {
  const day = useSyncExternalStore(subscribe, dayNumber, () => -1);
  const quote: Quote | null =
    day < 0 || quotes.length === 0
      ? null
      : quotes[((day % quotes.length) + quotes.length) % quotes.length];

  return (
    <div className="card-page">
      <LavaLamp />
      <article className="card-sheet">
        <img
          src={imageSrc('/card/portrait.jpg')}
          alt="Maximillian Hum"
          width={500}
          height={500}
          className="card-photo"
        />
        <h1 className="card-name">Maximillian Hum</h1>
        <div className="card-links">
          <a
            className="card-link"
            href="https://www.linkedin.com/in/maxhum"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon />
            LinkedIn
          </a>
          <a
            className="card-link"
            href="https://www.instagram.com/maximillian.hum/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
            Instagram
          </a>
          <p className="card-group-label">App Store</p>
          <a
            className="card-link"
            href="https://apps.apple.com/app/vidteleprompter/id6834662407"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppleIcon />
            VidTeleprompter
          </a>
          <a
            className="card-link"
            href="https://apps.apple.com/app/meridian/id6769445357"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppleIcon />
            Meridian
          </a>
        </div>
      </article>

      <Now />

      <aside className="card-quote" aria-label="Quote of the day">
        <p className="card-quote-label">Quote of the day</p>
        {quote ? (
          <>
            <blockquote className="card-quote-text">“{quote.text}”</blockquote>
            {quote.attribution ? (
              <p className="card-quote-by">{quote.attribution}</p>
            ) : null}
          </>
        ) : (
          <div className="card-quote-spacer" aria-hidden="true" />
        )}
      </aside>
    </div>
  );
}

function filled(value?: string) {
  const text = value?.trim();
  return text ? text : '';
}

function NowLine({
  label,
  title,
  meta,
  link,
}: {
  label: string;
  title?: string;
  meta?: string;
  link?: string;
}) {
  const name = filled(title);
  if (!name) return null;
  const detail = filled(meta);
  const href = filled(link);
  const body = (
    <>
      <span className="card-quote-label">{label}</span>
      <span className="card-now-title">{name}</span>
      {detail ? <span className="card-now-meta">{detail}</span> : null}
    </>
  );
  if (!href) return <div className="card-now-item">{body}</div>;
  return (
    <a className="card-now-item" href={href} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  );
}

function Now() {
  const bookTitle = filled(now.book.title);
  const episode = filled(now.podcast.episode);
  if (!bookTitle && !episode) return null;
  return (
    <section className="card-now" aria-label="Currently sharing">
      <NowLine
        label="Last book"
        title={bookTitle}
        meta={now.book.author}
        link={now.book.link}
      />
      <NowLine
        label="Favourite episode"
        title={episode}
        meta={now.podcast.show}
        link={now.podcast.link}
      />
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.82-2.1 3.75-2.1 4 0 4.75 2.63 4.75 6.05V24h-4v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24h-4V8.5z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.37 12.72c-.03-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.71-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.61 2.25 2.76 2.21 1.11-.05 1.53-.71 2.87-.71 1.34 0 1.72.71 2.89.69 1.19-.02 1.95-1.08 2.68-2.14.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.35-3.55zM14.67 6.55c.61-.74 1.02-1.76.91-2.78-.88.04-1.94.58-2.57 1.32-.56.65-1.06 1.69-.93 2.69.98.08 1.98-.5 2.59-1.23z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="card-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-3.2 1.7-4.8 4.9-4.9 1.2-.1 1.6-.1 4.8-.1zm0 1.8c-3.2 0-3.5 0-4.7.1-2.2.1-3.3 1.2-3.4 3.4-.1 1.2-.1 1.5-.1 4.5s0 3.3.1 4.5c.1 2.2 1.2 3.3 3.4 3.4 1.2.1 1.5.1 4.7.1s3.5 0 4.7-.1c2.2-.1 3.3-1.2 3.4-3.4.1-1.2.1-1.5.1-4.5s0-3.3-.1-4.5c-.1-2.2-1.2-3.3-3.4-3.4-1.2-.1-1.5-.1-4.7-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm6.3-2.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z"
      />
    </svg>
  );
}

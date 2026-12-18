'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CONTENT } from '@/lib/content';

const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function Card({ item, kind, index }) {
  const isResource = kind === 'resources';
  const inner = isResource ? (
    <>
      <div className="tm-resource-visual" aria-hidden="true">
        {item.image ? (
          <img className="tm-resource-image" src={item.image} alt="" loading="lazy" />
        ) : (
          <div className={`tm-resource-art tm-resource-art--${index % 4}`}>
            <span className="tm-resource-art__eyebrow">TANUMANASA / FIELD NOTES</span>
            <span className="tm-resource-art__orb" />
            <span className="tm-resource-art__glyph">{item.cat === 'Blog' ? 'Aa' : String(index + 1).padStart(2, '0')}</span>
            <span className="tm-resource-art__caption">{item.cat}</span>
          </div>
        )}
        <span className="tm-resource-arrow">↗</span>
      </div>
      <div className="tm-resource-content">
        {(item.date || item.meta) && <div className="meta"><span className="date">{item.date || item.meta}</span></div>}
        <h3>{item.title}</h3>
        <span className="cat">{item.cat}</span>
        {item.cta && <span className="sr-only">{item.cta}</span>}
      </div>
    </>
  ) : (
    <>
      {item.image && (
        <div className="tm-news-visual" aria-hidden="true">
          <img src={item.image} alt="" loading="lazy" />
        </div>
      )}
      <div className={item.image ? 'tm-news-content' : ''}>
        <div className="meta">
          <span className="cat">{item.cat}</span>
          {item.date && <span className="date">{item.date}</span>}
          {item.meta && <span className="date">{item.meta}</span>}
        </div>
        <h3>{item.title}</h3>
        <p>{item.blurb}</p>
        {item.cta && <span className="go">{item.cta + ' →'}</span>}
      </div>
    </>
  );
  const cardClass = `tm-card${isResource ? ' tm-resource-card' : !isResource && item.image ? ' tm-news-card' : ''}`;
  const category = isResource ? item.cat?.trim().toLowerCase() : undefined;
  if (!item.url) return <article className={cardClass} data-category={category}>{inner}</article>;
  if (/^https?:/i.test(item.url)) {
    return <a className={cardClass} data-category={category} href={item.url} target="_blank" rel="noopener noreferrer">{inner}<span className="sr-only"> (opens in a new tab)</span></a>;
  }
  return <Link className={cardClass} data-category={category} href={item.url}>{inner}</Link>;
}

export default function CardList({ kind, label = 'Filter', categories = [], showAll = true, categoriesOnly = false, showFilters = true, items: suppliedItems }) {
  const items = suppliedItems ?? CONTENT[kind] ?? [];
  const cats = useMemo(
    () => Array.from(new Set(categoriesOnly ? categories : [...categories, ...items.map((i) => i.cat)])),
    [categories, categoriesOnly, items]
  );
  const filterOptions = useMemo(
    () => showAll ? ['All', ...cats] : cats,
    [cats, showAll]
  );
  const [active, setActive] = useState(showAll ? 'All' : cats[0] || 'All');

  useEffect(() => {
    if (!showFilters) return;
    const fromHash = () => filterOptions.find((c) => slug(c) === window.location.hash.slice(1));
    const syncFromHash = () => {
      const m = fromHash();
      if (m) setActive(m);
      else if (!window.location.hash) setActive(showAll ? 'All' : cats[0] || 'All');
    };

    syncFromHash();

    const onHistoryChange = () => queueMicrotask(syncFromHash);
    const origPushState = window.history.pushState;
    const origReplaceState = window.history.replaceState;

    window.history.pushState = function (...args) {
      const result = origPushState.apply(this, args);
      onHistoryChange();
      return result;
    };
    window.history.replaceState = function (...args) {
      const result = origReplaceState.apply(this, args);
      onHistoryChange();
      return result;
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);

    return () => {
      window.history.pushState = origPushState;
      window.history.replaceState = origReplaceState;
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, [cats, filterOptions, showAll, showFilters]);

  function choose(c) {
    setActive(c);
    const url = c === 'All' ? window.location.pathname + window.location.search : '#' + slug(c);
    window.history.replaceState(null, '', url);
  }

  const list = !showFilters || active === 'All' ? items : items.filter((i) => i.cat === active);
  const showFilterControls = showFilters && (!categoriesOnly || cats.length > 0);

  return (
    <>
      {showFilterControls && (
        <div className="tm-filters" role="toolbar" aria-label={label}>
          {filterOptions.map((c) => (
            <button key={c} type="button" className="tm-chip" aria-pressed={c === active} onClick={() => choose(c)}>{c}</button>
          ))}
        </div>
      )}
      <div className={`tm-grid3 tm-grid3-${kind}`} style={{ marginTop: showFilterControls ? 36 : 0 }} aria-live="polite">
        {list.length ? list.map((i, index) => <Card key={i.title} item={i} kind={kind} index={index} />) : <p className="tm-empty">Nothing here yet — check back soon.</p>}
      </div>
    </>
  );
}

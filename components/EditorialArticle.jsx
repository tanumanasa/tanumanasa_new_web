import Link from 'next/link';
import CardList from './CardList';
import EditorialReader from './EditorialReader';

export default function EditorialArticle({ entry, kind, relatedCards, backHref, backLabel }) {
  const date = new Date(entry.published_at).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });

  return (
    <main style={{ background: '#FFFDFB' }}>
      <article
        className={kind === 'blog' ? 'editorial-article editorial-article--blog' : 'editorial-article'}
        style={{ maxWidth: '900px', margin: '0 auto', padding: kind === 'blog' ? '56px 32px 110px' : '100px 32px 110px' }}
      >
        <Link href={backHref} className="tm-link">← Back to {backLabel}</Link>
        <EditorialReader
          title={entry.title}
          summary={entry.summary}
          body={entry.body}
          category={entry.category}
          date={date}
          imageUrl={entry.image_filename ? `/api/editorial-images/${encodeURIComponent(entry.image_filename)}` : null}
          relatedContent={relatedCards.length > 0 ? (
            <section className="editorial-related-list" aria-labelledby="editorial-related-title">
              <h2 id="editorial-related-title">{kind === 'blog' ? 'Related articles' : 'Related newsroom updates'}</h2>
              <CardList kind={kind === 'blog' ? 'resources' : 'news'} items={relatedCards} showFilters={false} />
            </section>
          ) : null}
        />
      </article>
    </main>
  );
}

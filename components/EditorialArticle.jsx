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
      <article style={{ maxWidth: '900px', margin: '0 auto', padding: '100px 32px 110px' }}>
        <Link href={backHref} className="tm-link">← Back to {backLabel}</Link>
        <EditorialReader
          title={entry.title}
          body={entry.body}
          category={entry.category}
          date={date}
          relatedContent={relatedCards.length > 0 ? (
            <section className="editorial-related-list" aria-labelledby="editorial-related-title">
              <h2 id="editorial-related-title">{kind === 'blog' ? 'Related articles' : 'Related newsroom updates'}</h2>
              <CardList kind={kind === 'blog' ? 'resources' : 'news'} items={relatedCards} showFilters={false} />
            </section>
          ) : null}
        >
          <>
            <h1 style={{ fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: '52px', lineHeight: '1.08', color: '#2A1620', margin: '0 0 22px', fontWeight: '600', letterSpacing: '-0.015em' }}>{entry.title}</h1>
            <p style={{ fontFamily: 'Manrope,sans-serif', fontSize: '19px', lineHeight: '1.7', color: '#6B4E5E', margin: '0 0 42px' }}>{entry.summary}</p>
            {entry.image_filename && (
              <div className="editorial-article-cover">
                <img src={`/api/editorial-images/${encodeURIComponent(entry.image_filename)}`} alt={entry.title} />
              </div>
            )}
          </>
        </EditorialReader>
      </article>
    </main>
  );
}

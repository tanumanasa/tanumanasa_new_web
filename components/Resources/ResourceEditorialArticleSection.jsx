import EditorialArticle from '@/components/EditorialArticle';

export default function ResourceEditorialArticleSection({ entry, relatedCards }) {
  return (
    <EditorialArticle
      entry={entry}
      kind="blog"
      relatedCards={relatedCards}
      backHref="/resources"
      backLabel="resources"
    />
  );
}

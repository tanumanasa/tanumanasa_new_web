import EditorialArticle from '@/components/EditorialArticle';

export default function NewsroomEditorialArticleSection({ entry, relatedCards }) {
  return (
    <EditorialArticle
      entry={entry}
      kind="news"
      relatedCards={relatedCards}
      backHref="/newsroom"
      backLabel="newsroom"
    />
  );
}

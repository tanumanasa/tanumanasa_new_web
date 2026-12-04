import CardList from '@/components/CardList';
import { CONTENT } from '@/lib/content';
import { editorialCards } from '@/lib/editorial';
import { getResourceCategories } from '@/lib/editorial';

export default function ResourceListSection() {
  const categories = getResourceCategories({ visibleOnly: true }).map(({ name }) => name);

  return (
    <section data-list="resources" aria-label="Resources" style={{background:"#FFFDFB"}}>
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"0 32px 100px"}} data-wrap="">
        <CardList kind="resources" label="Filter resources" categories={categories} categoriesOnly items={[...CONTENT.resources, ...editorialCards('blog')]} />
      </div>
    </section>
  );
}

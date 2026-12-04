import CardList from '@/components/CardList';
import { CONTENT } from '@/lib/content';
import { editorialCards } from '@/lib/editorial';

export default function NewsListSection() {
  return (
    <section data-list="news" aria-label="News and announcements" style={{background:"#FFFDFB"}}>
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"10px 32px 100px"}} data-wrap="">
        <CardList kind="news" label="Filter news" categories={["Press Releases"]} showAll={false} items={[...CONTENT.news, ...editorialCards('news')]} />
      </div>
    </section>
  );
}

import Link from 'next/link';
import CardList from '@/components/CardList';
import { CONTENT } from '@/lib/content';
import { editorialCards } from '@/lib/editorial';
import { pageMeta } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = pageMeta({
  title: "Newsroom | Tanumanasa Announcements & Press",
  description: "Public announcements, press resources and media contact details from Tanumanasa Research.",
  path: "/newsroom",
});

export default function NewsroomPage() {
  return (
    <>
    <div data-stars="50" style={{background:"#FFFDFB",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:"-260px",top:"-260px",width:"760px",height:"560px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(243,226,234,0.85), rgba(245,236,226,0.4) 55%, rgba(255,253,251,0) 75%)"}}></div>
      <div data-drift="" style={{position:"absolute",left:"4%",bottom:"-80px",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(206,169,97,0.18), rgba(206,169,97,0) 70%)"}}></div>
      <div className="tm-side-image-hero" data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"100px 32px 60px",position:"relative"}} data-wrap="" data-sec="">
        <div className="tm-side-image-hero-copy">
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.26em",color:"#97713E",marginBottom:"20px"}}>NEWSROOM</div>
          <h1 data-shimmer="" style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"54px",lineHeight:"1.08",color:"#2A1620",margin:"0 0 18px",fontWeight:"600",letterSpacing:"-0.015em"}}>{"News, press & announcements"}</h1>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"17px",color:"#6B4E5E",margin:"0",maxWidth:"560px"}}>Public announcements, press resources and a direct line for journalists.</p>
        </div>
        <img className="tm-side-image-hero-art" src="/assets/news room 2.svg" alt="Newspapers and media symbols representing Tanumanasa announcements" />
      </div>
    </div>

    <section data-list="news" aria-label="News and announcements" style={{background:"#FFFDFB"}}>
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"10px 32px 100px"}} data-wrap="">
        <CardList kind="news" label="Filter news" categories={["Press Releases"]} showAll={false} items={[...CONTENT.news, ...editorialCards('news')]} />
      </div>
    </section>

    </>
  );
}

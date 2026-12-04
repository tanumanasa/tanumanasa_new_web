import Link from 'next/link';
import NetworkBackground from '@/components/NetworkBackground';

export default function CloudCtaSection() {
  return (
    <div className="tm-network-cta" style={{background:"#F5ECE2"}}>
      <NetworkBackground />
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"96px 32px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"32px",flexWrap:"wrap"}} data-wrap="" data-sec="">
        <div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"36px",color:"#2A1620",margin:"0 0 8px",fontWeight:"600",letterSpacing:"-0.015em"}}>Infrastructure is half the story.</h2>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16px",color:"#6B4E5E",margin:"0"}}>See how we put AI to work on top of it.</p>
        </div>
        <div style={{display:"flex",gap:"14px",flexWrap:"wrap"}}>
          <Link className="hv1" href="/enterprise" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"600",textDecoration:"none",padding:"14px 28px",borderRadius:"999px"}}>Enterprise AI services</Link>
          <Link className="hv7" href="/contact?intent=enterprise" style={{border:"1px solid #CEA961",background:"#fff",color:"#55092B",fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"600",textDecoration:"none",padding:"14px 28px",borderRadius:"999px"}}>Talk to our cloud team</Link>
        </div>
      </div>
    </div>
  );
}

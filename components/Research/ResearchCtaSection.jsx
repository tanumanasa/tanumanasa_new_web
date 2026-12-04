import Link from 'next/link';
import NetworkBackground from '@/components/NetworkBackground';

export default function ResearchCtaSection() {
  return (
    <div className="tm-network-cta" style={{background:"#F5ECE2"}}>
      <NetworkBackground />
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"96px 32px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"32px",flexWrap:"wrap"}} data-wrap="" data-sec="">
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"36px",color:"#2A1620",margin:"0",fontWeight:"600",letterSpacing:"-0.015em"}}>Have a problem worth researching together?</h2>
        <Link className="hv1" href="/contact?intent=research" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"600",textDecoration:"none",padding:"14px 28px",borderRadius:"999px",flex:"none"}}>Collaborate with the lab →</Link>
      </div>
    </div>
  );
}

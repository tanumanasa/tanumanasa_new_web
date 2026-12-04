import Link from 'next/link';

export default function HeroSection() {
  return (
    <div data-stars="50" style={{background:"#FFFDFB",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:"-260px",top:"-260px",width:"760px",height:"560px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(243,226,234,0.85), rgba(245,236,226,0.4) 55%, rgba(255,253,251,0) 75%)"}}></div>
      <div data-drift="" style={{position:"absolute",left:"4%",bottom:"-80px",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(206,169,97,0.18), rgba(206,169,97,0) 70%)"}}></div>
      <div data-spin="" style={{position:"absolute",right:"-100px",top:"-100px",width:"380px",height:"380px",borderRadius:"50%",border:"1px dashed rgba(151,113,62,0.24)"}}></div>
      <div className="tm-side-image-hero" data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px 100px",position:"relative"}} data-wrap="" data-sec="">
        <div className="tm-side-image-hero-copy">
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.26em",color:"#97713E",marginBottom:"20px"}}>RESEARCH LAB</div>
          <h1 data-shimmer="" style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"58px",lineHeight:"1.08",color:"#2A1620",margin:"0 0 24px",maxWidth:"760px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Research that India can build on.</h1>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"18px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 40px",maxWidth:"600px",textWrap:"pretty"}}>We work on the hard problems behind sovereign, efficient AI — and we publish what we learn.</p>
          <Link className="hv1" href="/contact?intent=research" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"600",textDecoration:"none",padding:"15px 32px",borderRadius:"999px",display:"inline-block"}}>Collaborate with the lab</Link>
        </div>
        <img className="tm-side-image-hero-art" src="/assets/RESEARCH_LAB 3.svg" alt="Luminous geometric form representing the research lab" />
      </div>
    </div>
  );
}

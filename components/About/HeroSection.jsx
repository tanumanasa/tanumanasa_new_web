export default function AboutHeroSection() {
  return (
    <div data-stars="50" style={{background:"#FFFDFB",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:"-260px",top:"-260px",width:"760px",height:"560px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(243,226,234,0.85), rgba(245,236,226,0.4) 55%, rgba(255,253,251,0) 75%)"}}></div>
      <div data-drift="" style={{position:"absolute",left:"4%",bottom:"-80px",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(206,169,97,0.18), rgba(206,169,97,0) 70%)"}}></div>
      <div data-spin="" style={{position:"absolute",right:"-120px",top:"-120px",width:"420px",height:"420px",borderRadius:"50%",border:"1px dashed rgba(151,113,62,0.24)"}}></div>
      <div className="tm-about-hero" data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"50px 32px 70px",position:"relative"}} data-wrap="" data-sec="">
        <div className="tm-about-hero-copy">
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.26em",color:"#97713E",marginBottom:"20px"}}>ABOUT TANUMANASA</div>
          <h1 data-shimmer="" style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"58px",lineHeight:"1.08",color:"#2A1620",margin:"0 0 24px",maxWidth:"740px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>A lab that began in Kendujhar, aimed at the world.</h1>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"18px",lineHeight:"1.65",color:"#6B4E5E",margin:"0",maxWidth:"600px",textWrap:"pretty"}}>The story, mission and long horizon of an Odisha-born foundation-model lab and enterprise AI partner.</p>
        </div>
        <img className="tm-about-hero-art" src="/assets/about_illu 2 (2).svg" alt="Illustration representing Tanumanasa's AI research" />
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <div data-stars="60" style={{background:"#FFFDFB",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",left:"50%",top:"-300px",transform:"translateX(-50%)",width:"1000px",height:"640px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(243,226,234,0.9), rgba(245,236,226,0.5) 55%, rgba(255,253,251,0) 75%)"}}></div>
      <div data-spin="" style={{position:"absolute",left:"50%",top:"120px",marginLeft:"-280px",width:"560px",height:"560px",borderRadius:"50%",border:"1px dashed rgba(151,113,62,0.2)"}}></div>
      <div data-reveal="" style={{maxWidth:"820px",margin:"0 auto",padding:"80px 32px 48px",textAlign:"center",position:"relative"}} data-wrap="" data-sec="">
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.26em",color:"#97713E",marginBottom:"28px"}}>FOUNDER VISION · ABINASH DAS</div>
        <h1 data-shimmer="" style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"60px",lineHeight:"1.1",color:"#2A1620",margin:"0",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>A vision for India's AI future</h1>
      </div>
    </div>
  );
}

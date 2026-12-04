export default function AntarikshaHeroSection() {
  return (
    <div data-stars="60" style={{background:"#FFFDFB",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",left:"50%",top:"-320px",transform:"translateX(-50%)",width:"1100px",height:"680px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(243,226,234,0.9), rgba(245,236,226,0.5) 55%, rgba(255,253,251,0) 75%)"}}></div>
      <svg viewBox="0 0 1440 200" style={{position:"absolute",left:"0",right:"0",bottom:"0",width:"100%",opacity:"0.6"}} preserveAspectRatio="none">
        <path d="M0,190 L180,90 L320,150 L520,34 L720,132 L940,58 L1140,124 L1300,76 L1440,116" fill="none" stroke="#CEA961" strokeWidth="1.5"></path>
        <path d="M0,196 L200,140 L400,176 L620,96 L860,168 L1080,120 L1440,150" fill="none" stroke="#CEA961" strokeWidth="1" opacity="0.4"></path>
      </svg>
      <div data-reveal="" style={{maxWidth:"900px",margin:"0 auto",padding:"120px 32px 150px",position:"relative",textAlign:"center"}} data-wrap="" data-sec="">
        <div style={{display:"inline-flex",alignItems:"center",gap:"10px",border:"1px solid #E4D3C3",background:"#fff",borderRadius:"999px",padding:"8px 18px",marginBottom:"34px"}}>
          <span data-pulse="" style={{width:"7px",height:"7px",borderRadius:"50%",background:"#920D54"}}></span>
          <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.18em",color:"#97713E"}}>FLAGSHIP FOUNDATION MODEL FAMILY</span>
        </div>
        <h1 data-shimmer="" style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"80px",lineHeight:"1.02",color:"#2A1620",margin:"0 0 26px",fontWeight:"600",letterSpacing:"-0.015em"}}>Antariksha.ai</h1>
        <p style={{fontFamily:"Manrope,sans-serif",fontSize:"19px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 auto 42px",maxWidth:"620px",textWrap:"pretty"}}>A foundation model family built for Indian languages — with the reasoning depth, efficiency, and sovereignty India's future demands.</p>
        <div style={{display:"flex",gap:"14px",justifyContent:"center",flexWrap:"wrap"}}>
          <a className="hv1" href="#early-access" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"600",textDecoration:"none",padding:"15px 32px",borderRadius:"999px"}}>Request early access</a>
          <a className="hv2" href="/resources#product-briefs" style={{border:"1px solid #E4D3C3",background:"#fff",color:"#55092B",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"600",textDecoration:"none",padding:"15px 32px",borderRadius:"999px"}}>Read the technical brief</a>
        </div>
      </div>
    </div>
  );
}

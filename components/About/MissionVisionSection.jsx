export default function AboutMissionVisionSection() {
  return (
    <div style={{background:"#F5ECE2"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"24px"}} data-cols="2" data-wrap="" data-sec="">
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"48px 44px"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.24em",color:"#920D54",marginBottom:"18px"}}>MISSION</div>
          <p style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"24px",lineHeight:"1.45",color:"#2A1620",margin:"0",textWrap:"pretty"}}>To build sovereign, efficient, and trustworthy foundation models for India's languages, and to make India technologically independent in AI — helping enterprises and institutions adopt it responsibly.</p>
        </div>
        <div style={{background:"#F3E2EA",borderRadius:"16px",padding:"48px 44px",position:"relative",overflow:"hidden"}}>
          <div data-spin="" style={{position:"absolute",right:"-70px",bottom:"-70px",width:"240px",height:"240px",borderRadius:"50%",border:"1px dashed rgba(151,113,62,0.35)"}}></div>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.24em",color:"#920D54",marginBottom:"18px"}}>VISION 2035</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.7",color:"#55092B",margin:"0",position:"relative",textWrap:"pretty"}}>To be among the deep-tech companies that made India technologically independent in AI — with genuine foundation-model sovereignty — widely-used models across the 22 scheduled languages and key low-resource and tribal languages, a respected research output, and deep enterprise adoption across mining, education, healthcare, government, and manufacturing.</p>
        </div>
      </div>
    </div>
  );
}

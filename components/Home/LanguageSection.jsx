import Link from 'next/link';

export default function LanguageSection() {
  return (
    <div style={{background:"#FFFDFB"}}>
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"40px 32px 130px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"96px",alignItems:"center"}} data-cols="2" data-wrap="">
        <div data-reveal="" data-stars="30" style={{position:"relative",height:"440px",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div data-spin="" style={{position:"absolute",width:"400px",height:"400px",borderRadius:"50%",border:"1px dashed rgba(151,113,62,0.35)"}}></div>
          <div data-spin-rev="" style={{position:"absolute",width:"320px",height:"320px",borderRadius:"50%",border:"1px solid rgba(151,113,62,0.28)"}}></div>
          <div style={{position:"absolute",width:"236px",height:"236px",borderRadius:"50%",border:"1px solid rgba(146,13,84,0.18)"}}></div>
          <div data-orbit="" style={{position:"absolute",width:"320px",height:"320px",borderRadius:"50%",animationDuration:"16s"}}>
            <span style={{position:"absolute",left:"50%",top:"-4px",marginLeft:"-4px",width:"8px",height:"8px",borderRadius:"50%",background:"#CEA961",boxShadow:"0 0 12px 3px rgba(206,169,97,0.5)"}}></span>
          </div>
          <div data-orbit="" style={{position:"absolute",width:"236px",height:"236px",borderRadius:"50%",animationDuration:"26s",animationDirection:"reverse"}}>
            <span style={{position:"absolute",left:"50%",top:"-3px",marginLeft:"-3px",width:"6px",height:"6px",borderRadius:"50%",background:"#920D54",boxShadow:"0 0 10px 2px rgba(146,13,84,0.4)"}}></span>
          </div>
          <img data-float="" src="/assets/tanumanasa-mark.svg" alt="Tanumanasa lotus emblem" width="170" height="170" style={{width:"170px",height:"170px",display:"block"}} />
          <span style={{position:"absolute",top:"26px",left:"50%",transform:"translateX(-50%)",fontFamily:"Manrope,sans-serif",fontSize:"12px",color:"#97713E",background:"#FFFDFB",padding:"4px 12px",border:"1px solid #EFE6DB",borderRadius:"999px"}}>हिन्दी</span>
          <span style={{position:"absolute",bottom:"26px",left:"50%",transform:"translateX(-50%)",fontFamily:"Manrope,sans-serif",fontSize:"12px",color:"#97713E",background:"#FFFDFB",padding:"4px 12px",border:"1px solid #EFE6DB",borderRadius:"999px"}}>ଓଡ଼ିଆ</span>
          <span style={{position:"absolute",left:"34px",top:"50%",transform:"translateY(-50%)",fontFamily:"Manrope,sans-serif",fontSize:"12px",color:"#97713E",background:"#FFFDFB",padding:"4px 12px",border:"1px solid #EFE6DB",borderRadius:"999px"}}>বাংলা</span>
          <span style={{position:"absolute",right:"34px",top:"50%",transform:"translateY(-50%)",fontFamily:"Manrope,sans-serif",fontSize:"12px",color:"#97713E",background:"#FFFDFB",padding:"4px 12px",border:"1px solid #EFE6DB",borderRadius:"999px"}}>தமிழ்</span>
        </div>
        <div>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"18px"}}>TANU · MANASA</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"44px",lineHeight:"1.14",color:"#2A1620",margin:"0 0 24px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>A billion people's languages, treated as first-class.</h2>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"17px",lineHeight:"1.75",color:"#6B4E5E",margin:"0 0 18px",textWrap:"pretty"}}>{"The name itself — "}<em style={{color:"#55092B"}}>Tanu</em>{" (body, form) and "}<em style={{color:"#55092B"}}>Manasa</em>{" (mind) — comes from Indian thought: giving form to intelligence, and mind to machines."}</p>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"17px",lineHeight:"1.75",color:"#6B4E5E",margin:"0 0 32px",textWrap:"pretty"}}>That philosophy shapes the work: models built around Indian languages, idioms and knowledge systems rather than translated toward them — from the 22 scheduled languages to the tribal and low-resource ones AI has ignored.</p>
          <Link className="hv5" href="/about" style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Our story →</Link>
        </div>
      </div>
    </div>
  );
}

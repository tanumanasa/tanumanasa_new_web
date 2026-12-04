import Link from 'next/link';

export default function FoundationModelsSection() {
  return (
    <div style={{background:"#FFFDFB",borderTop:"1px solid #EFE6DB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"100px 32px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"24px"}} data-cols="3" data-wrap="" data-sec="">
        <div className="hv4" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"44px 38px",display:"flex",flexDirection:"column"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.2em",color:"#97713E",marginBottom:"18px"}}>FOUNDATION MODELS</div>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"28px",color:"#2A1620",marginBottom:"12px"}}>Antariksha.ai</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 24px",flex:"1"}}>Foundation models for India's languages — Hindi, Odia, Bengali, Tamil, Telugu, Marathi and beyond, in a frugal 7B–32B range.</p>
          <Link className="hv5" href="/antariksha" style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Learn more →</Link>
        </div>
        <div className="hv4" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"44px 38px",display:"flex",flexDirection:"column"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.2em",color:"#97713E",marginBottom:"18px"}}>{"KNOWLEDGE & SEARCH"}</div>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"28px",color:"#2A1620",marginBottom:"12px"}}>Vichayan AI</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 24px",flex:"1"}}>{"Intelligent search & reasoning over your own knowledge — ask in natural language, get sourced answers across Indian languages."}</p>
          <Link className="hv5" href="/vichayan" style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Learn more →</Link>
        </div>
        <div className="hv4" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"44px 38px",display:"flex",flexDirection:"column"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.2em",color:"#97713E",marginBottom:"18px"}}>AUTOMATION</div>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"28px",color:"#2A1620",marginBottom:"12px"}}>Enterprise AI Agents</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 24px",flex:"1"}}>Production-grade agents for real workflows — deployed securely on your cloud, with humans in the loop.</p>
          <Link className="hv5" href="/agents" style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Learn more →</Link>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';

export default function DisciplinesSection() {
  return (
    <div style={{background:"#F5ECE2"}}>
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"120px 32px"}} data-wrap="" data-sec="">
        <div data-reveal="" style={{maxWidth:"560px",marginBottom:"80px"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"18px"}}>HOW WE WORK</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"44px",lineHeight:"1.14",color:"#2A1620",margin:"0",fontWeight:"600",letterSpacing:"-0.015em"}}>One lab. Three disciplines.</h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"0"}} data-cols="3">
          <div style={{borderLeft:"1px solid #E4D3C3",padding:"8px 40px 8px 32px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"19px",color:"#97713E",marginBottom:"22px"}}>०१</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"25px",color:"#2A1620",marginBottom:"14px"}}>Research, in the open</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.7",color:"#6B4E5E",margin:"0 0 22px",textWrap:"pretty"}}>Foundation models, agentic systems, multimodal and scientific AI, and AI safety — published as we learn. Frugal, efficient development is our discipline.</p>
            <Link className="hv5" href="/research" style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Read our research →</Link>
          </div>
          <div style={{borderLeft:"1px solid #E4D3C3",padding:"8px 40px 8px 32px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"19px",color:"#97713E",marginBottom:"22px"}}>०२</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"25px",color:"#2A1620",marginBottom:"14px"}}>Technological independence</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.7",color:"#6B4E5E",margin:"0 0 22px",textWrap:"pretty"}}>Models trained, aligned and governed in India — made achievable by cost-efficient development. The goal: an India that builds its own AI rather than importing it.</p>
            <Link className="hv5" href="/vision" style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>The vision →</Link>
          </div>
          <div style={{borderLeft:"1px solid #E4D3C3",padding:"8px 40px 8px 32px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"19px",color:"#97713E",marginBottom:"22px"}}>०३</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"25px",color:"#2A1620",marginBottom:"14px"}}>Research that pays its way</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.7",color:"#6B4E5E",margin:"0 0 22px",textWrap:"pretty"}}>As an AWS Partner we take enterprises from pilot to production — strategy, agents, and cloud infrastructure that holds up in the real world.</p>
            <Link className="hv5" href="/enterprise" style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Enterprise AI →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

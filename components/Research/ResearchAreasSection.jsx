import Link from 'next/link';

export default function ResearchAreasSection() {
  return (
    <div style={{background:"#F5ECE2"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"100px 32px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"22px"}} data-cols="3" data-wrap="" data-sec="">
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 28px"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"14px"}}>RESEARCH POSITION</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 18px"}}>Our current position statement on why efficient model development matters for sovereign AI.</p>
          <Link className="hv5" href="/resources#research-report" style={{fontFamily:"Manrope,sans-serif",fontSize:"14px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Read →</Link>
        </div>
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 28px"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"14px"}}>OPEN SOURCE</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 18px"}}>Public code repositories from the Tanumanasa organisation, where available.</p>
          <a className="hv5" href="https://github.com/tanumanasa" target="_blank" rel="noopener noreferrer" style={{fontFamily:"Manrope,sans-serif",fontSize:"14px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>GitHub →<span className="sr-only">{" (opens in a new tab)"}</span></a>
        </div>
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 28px"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"14px"}}>COLLABORATIONS</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 18px"}}>Research collaboration is welcome across efficient AI, Indian languages, and responsible deployment.</p>
          <Link className="hv5" href="/contact?intent=research" style={{fontFamily:"Manrope,sans-serif",fontSize:"14px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Propose one →</Link>
        </div>
      </div>
    </div>
  );
}

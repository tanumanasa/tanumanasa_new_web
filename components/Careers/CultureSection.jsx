import Link from 'next/link';

export default function CultureSection() {
  return (
    <div style={{background:"#FFFDFB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"100px 32px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"22px"}} data-cols="2" data-wrap="" data-sec="">
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"38px 36px"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"12px"}}>INTERNSHIPS</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.7",color:"#6B4E5E",margin:"0 0 18px"}}>A structured programme: real model work, a named mentor, and a final artefact you can publish. Open to students across India.</p>
          <a className="hv5" href="https://forms.gle/wuyVh6dzpdiiVrUDA" target="_blank" rel="noopener noreferrer" style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>How to apply →</a>
        </div>
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"38px 36px"}}>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"12px"}}>RESEARCH FELLOWSHIPS</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.7",color:"#6B4E5E",margin:"0 0 18px"}}>For academics and advanced students — tied to the Research Lab and our university collaborations on frugal AI and Indic datasets.</p>
          <Link className="hv5" href="/research" style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>See the lab →</Link>
        </div>
      </div>
    </div>
  );
}

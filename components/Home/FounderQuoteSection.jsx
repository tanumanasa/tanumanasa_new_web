import Link from 'next/link';

export default function FounderQuoteSection() {
  return (
    <div style={{background:"#FFFDFB"}}>
      <div data-reveal="" style={{maxWidth:"760px",margin:"0 auto",padding:"130px 32px",textAlign:"center"}} data-wrap="" data-sec="">
        <img loading="lazy" decoding="async" src="/assets/tanumanasa-mark.svg" alt="" width="82" height="92" style={{width:"92px",height:"92px",display:"block",margin:"0 auto 30px"}} />
        <blockquote style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"33px",lineHeight:"1.42",color:"#2A1620",margin:"0 0 34px",textWrap:"pretty"}}>"India should not only use the world's AI — it should build its own, in its own languages, on its own terms."</blockquote>
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"600",color:"#55092B"}}>Abinash Das</div>
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.2em",color:"#97713E",margin:"5px 0 34px"}}>{"FOUNDER & CEO"}</div>
        <Link className="hv5" href="/vision" style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Read the vision →</Link>
      </div>
    </div>
  );
}

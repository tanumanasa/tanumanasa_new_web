import Link from 'next/link';

export default function ResearchUpdatesSection() {
  return (
    <div style={{background:"#FFFDFB"}}>
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"0 32px 130px"}} data-wrap="">
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:"24px",marginBottom:"48px",flexWrap:"wrap"}}>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"38px",color:"#2A1620",margin:"0",fontWeight:"600",letterSpacing:"-0.015em"}}>{"Research & updates"}</h2>
          <Link className="hv5" href="/newsroom" style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>View all →</Link>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"24px"}} data-cols="3">
          <Link className="hv6" href="/newsroom" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 32px",display:"block"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.18em",color:"#97713E",marginBottom:"16px"}}>PRESS · JUL 2026</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"21px",lineHeight:"1.35",color:"#2A1620"}}>Antariksha.ai early-access waitlist opens</div>
          </Link>
          <Link className="hv6" href="/newsroom" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 32px",display:"block"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.18em",color:"#97713E",marginBottom:"16px"}}>RESEARCH · JUN 2026</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"21px",lineHeight:"1.35",color:"#2A1620"}}>Dataset initiative expands to university partners</div>
          </Link>
          <Link className="hv6" href="/newsroom" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 32px",display:"block"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.18em",color:"#97713E",marginBottom:"16px"}}>BLOG · MAY 2026</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"21px",lineHeight:"1.35",color:"#2A1620"}}>{"Frugal AI as a research discipline, with IIM-K & Cambridge"}</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

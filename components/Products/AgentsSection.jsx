import Link from 'next/link';

export default function AgentsSection() {
  return (
    <div id="agents" style={{background:"#FFFDFB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px",display:"grid",gridTemplateColumns:"1fr 1.1fr",gap:"80px",alignItems:"center"}} data-cols="2" data-wrap="" data-sec="">
        <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
          <div style={{background:"#F3E2EA",borderRadius:"12px",padding:"20px 24px",display:"flex",gap:"16px",alignItems:"center"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.14em",color:"#920D54",flex:"none"}}>AGENT</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#2A1620"}}>Document processing — extract, classify, file</span>
          </div>
          <div style={{background:"#F3E2EA",borderRadius:"12px",padding:"20px 24px",display:"flex",gap:"16px",alignItems:"center",marginLeft:"28px"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.14em",color:"#920D54",flex:"none"}}>AGENT</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#2A1620"}}>Customer support — multilingual, escalation-aware</span>
          </div>
          <div style={{background:"#F3E2EA",borderRadius:"12px",padding:"20px 24px",display:"flex",gap:"16px",alignItems:"center"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.14em",color:"#920D54",flex:"none"}}>AGENT</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#2A1620"}}>Internal knowledge — answers grounded in your systems</span>
          </div>
          <div style={{background:"#F3E2EA",borderRadius:"12px",padding:"20px 24px",display:"flex",gap:"16px",alignItems:"center",marginLeft:"28px"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.14em",color:"#920D54",flex:"none"}}>AGENT</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#2A1620"}}>Process automation — hours saved, faster cycles</span>
          </div>
        </div>
        <div>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>ENTERPRISE AI AGENTS</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"42px",lineHeight:"1.14",color:"#2A1620",margin:"0 0 20px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>The result first. The technology second.</h2>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.75",color:"#6B4E5E",margin:"0 0 24px",textWrap:"pretty"}}>Autonomous and assistive agents built for real enterprise workflows — document processing, customer support, internal knowledge, and process automation — deployed securely on your cloud. This is where our research earns its keep.</p>
          <div style={{display:"flex",gap:"10px",flexWrap:"wrap",marginBottom:"32px"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"13.5px",color:"#55092B",background:"#F5ECE2",padding:"7px 16px",borderRadius:"999px"}}>Workflow agents</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"13.5px",color:"#55092B",background:"#F5ECE2",padding:"7px 16px",borderRadius:"999px"}}>{"Tool & integration use"}</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"13.5px",color:"#55092B",background:"#F5ECE2",padding:"7px 16px",borderRadius:"999px"}}>Human-in-the-loop</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"13.5px",color:"#55092B",background:"#F5ECE2",padding:"7px 16px",borderRadius:"999px"}}>Observability</span>
          </div>
          <Link className="hv1" href="/enterprise" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"600",textDecoration:"none",padding:"14px 28px",borderRadius:"999px",display:"inline-block"}}>See enterprise services →</Link>
        </div>
      </div>
    </div>
  );
}

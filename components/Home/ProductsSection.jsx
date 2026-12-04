import Link from 'next/link';

export default function ProductsSection() {
  return (
    <div style={{background:"#FFFDFB",borderTop:"1px solid #EFE6DB"}}>
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"130px 32px"}} data-wrap="" data-sec="">
        <div data-reveal="" style={{textAlign:"center",maxWidth:"640px",margin:"0 auto 72px"}} data-wrap="">
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"18px"}}>WHAT WE BUILD</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"46px",lineHeight:"1.12",color:"#2A1620",margin:"0",fontWeight:"600",letterSpacing:"-0.015em"}}>From the lab to the front lines of work</h2>
        </div>
        <div data-reveal="" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"24px"}} data-cols="3">
          <div className="hv4" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"44px 38px",display:"flex",flexDirection:"column"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.2em",color:"#97713E",marginBottom:"20px"}}>FOUNDATION MODELS</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"28px",color:"#2A1620",marginBottom:"14px"}}>Antariksha.ai</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 28px",flex:"1"}}>Foundation models built for Indian languages — Hindi, Odia, Bengali, Tamil, Telugu, Marathi and beyond — with sovereignty and frugality at the core.</p>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"28px"}}>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",color:"#55092B",background:"#F5ECE2",padding:"5px 12px",borderRadius:"999px"}}>7B–32B</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",color:"#55092B",background:"#F5ECE2",padding:"5px 12px",borderRadius:"999px"}}>22+ languages</span>
            </div>
            <Link className="hv5" href="/antariksha" style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>Explore the model →</Link>
          </div>
          <div className="hv4" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"44px 38px",display:"flex",flexDirection:"column"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.2em",color:"#97713E",marginBottom:"20px"}}>{"KNOWLEDGE & SEARCH"}</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"28px",color:"#2A1620",marginBottom:"14px"}}>Vichayan AI</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 28px",flex:"1"}}>Ask questions of your own documents and data in natural language, across Indian languages — with sourced, cited answers.</p>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"28px"}}>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",color:"#55092B",background:"#F5ECE2",padding:"5px 12px",borderRadius:"999px"}}>RAG + citations</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",color:"#55092B",background:"#F5ECE2",padding:"5px 12px",borderRadius:"999px"}}>Your data</span>
            </div>
            <Link className="hv5" href="/vichayan" style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>See Vichayan →</Link>
          </div>
          <div className="hv4" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"44px 38px",display:"flex",flexDirection:"column"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"10.5px",letterSpacing:"0.2em",color:"#97713E",marginBottom:"20px"}}>AUTOMATION</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"28px",color:"#2A1620",marginBottom:"14px"}}>Enterprise AI Agents</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 0 28px",flex:"1"}}>Production-grade agents for real workflows — document processing, support, internal knowledge — deployed securely on your cloud.</p>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"28px"}}>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",color:"#55092B",background:"#F5ECE2",padding:"5px 12px",borderRadius:"999px"}}>Human-in-the-loop</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",color:"#55092B",background:"#F5ECE2",padding:"5px 12px",borderRadius:"999px"}}>AWS</span>
            </div>
            <Link className="hv5" href="/agents" style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"700",color:"#920D54",textDecoration:"none"}}>See agents →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

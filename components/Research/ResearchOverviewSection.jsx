export default function ResearchOverviewSection() {
  return (
    <div style={{background:"#FFFDFB",borderTop:"1px solid #EFE6DB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px"}} data-wrap="" data-sec="">
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>RESEARCH AREAS</div>
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",color:"#2A1620",margin:"0 0 56px",fontWeight:"600",letterSpacing:"-0.015em"}}>Six problems worth a decade.</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"22px"}} data-cols="3">
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 30px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०१</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"22px",color:"#2A1620",marginBottom:"10px"}}>Foundation Models</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>Efficient, multilingual base models for Indian languages.</p>
          </div>
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 30px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०२</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"22px",color:"#2A1620",marginBottom:"10px"}}>Agentic AI</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>Reliable autonomous agents for real workflows.</p>
          </div>
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 30px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०३</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"22px",color:"#2A1620",marginBottom:"10px"}}>Multimodal AI</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>Vision, speech and text for Indian contexts.</p>
          </div>
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 30px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०४</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"22px",color:"#2A1620",marginBottom:"10px"}}>Mining AI</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>Domain models and safety systems for mining.</p>
          </div>
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 30px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०५</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"22px",color:"#2A1620",marginBottom:"10px"}}>Scientific AI</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>AI for research, simulation and discovery.</p>
          </div>
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px 30px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०६</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"22px",color:"#2A1620",marginBottom:"10px"}}>AI Safety</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>Alignment, evaluation and responsible deployment.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

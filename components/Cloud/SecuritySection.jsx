export default function SecuritySection() {
  return (
    <div style={{background:"#FFFDFB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px"}} data-wrap="" data-sec="">
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",color:"#2A1620",margin:"0 0 56px",fontWeight:"600",letterSpacing:"-0.015em"}}>Four layers of capability.</h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"22px"}} data-cols="2">
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"36px 32px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०१</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"10px"}}>Cloud Modernisation</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.7",color:"#6B4E5E",margin:"0"}}>Migration, re-architecture and cost optimisation for AI-ready infrastructure.</p>
          </div>
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"36px 32px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०२</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"10px"}}>GenAI Infrastructure</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.7",color:"#6B4E5E",margin:"0"}}>RAG pipelines, model hosting, vector databases, MLOps.</p>
          </div>
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"36px 32px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०३</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"10px"}}>GPU Infrastructure</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.7",color:"#6B4E5E",margin:"0"}}>Training and inference compute, scaling, efficiency.</p>
          </div>
          <div className="hv6" style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"36px 32px"}}>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"16px",color:"#97713E",marginBottom:"16px"}}>०४</div>
            <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"10px"}}>Managed Services</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.7",color:"#6B4E5E",margin:"0"}}>Ongoing operations, monitoring, security and support.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

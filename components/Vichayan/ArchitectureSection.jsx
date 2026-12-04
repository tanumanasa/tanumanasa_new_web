export default function ArchitectureSection() {
  return (
    <div id="architecture" style={{background:"#F5ECE2"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px"}} data-wrap="" data-sec="">
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>ARCHITECTURE</div>
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",lineHeight:"1.16",color:"#2A1620",margin:"0 0 14px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Retrieval first. Generation second. Citations always.</h2>
        <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.75",color:"#6B4E5E",margin:"0",maxWidth:"640px",textWrap:"pretty"}}>Vichayan grounds every response in your own content. If the sources do not support an answer, it says so instead of guessing.</p>
        <ol style={{listStyle:"none",padding:"0",margin:"56px 0 0",display:"grid",gridTemplateColumns:"repeat(5,minmax(0,1fr))",gap:"0"}} data-cols="5">
          <li style={{borderLeft:"1px solid #E4D3C3",padding:"4px 24px 4px 22px"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"12px",fontWeight:"700"}}>01 · INGEST</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>Documents, scans and records are collected from connected sources and kept in sync.</p>
          </li>
          <li style={{borderLeft:"1px solid #E4D3C3",padding:"4px 24px 4px 22px"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"12px",fontWeight:"700"}}>02 · UNDERSTAND</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>OCR, language detection and Indic-aware chunking and embeddings prepare content for search.</p>
          </li>
          <li style={{borderLeft:"1px solid #E4D3C3",padding:"4px 24px 4px 22px"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"12px",fontWeight:"700"}}>03 · RETRIEVE</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>Hybrid keyword and semantic search finds the most relevant passages, filtered by permissions.</p>
          </li>
          <li style={{borderLeft:"1px solid #E4D3C3",padding:"4px 24px 4px 22px"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"12px",fontWeight:"700"}}>04 · REASON</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>A language model — Antariksha.ai or your model of choice — composes an answer only from those passages.</p>
          </li>
          <li style={{borderLeft:"1px solid #E4D3C3",padding:"4px 24px 4px 22px"}}>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.2em",color:"#920D54",marginBottom:"12px",fontWeight:"700"}}>05 · CITE</div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.65",color:"#6B4E5E",margin:"0"}}>Answers link back to sources; unsupported questions are declined rather than invented.</p>
          </li>
        </ol>
      </div>
    </div>
  );
}

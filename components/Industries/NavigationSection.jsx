export default function IndustryNavigationSection() {
  return (
    <div style={{background:"#FFFDFB",borderTop:"1px solid #EFE6DB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"100px 32px",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"22px"}} data-cols="3" data-wrap="" data-sec="">
        <a className="hv6" href="#mining" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 30px",display:"block"}}>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"8px"}}>Mining</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.6",color:"#6B4E5E",margin:"0"}}>Safety, productivity, prediction</p>
        </a>
        <a className="hv6" href="#education" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 30px",display:"block"}}>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"8px"}}>Education</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.6",color:"#6B4E5E",margin:"0"}}>Multilingual learning, access</p>
        </a>
        <a className="hv6" href="#healthcare" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 30px",display:"block"}}>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"8px"}}>Healthcare</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.6",color:"#6B4E5E",margin:"0"}}>Access, documentation, triage support</p>
        </a>
        <a className="hv6" href="#government" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 30px",display:"block"}}>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"8px"}}>Government</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.6",color:"#6B4E5E",margin:"0"}}>Citizen services in regional languages</p>
        </a>
        <a className="hv6" href="#manufacturing" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 30px",display:"block"}}>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"8px"}}>Manufacturing</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.6",color:"#6B4E5E",margin:"0"}}>Quality, maintenance, automation</p>
        </a>
        <a className="hv6" href="#research-inst" style={{textDecoration:"none",background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 30px",display:"block"}}>
          <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"23px",color:"#2A1620",marginBottom:"8px"}}>Research Institutions</div>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.6",color:"#6B4E5E",margin:"0"}}>Discovery, data, collaboration</p>
        </a>
      </div>
    </div>
  );
}

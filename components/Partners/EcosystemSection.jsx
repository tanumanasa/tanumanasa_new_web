export default function EcosystemSection() {
  return (
    <div style={{background:"#FFFDFB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"100px 32px"}} data-wrap="" data-sec="">
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"38px",color:"#2A1620",margin:"0 0 48px",fontWeight:"600",letterSpacing:"-0.015em"}}>The ecosystem, in plain words.</h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"18px"}} data-cols="2">
          <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"28px 30px",display:"flex",gap:"20px",alignItems:"baseline"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.16em",color:"#920D54",flex:"none",width:"150px"}}>INSTITUTIONAL</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E"}}><a href="https://stpi.in/" target="_blank" rel="noopener noreferrer" className="tm-link">STPI</a> · <a href="https://startupodisha.gov.in/" target="_blank" rel="noopener noreferrer" className="tm-link">Startup Odisha</a> · AIC Nalanda · O-HUB — incubation, infrastructure, and state ecosystem context.</span>
          </div>
          <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"28px 30px",display:"flex",gap:"20px",alignItems:"baseline"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.16em",color:"#920D54",flex:"none",width:"150px"}}>CLOUD / TECH</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E"}}><a href="https://aws.amazon.com/" target="_blank" rel="noopener noreferrer" className="tm-link">AWS</a> — cloud infrastructure and services used for enterprise cloud work.</span>
          </div>
          <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"28px 30px",display:"flex",gap:"20px",alignItems:"baseline"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.16em",color:"#920D54",flex:"none",width:"150px"}}>NATIONAL MISSION</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E"}}><a href="https://indiaai.gov.in/" target="_blank" rel="noopener noreferrer" className="tm-link">IndiaAI</a> — the national mission and public resource for indigenous AI capability.</span>
          </div>
          <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"28px 30px",display:"flex",gap:"20px",alignItems:"baseline"}}>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.16em",color:"#920D54",flex:"none",width:"150px"}}>ACADEMIC</span>
            <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.65",color:"#6B4E5E"}}>Academic collaborators, dataset contributors, and research studies inform our work.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

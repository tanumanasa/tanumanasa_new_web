export default function TrustSection() {
  return (
    <div style={{background:"#FFFDFB",borderTop:"1px solid #EFE6DB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px"}} data-wrap="" data-sec="">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1.1fr",gap:"72px",alignItems:"start"}} data-cols="2">
          <div>
            <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>SECURITY</div>
            <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",lineHeight:"1.16",color:"#2A1620",margin:"0 0 16px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Your knowledge stays yours.</h2>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.75",color:"#6B4E5E",margin:"0",maxWidth:"480px",textWrap:"pretty"}}>Vichayan is built for organisations whose documents cannot leave their control.</p>
          </div>
          <ul style={{listStyle:"none",padding:"0",margin:"0",display:"flex",flexDirection:"column",gap:"14px"}}>
            <li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.6",color:"#4A3540"}}>
              <span aria-hidden="true" style={{flex:"none",width:"22px",height:"22px",borderRadius:"50%",background:"#F3E2EA",color:"#920D54",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"700",marginTop:"1px"}}>✓</span>
              <span>Deployed in your cloud account or on-premises — your data stays in your environment</span>
            </li>
            <li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.6",color:"#4A3540"}}>
              <span aria-hidden="true" style={{flex:"none",width:"22px",height:"22px",borderRadius:"50%",background:"#F3E2EA",color:"#920D54",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"700",marginTop:"1px"}}>✓</span>
              <span>Search results respect existing document permissions and roles</span>
            </li>
            <li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.6",color:"#4A3540"}}>
              <span aria-hidden="true" style={{flex:"none",width:"22px",height:"22px",borderRadius:"50%",background:"#F3E2EA",color:"#920D54",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"700",marginTop:"1px"}}>✓</span>
              <span>Encryption in transit and at rest</span>
            </li>
            <li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.6",color:"#4A3540"}}>
              <span aria-hidden="true" style={{flex:"none",width:"22px",height:"22px",borderRadius:"50%",background:"#F3E2EA",color:"#920D54",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"700",marginTop:"1px"}}>✓</span>
              <span>Query and access audit logs for compliance review</span>
            </li>
            <li style={{display:"flex",gap:"14px",alignItems:"flex-start",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",lineHeight:"1.6",color:"#4A3540"}}>
              <span aria-hidden="true" style={{flex:"none",width:"22px",height:"22px",borderRadius:"50%",background:"#F3E2EA",color:"#920D54",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:"700",marginTop:"1px"}}>✓</span>
              <span>Your content is never used to train shared models without explicit written consent</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

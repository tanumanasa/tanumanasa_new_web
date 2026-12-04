export default function AntarikshaLanguagesSection() {
  return (
    <div id="languages" style={{background:"#F5ECE2"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px"}} data-wrap="" data-sec="">
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>LANGUAGES</div>
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",lineHeight:"1.16",color:"#2A1620",margin:"0 0 14px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Built for India's languages — in phases.</h2>
        <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.75",color:"#6B4E5E",margin:"0",maxWidth:"640px",textWrap:"pretty"}}>The currently supported languages are listed separately from languages planned for later phases. Coverage is updated with each verified model release.</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"22px",marginTop:"44px"}} data-cols="2">
          <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 30px"}}>
            <h3 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:"600",fontSize:"20px",color:"#2A1620",margin:"0 0 6px"}}>Currently supported</h3>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14px",color:"#75606C",margin:"0 0 20px"}}>Available in the current Antariksha.ai release</p>
            <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#55092B",background:"#fff",border:"1.5px solid #CEA961",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Hindi · हिन्दी</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#55092B",background:"#fff",border:"1.5px solid #CEA961",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Odia · ଓଡ଼ିଆ</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#55092B",background:"#fff",border:"1.5px solid #CEA961",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Bengali · বাংলা</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#55092B",background:"#fff",border:"1.5px solid #CEA961",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Tamil · தமிழ்</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#55092B",background:"#fff",border:"1.5px solid #CEA961",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Telugu · తెలుగు</span>
            </div>
          </div>
          <div style={{background:"rgba(255,255,255,0.6)",border:"1px dashed #C9B49A",borderRadius:"16px",padding:"32px 30px"}}>
            <h3 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:"600",fontSize:"20px",color:"#2A1620",margin:"0 0 6px"}}>Roadmap</h3>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14px",color:"#75606C",margin:"0 0 20px"}}>Planned for later releases</p>
            <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",background:"#fff",border:"1px dashed #C9B49A",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Marathi · मराठी</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",background:"#fff",border:"1px dashed #C9B49A",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Gujarati · ગુજરાતી</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",background:"#fff",border:"1px dashed #C9B49A",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Kannada · ಕನ್ನಡ</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",background:"#fff",border:"1px dashed #C9B49A",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Malayalam · മലയാളം</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",background:"#fff",border:"1px dashed #C9B49A",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Punjabi · ਪੰਜਾਬੀ</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",background:"#fff",border:"1px dashed #C9B49A",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Assamese · অসমীয়া</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",background:"#fff",border:"1px dashed #C9B49A",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>Santali · ᱥᱟᱱᱛᱟᱲᱤ</span>
              <span style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",background:"#fff",border:"1px dashed #C9B49A",padding:"9px 18px",borderRadius:"999px",fontWeight:"600"}}>{"+ other scheduled & tribal languages"}</span>
            </div>
          </div>
        </div>
        <p style={{fontFamily:"Manrope,sans-serif",fontSize:"13.5px",color:"#75606C",margin:"20px 0 0"}}>Availability of each language is confirmed in the model card at release.</p>
      </div>
    </div>
  );
}

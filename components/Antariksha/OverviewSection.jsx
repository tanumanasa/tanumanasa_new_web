export default function AntarikshaOverviewSection() {
  return (
    <div style={{background:"#FFFDFB",borderTop:"1px solid #EFE6DB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px",display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:"88px"}} data-cols="2" data-wrap="" data-sec="">
        <div>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>WHAT IS ANTARIKSHA.AI?</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",lineHeight:"1.16",color:"#2A1620",margin:"0",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Indian languages as first-class citizens, not an afterthought.</h2>
        </div>
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"17px",lineHeight:"1.75",color:"#6B4E5E"}}>
          <p style={{margin:"0",textWrap:"pretty"}}>Antariksha.ai is a domain-specific foundation model family developed by Tanumanasa, focused on India's languages — including Hindi, Odia, Bengali, Tamil, Telugu, Marathi and others. Rather than treating Indian languages as an afterthought, Antariksha.ai is built around them: continued pre-training on Indian-language corpora, instruction tuning, and alignment for the contexts where it will actually be used.</p>
        </div>
      </div>
    </div>
  );
}

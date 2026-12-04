export default function LinksSection() {
  return (
    <section aria-labelledby="find-us-heading"  >
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"22px 12px 20px"}} data-wrap="">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",gap:"24px",marginBottom:"24px",flexWrap:"wrap"}}>
          <div>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:".22em",color:"#8A6534",margin:"0 0 12px",fontWeight:"700",textTransform:"uppercase"}}>Find us</p>
            <h2 id="find-us-heading" style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"32px",lineHeight:"1.15",color:"#2A1620",margin:"0",fontWeight:"600"}}>Tanumanasa Research, Bhubaneswar</h2>
          </div>
          <a href="https://maps.app.goo.gl/LJAXhUh7M99s8jXv8" target="_blank" rel="noopener noreferrer" className="tm-link" style={{fontSize:"15.5px"}}>Open in Google Maps <span aria-hidden="true">↗</span></a>
        </div>
         
      </div>
    </section>
  );
}

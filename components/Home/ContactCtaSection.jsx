import Link from 'next/link';

export default function ContactCtaSection() {
  return (
    <div data-stars="50" style={{background:"#F5ECE2",position:"relative",overflow:"hidden"}}>
      <div data-spin="" style={{position:"absolute",left:"50%",top:"50%",margin:"-410px 0 0 -410px",width:"820px",height:"820px",borderRadius:"50%",border:"1px dashed rgba(151,113,62,0.22)"}}></div>
      <div data-spin-rev="" style={{position:"absolute",left:"50%",top:"50%",margin:"-310px 0 0 -310px",width:"620px",height:"620px",borderRadius:"50%",border:"1px solid rgba(151,113,62,0.16)"}}></div>
      <div data-orbit="" style={{position:"absolute",left:"50%",top:"50%",margin:"-310px 0 0 -310px",width:"620px",height:"620px",borderRadius:"50%",animationDuration:"30s"}}>
        <span style={{position:"absolute",left:"50%",top:"-4px",marginLeft:"-4px",width:"8px",height:"8px",borderRadius:"50%",background:"#CEA961",boxShadow:"0 0 14px 3px rgba(206,169,97,0.5)"}}></span>
      </div>
      <div data-drift="" style={{position:"absolute",left:"10%",top:"20%",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(206,169,97,0.18), rgba(206,169,97,0) 70%)"}}></div>
      <div data-drift="" style={{position:"absolute",right:"8%",bottom:"10%",width:"340px",height:"340px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(146,13,84,0.09), rgba(146,13,84,0) 70%)",animationDelay:"-8s"}}></div>
      <div data-reveal="" style={{maxWidth:"820px",margin:"0 auto",padding:"120px 32px",textAlign:"center",position:"relative"}} data-wrap="" data-sec="">
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"48px",lineHeight:"1.14",color:"#2A1620",margin:"0 0 40px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Let's build India's AI future together.</h2>
        <div style={{display:"flex",gap:"14px",justifyContent:"center",flexWrap:"wrap"}}>
          <Link className="hv1" href="/contact?intent=enterprise" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"600",textDecoration:"none",padding:"15px 32px",borderRadius:"999px"}}>Book a consultation</Link>
          <Link className="hv7" href="/careers" style={{border:"1px solid #CEA961",background:"#fff",color:"#55092B",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"600",textDecoration:"none",padding:"15px 32px",borderRadius:"999px"}}>Explore careers</Link>
        </div>
      </div>
    </div>
  );
}

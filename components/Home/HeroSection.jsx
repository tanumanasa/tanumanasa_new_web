import Link from 'next/link';

export default function HeroSection() {
  return (
    <div data-stars="70" style={{background:"#FFFDFB",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",left:"50%",top:"-340px",transform:"translateX(-50%)",width:"1100px",height:"700px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(243,226,234,0.9), rgba(245,236,226,0.5) 55%, rgba(255,253,251,0) 75%)"}}></div>
      <div data-drift="" style={{position:"absolute",left:"8%",top:"120px",width:"260px",height:"260px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(206,169,97,0.22), rgba(206,169,97,0) 70%)"}}></div>
      <div data-drift="" style={{position:"absolute",right:"6%",top:"360px",width:"320px",height:"320px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(146,13,84,0.10), rgba(146,13,84,0) 70%)",animationDelay:"-9s"}}></div>
      <div data-float="" style={{position:"absolute",left:"50%",top:"96px",marginLeft:"-260px",width:"520px",height:"520px",borderRadius:"50%",border:"1px solid rgba(151,113,62,0.16)"}}></div>
      <div data-spin-rev="" style={{position:"absolute",left:"50%",top:"36px",marginLeft:"-320px",width:"640px",height:"640px",borderRadius:"50%",border:"1px solid rgba(151,113,62,0.10)"}}></div>
      <div data-spin="" style={{position:"absolute",left:"50%",top:"156px",marginLeft:"-200px",width:"400px",height:"400px",borderRadius:"50%",border:"1px dashed rgba(151,113,62,0.25)"}}></div>
      <div data-orbit="" style={{position:"absolute",left:"50%",top:"156px",marginLeft:"-200px",width:"400px",height:"400px",borderRadius:"50%"}}>
        <span style={{position:"absolute",left:"50%",top:"-4px",marginLeft:"-4px",width:"8px",height:"8px",borderRadius:"50%",background:"#CEA961",boxShadow:"0 0 14px 3px rgba(206,169,97,0.55)"}}></span>
      </div>
      <div data-orbit="" style={{position:"absolute",left:"50%",top:"36px",marginLeft:"-320px",width:"640px",height:"640px",borderRadius:"50%",animationDuration:"38s",animationDirection:"reverse"}}>
        <span style={{position:"absolute",left:"50%",top:"-3px",marginLeft:"-3px",width:"6px",height:"6px",borderRadius:"50%",background:"#920D54",boxShadow:"0 0 12px 2px rgba(146,13,84,0.4)"}}></span>
      </div>
      <div data-reveal="" data-hero-scene="" style={{maxWidth:"900px",margin:"0 auto",padding:"130px 32px 96px",position:"relative",textAlign:"center",transformStyle:"preserve-3d",willChange:"transform"}} data-wrap="" data-sec="">
        <div style={{display:"inline-flex",alignItems:"center",gap:"10px",border:"1px solid #E4D3C3",background:"#fff",borderRadius:"999px",padding:"8px 18px",marginBottom:"36px"}}>
          <span data-pulse="" style={{width:"7px",height:"7px",borderRadius:"50%",background:"#920D54"}}></span>
          <span style={{fontFamily:"Manrope,sans-serif",fontSize:"12px",letterSpacing:"0.18em",color:"#97713E"}}>DEEP-TECH AI RESEARCH · FROM ODISHA, FOR BHARAT</span>
        </div>
        <h1 data-shimmer="" style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"74px",lineHeight:"1.06",color:"#2A1620",margin:"0 0 30px",fontWeight:"600",letterSpacing:"-0.02em",textWrap:"pretty"}}>Giving form to intelligence. And mind to machines.</h1>
        <p style={{fontFamily:"Manrope,sans-serif",fontSize:"19px",lineHeight:"1.65",color:"#6B4E5E",margin:"0 auto 44px",maxWidth:"600px",textWrap:"pretty"}}>Tanumanasa is a deep-tech company building foundation models for India's languages — toward a technologically independent India.</p>
        <div style={{display:"flex",gap:"14px",justifyContent:"center",flexWrap:"wrap"}}>
          <Link className="hv1" href="/antariksha" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"600",textDecoration:"none",padding:"15px 32px",borderRadius:"999px"}}>Explore Antariksha.ai</Link>
          <Link className="hv2" href="/contact?intent=partnership" style={{border:"1px solid #E4D3C3",background:"#fff",color:"#55092B",fontFamily:"Manrope,sans-serif",fontSize:"15.5px",fontWeight:"600",textDecoration:"none",padding:"15px 32px",borderRadius:"999px"}}>Partner with us</Link>
        </div>
      </div>
      <div style={{maxWidth:"1280px",margin:"0 auto",padding:"0 32px 72px",position:"relative"}} data-wrap="">
        <div style={{textAlign:"center",fontFamily:"Manrope,sans-serif",fontSize:"11px",letterSpacing:"0.24em",color:"#86705B",marginBottom:"8px"}}>OUR SUPPORTERS</div>
        <div style={{textAlign:"center",fontFamily:"Manrope,sans-serif",fontSize:"14.5px",color:"#7A6470",marginBottom:"34px"}}>Trusted within India's AI ecosystem</div>
        <div data-marquee="" style={{overflow:"hidden",maskImage:"linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)",WebkitMaskImage:"linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)"}}>
          <div style={{display:"flex",alignItems:"center",gap:"76px",width:"max-content",animation:"ttm-marquee 34s linear infinite"}} role="list" aria-label="Our supporters">
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/indiaai.svg" alt="IndiaAI — National AI Mission" width="353" height="160" role="listitem" style={{height:"52px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/stpi.svg" alt="STPI" width="289" height="160" role="listitem" style={{height:"58px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/stpinext.svg" alt="STPINEXT Initiatives" width="177" height="160" role="listitem" style={{height:"54px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/emtek.svg" alt="EmTek CoE Emerging Technologies, Bhubaneswar" width="470" height="160" role="listitem" style={{height:"48px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/startup-odisha.svg" alt="Startup Odisha" width="573" height="160" role="listitem" style={{height:"46px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/aic.svg" alt="Atal Incubation Centre — Nalanda Institute of Technology Foundation" width="432" height="160" role="listitem" style={{height:"50px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/indiaai.svg" alt="" width="353" height="160" style={{height:"52px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/stpi.svg" alt="" width="289" height="160" style={{height:"58px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/stpinext.svg" alt="" width="177" height="160" style={{height:"54px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/emtek.svg" alt="" width="470" height="160" style={{height:"48px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/startup-odisha.svg" alt="" width="573" height="160" style={{height:"46px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
            <img className="hv3" loading="lazy" decoding="async" src="/assets/supporters/aic.svg" alt="" width="432" height="160" style={{height:"50px",width:"auto",flex:"none",objectFit:"contain",opacity:"0.78",filter:"saturate(0.9)"}} />
          </div>
        </div>
      </div>
    </div>
  );
}

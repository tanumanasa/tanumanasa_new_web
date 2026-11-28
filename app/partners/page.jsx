import Link from 'next/link';
import NetworkBackground from '@/components/NetworkBackground';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: "Partners & Ecosystem | Tanumanasa",
  description: "The institutions, programmes, and collaborators that form Tanumanasa's working ecosystem.",
  path: "/partners",
});

function PartnerMark({ src, alt, children }) {
  return (
    <div className="tm-partner-mark">
      {src ? (
        <img loading="lazy" decoding="async" src={src} alt={alt} />
      ) : (
        <div className="tm-partner-wordmark">{children}</div>
      )}
    </div>
  );
}

function PartnerNode({ position, src, alt, name, category }) {
  return (
    <div className={`tm-partner-node tm-partner-node--${position}`}>
      <PartnerMark src={src} alt={alt}>{name}</PartnerMark>
      <div className="tm-partner-category">{category}</div>
    </div>
  );
}

export default function PartnersPage() {
  return (
    <>
    <div data-stars="50" style={{background:"#FFFDFB",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:"-260px",top:"-260px",width:"760px",height:"560px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(243,226,234,0.85), rgba(245,236,226,0.4) 55%, rgba(255,253,251,0) 75%)"}}></div>
      <div data-drift="" style={{position:"absolute",left:"4%",bottom:"-80px",width:"300px",height:"300px",borderRadius:"50%",background:"radial-gradient(closest-side, rgba(206,169,97,0.18), rgba(206,169,97,0) 70%)"}}></div>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px 90px",position:"relative"}} data-wrap="" data-sec="">
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.26em",color:"#97713E",marginBottom:"20px"}}>{"PARTNERS & ECOSYSTEM"}</div>
        <h1 data-shimmer="" style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"58px",lineHeight:"1.08",color:"#2A1620",margin:"0 0 24px",maxWidth:"720px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Collaboration  at the Core.</h1>
        <p style={{fontFamily:"Manrope,sans-serif",fontSize:"18px",lineHeight:"1.65",color:"#6B4E5E",margin:"0",maxWidth:"640px",textWrap:"pretty"}}>Our work sits within an ecosystem of public programmes, incubation, cloud infrastructure, and academic and industry collaboration.</p>
      </div>
    </div>

    <div className="tm-partner-network-section">
      <div data-reveal="" className="tm-partner-network-wrap" data-wrap="" data-sec="">
        <div className="tm-partner-network" aria-label="Tanumanasa partner ecosystem">
          <div className="tm-partner-network-blob" aria-hidden="true"></div>
          <svg className="tm-partner-network-lines" viewBox="0 0 920 640" aria-hidden="true">
            <path d="M210 184 V220 C210 264 238 280 276 280"></path>
            <path d="M710 184 V220 C710 264 682 280 644 280"></path>
            <path d="M163 320 H276"></path>
            <path d="M757 320 H644"></path>
            <path d="M210 456 V420 C210 376 238 360 276 360"></path>
            <path d="M710 456 V420 C710 376 682 360 644 360"></path>
            <circle className="tm-partner-network-dot" cx="210" cy="184" r="4"></circle>
            <circle className="tm-partner-network-dot" cx="710" cy="184" r="4"></circle>
            <circle className="tm-partner-network-dot" cx="163" cy="320" r="4"></circle>
            <circle className="tm-partner-network-dot" cx="757" cy="320" r="4"></circle>
            <circle className="tm-partner-network-dot" cx="210" cy="456" r="4"></circle>
            <circle className="tm-partner-network-dot" cx="710" cy="456" r="4"></circle>
            <circle cx="460" cy="320" r="145"></circle>
            <circle cx="460" cy="320" r="184"></circle>
            <circle className="tm-partner-network-orbit tm-partner-network-orbit--inner" cx="460" cy="320" r="145"></circle>
            <circle className="tm-partner-network-orbit tm-partner-network-orbit--outer" cx="460" cy="320" r="184"></circle>
          </svg>
          <div className="tm-partner-core">
            <img loading="lazy" decoding="async" src="/assets/tanumanasa-mark.svg" alt="" width="56" height="56" />
            <div>TANUMANASA</div>
          </div>
          <PartnerNode position="top-left" src="/assets/supporters/indiaai.svg" alt="IndiaAI" name="IndiaAI" category="NATIONAL MISSION" />
          <PartnerNode position="top-right" src="/assets/supporters/stpi.svg" alt="STPI" name="STPI" category="INCUBATION" />
          <PartnerNode position="middle-left" src="/assets/supporters/startup-odisha.svg" alt="Startup Odisha" name="Startup Odisha" category="INSTITUTIONAL" />
          <PartnerNode position="middle-right" name="AWS" category="CLOUD PLATFORM" />
          <PartnerNode position="bottom-left" src="/assets/supporters/aic.svg" alt="AIC Nalanda" name="AIC Nalanda" category="INCUBATION" />
          <PartnerNode position="bottom-right" name="Universities" category="ACADEMIC" />
        </div>
      </div>
    </div>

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

    <div className="tm-network-cta" style={{background:"#F5ECE2"}}>
      <NetworkBackground />
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"96px 32px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"32px",flexWrap:"wrap"}} data-wrap="" data-sec="">
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"36px",color:"#2A1620",margin:"0",fontWeight:"600",letterSpacing:"-0.015em"}}>Join the ecosystem.</h2>
        <Link className="hv1" href="/contact?intent=partnership" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"600",textDecoration:"none",padding:"14px 28px",borderRadius:"999px",flex:"none"}}>Become a partner →</Link>
      </div>
    </div>
    </>
  );
}

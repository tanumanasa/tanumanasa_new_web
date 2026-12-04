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

export default function NetworkSection() {
  return (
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
  );
}

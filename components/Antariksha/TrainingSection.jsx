export default function AntarikshaTrainingSection() {
  return (
    <div id="training" style={{background:"#FFFDFB"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"80px",alignItems:"start"}} data-cols="2" data-wrap="" data-sec="">
        <div>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>TRAINING VISION</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"38px",lineHeight:"1.18",color:"#2A1620",margin:"0 0 20px",fontWeight:"600",letterSpacing:"-0.015em"}}> Data India can trust.</h2>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.75",color:"#6B4E5E",margin:"0",textWrap:"pretty"}}>Our dataset initiative catalogues existing corpora and creates new, high-quality data across India's 22 scheduled languages plus tribal and low-resource languages, in partnership with universities. The goal is not just more data, but representative, ethically-sourced, well-documented data — the foundation of a model India can trust.</p>
        </div>
        <div>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>EVALUATION</div>
          <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"32px 30px"}}>
            <h3 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:"600",fontSize:"21px",color:"#2A1620",margin:"0 0 14px"}}>How we will report results</h3>
            <ul style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",lineHeight:"1.8",color:"#6B4E5E",margin:"0 0 16px",paddingLeft:"20px"}}>
              <li>Indian-language understanding</li>
              <li>Reasoning in Indian contexts</li>
              <li>Translation quality</li>
              <li>Safety and bias evaluations</li>
            </ul>
            <p style={{fontFamily:"Manrope,sans-serif",fontSize:"14.5px",lineHeight:"1.7",color:"#6B4E5E",margin:"0 0 18px"}}>Evaluation results are published with the methodology, baselines and reproducible settings for the relevant model release.</p>
            <a href="/resources#product-briefs" className="tm-link">Read the technical brief →</a>
          </div>
        </div>
      </div>
    </div>
  );
}

import SubscribeForm from '@/components/SubscribeForm';

export default function SubscribeSection() {
  return (
    <div style={{background:"#F5ECE2"}}>
      <div data-reveal="" style={{maxWidth:"640px",margin:"0 auto",padding:"96px 32px",textAlign:"center"}} data-wrap="" data-sec="">
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",lineHeight:"1.16",color:"#2A1620",margin:"0 0 14px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>One email a month. Only when we have something to say.</h2>
        <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15.5px",color:"#6B4E5E",margin:"0 0 28px"}}>New essays, product updates and practical guides when we have something useful to share.</p>
        <div style={{maxWidth:"420px",margin:"0 auto",textAlign:"left"}}>
          <SubscribeForm id="res" source="resources" hideLabel />
        </div>
      </div>
    </div>
  );
}

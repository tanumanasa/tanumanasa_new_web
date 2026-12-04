import ContactForm from '@/components/ContactForm';

export default function DemoSection() {
  return (
    <div id="demo" style={{background:"#F5ECE2"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"72px",alignItems:"start"}} data-cols="2" data-wrap="" data-sec="">
        <div>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>REQUEST A DEMO</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",lineHeight:"1.16",color:"#2A1620",margin:"0 0 18px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>See Vichayan on your own documents.</h2>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.75",color:"#6B4E5E",margin:"0",maxWidth:"520px",textWrap:"pretty"}}>Tell us about your content and languages. We will set up a short demo on a representative sample.</p>
        </div>
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"40px 36px"}} data-formcard="">
          <ContactForm id="vd" intent="demo" detailLabel="Product of interest" detailValue="Vichayan AI" messageLabel="Tell us a little more" buttonLabel="Request a demo" />
        </div>
      </div>
    </div>
  );
}

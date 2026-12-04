import ContactForm from '@/components/ContactForm';

export default function EnterpriseConsultationSection() {
  return (
    <div id="consult" style={{background:"#F5ECE2",position:"relative"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"80px",alignItems:"start",position:"relative"}} data-cols="2" data-wrap="" data-sec="">
        <div className="tm-early-access-copy">
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>BOOK A CONSULTATION</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"44px",lineHeight:"1.14",color:"#2A1620",margin:"0 0 18px",fontWeight:"600",letterSpacing:"-0.015em"}}>Tell us what you want to solve.</h2>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.7",color:"#6B4E5E",margin:"0",textWrap:"pretty"}}>A short call with our team — no decks, no pressure. We'll tell you honestly whether AI is the right tool for your problem, and what it would take.</p>
        </div>
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"40px 36px"}} data-formcard="">
          <ContactForm id="ent" intent="enterprise" detailLabel="Use case you want to solve" detailPlaceholder="e.g. Automate invoice processing" messageLabel="Tell us a little more" buttonLabel="Book a consultation" />
        </div>
      </div>
    </div>
  );
}

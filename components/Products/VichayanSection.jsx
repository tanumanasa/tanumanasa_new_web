import Link from 'next/link';

export default function VichayanSection() {
  return (
    <div id="vichayan" style={{background:"#F5ECE2"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"110px 32px",display:"grid",gridTemplateColumns:"1.1fr 1fr",gap:"80px",alignItems:"center"}} data-cols="2" data-wrap="" data-sec="">
        <div>
          <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>VICHAYAN AI · "INQUIRY / DISCERNMENT"</div>
          <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"42px",lineHeight:"1.14",color:"#2A1620",margin:"0 0 20px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Ask your documents anything. In any Indian language.</h2>
          <p style={{fontFamily:"Manrope,sans-serif",fontSize:"16.5px",lineHeight:"1.75",color:"#6B4E5E",margin:"0 0 28px",textWrap:"pretty"}}>Vichayan AI lets organisations question their own documents and data in natural language, across Indian languages, with sourced answers — not guesses.</p>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"32px"}} data-cols="2">
            <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"10px",padding:"14px 18px",fontFamily:"Manrope,sans-serif",fontSize:"14px",color:"#2A1620"}}>Multilingual semantic search</div>
            <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"10px",padding:"14px 18px",fontFamily:"Manrope,sans-serif",fontSize:"14px",color:"#2A1620"}}>Answers with citations</div>
            <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"10px",padding:"14px 18px",fontFamily:"Manrope,sans-serif",fontSize:"14px",color:"#2A1620"}}>Secure deployment on your data</div>
            <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"10px",padding:"14px 18px",fontFamily:"Manrope,sans-serif",fontSize:"14px",color:"#2A1620"}}>Role-based access</div>
          </div>
          <Link className="hv1" href="/contact?intent=demo" style={{background:"#920D54",color:"#fff",fontFamily:"Manrope,sans-serif",fontSize:"15px",fontWeight:"600",textDecoration:"none",padding:"14px 28px",borderRadius:"999px",display:"inline-block"}}>Request a demo →</Link>
        </div>
        <div style={{background:"#fff",border:"1px solid #EFE6DB",borderRadius:"16px",padding:"34px",fontFamily:"Manrope,sans-serif",boxShadow:"0 20px 50px rgba(151,113,62,0.12)"}}>
          <div style={{fontSize:"11px",letterSpacing:"0.18em",color:"#97713E",marginBottom:"20px"}}>VICHAYAN · QUERY</div>
          <div style={{background:"#F5ECE2",border:"1px solid #E4D3C3",borderRadius:"10px",padding:"14px 16px",fontSize:"13px",color:"#2A1620",marginBottom:"18px"}}>ଖଣି ସୁରକ୍ଷା ନିୟମାବଳୀ ୨୦୨୫ ର ମୁଖ୍ୟ ପରିବର୍ତ୍ତନ କ'ଣ?</div>
          <div style={{fontSize:"12px",lineHeight:"1.7",color:"#6B4E5E",marginBottom:"14px"}}>Answering from 3 sourced documents — mine safety circular (2025), DGMS amendment note, internal compliance register…</div>
          <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
            <span style={{fontSize:"10.5px",color:"#97713E",border:"1px solid #E4D3C3",padding:"4px 10px",borderRadius:"999px"}}>[1] circular_2025.pdf</span>
            <span style={{fontSize:"10.5px",color:"#97713E",border:"1px solid #E4D3C3",padding:"4px 10px",borderRadius:"999px"}}>[2] dgms_note.docx</span>
            <span style={{fontSize:"10.5px",color:"#97713E",border:"1px solid #E4D3C3",padding:"4px 10px",borderRadius:"999px"}}>[3] register.xlsx</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';

export default function OpenRolesSection() {
  return (
    <div id="roles" style={{background:"#F5ECE2"}}>
      <div data-reveal="" style={{maxWidth:"1280px",margin:"0 auto",padding:"100px 32px"}} data-wrap="" data-sec="">
        <div style={{fontFamily:"Manrope,sans-serif",fontSize:"11.5px",letterSpacing:"0.24em",color:"#97713E",marginBottom:"16px"}}>OPEN POSITIONS</div>
        <h2 style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:"40px",lineHeight:"1.16",color:"#2A1620",margin:"0 0 14px",fontWeight:"600",letterSpacing:"-0.015em",textWrap:"pretty"}}>Current Openings</h2>
         <div style={{marginTop:"40px"}}>
          <details className="tm-job">
            <summary>
              <span className="ti">
                <b>Indigenous Language &amp; AI Data Contributor</b>
                <span>Native-language contribution to AI and language technology datasets</span>
              </span>
              <span className="tag">Data · On-site / Hybrid · Internship / Contributor</span>
              <span className="details-label">View Details</span>
            </summary>
            <div className="body">
              <div style={{gridColumn:"1/-1"}}>
                <p>Tanumanasa Research Pvt. Ltd. is looking for passionate <b>native speakers of indigenous and tribal languages</b> from Assam, Arunachal Pradesh, Manipur, and Sikkim to contribute to an exciting <b>AI and Language Technology project.</b></p>
                <p>The role is ideal for individuals who have strong command of their native language and a good understanding of its vocabulary, cultural context, and everyday usage. You will contribute to the development of language datasets that help improve <b>AI/LLM systems' ability to understand and process India's diverse and underrepresented languages.</b></p>
                <p>We welcome <b>students, freshers, language enthusiasts, and working professionals</b> with 0–2 years of relevant experience.</p>
                <h4>Languages of interest</h4>
                <p>We are particularly looking for native speakers of languages such as:</p>
                <ul>
                  <li><b>Mising</b> — Assam</li>
                  <li><b>Wancho</b> — Arunachal Pradesh</li>
                  <li><b>Tangkhul</b> — Manipur</li>
                  <li><b>Lepcha</b> — Sikkim</li>
                </ul>
                <p>Candidates proficient in other indigenous or tribal languages from these regions are also encouraged to apply.</p>
                <p><b>Location:</b> On-site / Hybrid<br /><b>Experience:</b> 0–2 Years<br /><b>Engagement Type:</b> Internship / Contributor Opportunity</p>
              </div>
              <div>
                <h4>What you'll do</h4>
                <ul>
                  <li>Contribute language data and linguistic knowledge for AI and language technology projects</li>
                  <li>Document vocabulary, cultural context and everyday usage in your native language</li>
                  <li>Support datasets for indigenous and tribal languages</li>
                  <li>Help improve AI and LLM systems' understanding of diverse Indian languages</li>
                </ul>
              </div>
              <div>
                <h4>What you'll bring</h4>
                <ul>
                  <li>Native-speaker proficiency in an indigenous or tribal language</li>
                  <li>Strong command of vocabulary, cultural context and everyday usage</li>
                  <li>Students, freshers, language enthusiasts and working professionals are welcome</li>
                  <li>0–2 years of relevant experience</li>
                </ul>
              </div>
              <div className="apply">
                <Link className="tm-btn" href={`https://docs.google.com/forms/d/1sfu4i5yhuDAtO_hrnw-JYcaobku84Dq6Afft4EGW_FQ/viewform?ts=6ac78d30&edit_requested=true`}>Apply</Link>
                <span style={{fontSize:"13px",color:"#75606C"}}>Include a link to your CV, LinkedIn or portfolio.</span>
              </div>
            </div>
          </details>
          <details className="tm-job">
            <summary>
              <span className="ti">
                <b>AI/LLM Data Curation Intern</b>
                <span>Multilingual dataset curation for foundation models</span>
              </span>
              <span className="tag">Data · On-site / Hybrid · Internship / Contributor</span>
              <span className="details-label">View Details</span>
            </summary>
            <div className="body">
              <div style={{gridColumn:"1/-1"}}>
                <p><b>Tanumanasa Research Pvt. Ltd.</b> is building a multilingual, multimodal Large Language Model (LLM) designed to support all 22 scheduled Indian languages.</p>
                <p>We are looking for detail-oriented and technically curious individuals to join our team as AI/LLM Data Curation Interns. In this role, you will work with large-scale multilingual datasets that directly contribute to the training and improvement of our flagship AI models.</p>
                <p>You will gain hands-on experience in data cleaning, preprocessing, deduplication, language and script validation, PII removal, quality control, and data pipeline development across multiple Indian languages and scripts.</p>
                <p>We are looking for someone who is <b>curious, detail-oriented, technically inclined, and passionate about AI and language technology.</b> You should be comfortable working with large datasets, willing to learn new tools, and capable of maintaining a high level of accuracy while handling repetitive data-quality tasks.</p>
                <p><b>Location:</b> On-site / Hybrid<br /><b>Experience:</b> 0–2 Years<br /><b>Engagement Type:</b> Internship / Contributor Opportunity</p>
              </div>
              <div>
                <h4>What you'll do</h4>
                <ul>
                  <li>Work with large-scale multilingual datasets supporting foundation model training</li>
                  <li>Clean, preprocess and deduplicate data across Indian languages and scripts</li>
                  <li>Perform language and script validation, PII removal and quality control</li>
                  <li>Support data pipeline development and maintain high-quality dataset records</li>
                </ul>
              </div>
              <div>
                <h4>What you'll bring</h4>
                <ul>
                  <li>Curiosity, attention to detail and a passion for AI and language technology</li>
                  <li>Comfort working with large datasets and repetitive data-quality tasks</li>
                  <li>Willingness to learn new tools while maintaining high accuracy</li>
                  <li>0–2 years of relevant experience</li>
                </ul>
              </div>
              <div className="apply">
                <Link className="tm-btn" href="https://docs.google.com/forms/d/1sfu4i5yhuDAtO_hrnw-JYcaobku84Dq6Afft4EGW_FQ/viewform?ts=6ac78d30&edit_requested=true">Apply</Link>
                <span style={{fontSize:"13px",color:"#75606C"}}>Include a link to your CV, LinkedIn or portfolio.</span>
              </div>
            </div>
          </details>
        </div>
        <p style={{fontFamily:"Manrope,sans-serif",fontSize:"15px",color:"#6B4E5E",margin:"28px 0 0"}}>{"Don't see your role? "}<Link href="https://docs.google.com/forms/d/e/1FAIpQLSdbbYTDix_XnE8oW8HjrhTYGHeF75jEO4uCm0JCyB6-RAX6MA/viewform" className="tm-link">Send us your profile →</Link></p>
      </div>
    </div>
  );
}

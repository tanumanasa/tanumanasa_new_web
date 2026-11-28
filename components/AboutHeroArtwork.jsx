export default function AboutHeroArtwork() {
  return (
    <svg className="tm-about-hero-art" viewBox="0 0 680 500" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="about-art-glow">
          <stop offset="0" stopColor="#D3A85F" stopOpacity=".3" />
          <stop offset="1" stopColor="#D3A85F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="about-art-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#88546A" />
          <stop offset="1" stopColor="#3B1A32" />
        </linearGradient>
        <linearGradient id="about-art-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0D396" />
          <stop offset="1" stopColor="#A97A3E" />
        </linearGradient>
      </defs>

      <ellipse cx="350" cy="418" rx="286" ry="48" fill="#6F3C54" opacity=".08" />
      <ellipse cx="432" cy="278" rx="180" ry="162" fill="url(#about-art-glow)" opacity=".55" />

      <g className="tm-about-art-panels" fill="#E9D7C8" fillOpacity=".5">
        <path d="m330 106 50-25v196l-50 24z" />
        <path d="m487 91 42-20v189l-42 21z" />
      </g>

      <g transform="translate(155 253)">
        <g className="tm-about-art-wheel">
        <circle r="94" fill="url(#about-art-stone)" stroke="url(#about-art-gold)" strokeWidth="8" />
        <circle r="81" fill="none" stroke="#D6B77D" strokeWidth="2" />
        <circle r="68" fill="none" stroke="#C49A65" strokeWidth="3" />
        <g fill="none" stroke="#D6B77D" strokeWidth="5" strokeLinecap="round">
          <path d="M0-15v-49M0 15v49M-15 0h-49M15 0h49" />
          <path d="m-11-11-35-35m57 57 35 35m0-57L11-11m-57 57 35-35" />
          <path d="M0-15v-49M0 15v49M-15 0h-49M15 0h49" transform="rotate(22.5)" />
          <path d="M0-15v-49M0 15v49M-15 0h-49M15 0h49" transform="rotate(45)" />
          <path d="M0-15v-49M0 15v49M-15 0h-49M15 0h49" transform="rotate(67.5)" />
          </g>
        </g>
        <circle r="22" fill="#6D354D" stroke="url(#about-art-gold)" strokeWidth="5" />
        <circle r="7" fill="#E8CD91" />
        <circle r="101" fill="none" stroke="#B38859" strokeWidth="2" strokeDasharray="2 9" />
      </g>

      <g className="tm-about-art-temple">
        <path d="m324 343 113-44 133 51-116 49z" fill="#482039" stroke="#CEA961" strokeWidth="2" />
        <path d="m324 343 1 24 129 51v-19z" fill="#4A203A" stroke="#9D6B58" />
        <path d="m454 399 116-49v23l-116 45z" fill="#35172F" stroke="#9D6B58" />
        <path d="m356 329 15-21v-36l14-17v-34l15-18v-37l17-19V111l18-30 18 30v36l17 18v37l15 18v34l14 17v36l15 22-81 32z" fill="url(#about-art-stone)" stroke="url(#about-art-gold)" strokeWidth="2.5" />
        <path d="m435 81 4-24 4 24m-12 30h25m-35 36h45m-59 37h73m-89 38h105m-118 35h130m-140 34h151m-145 31h142" fill="none" stroke="#D1AD72" strokeOpacity=".8" strokeWidth="2" />
        <path d="M401 329v-66q0-34 34-42 34 8 34 42v66" fill="#2E1730" stroke="#D0AA70" strokeWidth="3" />
        <path d="M421 329v-65q0-14 14-20 14 6 14 20v65" fill="none" stroke="#A87751" strokeWidth="2" />
        <path d="m389 252 46-18 46 18-46 18z" fill="#9A6A55" stroke="#D6B77D" strokeWidth="2" />
        <path d="M425 252h21v77h-21z" fill="#6A344A" stroke="#CFA96D" strokeWidth="2" />
      </g>

      <g className="tm-about-art-cubes" stroke="#D4B77D" strokeWidth="1.5">
        <path d="m70 354 38-20 39 19-38 21z" fill="#71445A" />
        <path d="m70 354 1 44 38 20v-44z" fill="#45233D" />
        <path d="m109 374 38-21v43l-38 22z" fill="#35182F" />
        <path d="m539 300 31-16 31 16-31 18z" fill="#864858" />
        <path d="m539 300 1 40 30 17v-39z" fill="#482039" />
        <path d="m570 318 31-18v40l-31 17z" fill="#34172E" />
        <path d="m222 380 24-13 25 13-25 14z" fill="#8A5E4F" />
        <path d="m222 380 1 27 24 13v-26z" fill="#4C243B" />
        <path d="m247 394 24-14v27l-24 13z" fill="#37192F" />
      </g>

      <g className="tm-about-art-nodes">
        <circle cx="276" cy="350" r="5" /><circle cx="335" cy="316" r="6" />
        <circle cx="390" cy="347" r="5" /><circle cx="440" cy="318" r="7" />
        <circle cx="503" cy="351" r="5" /><circle cx="556" cy="321" r="6" />
        <circle cx="336" cy="402" r="4" /><circle cx="444" cy="378" r="5" />
        <circle cx="500" cy="351" r="4" /><circle cx="556" cy="382" r="5" />
      </g>

      <g className="tm-about-art-cube-glow">
        <path d="m282 322 41-21 42 21-42 24z" fill="#E6C16F" fillOpacity=".62" stroke="#F0D396" strokeWidth="2" />
        <path d="m282 322 1 39 42 23v-38z" fill="#7B3D50" fillOpacity=".84" stroke="#D8B875" />
        <path d="m325 345 40-23v39l-40 23z" fill="#4B2039" fillOpacity=".9" stroke="#D8B875" />
      </g>

      <g className="tm-about-art-label" fontFamily="Manrope,sans-serif" textAnchor="middle">
        <text x="570" y="350" fill="#FFFDFB" fontSize="18" fontWeight="700">AI</text>
        <text x="570" y="365" fill="#EAD7B8" fontSize="7" letterSpacing="1.2">FOUNDATION MODELS</text>
      </g>

      <g className="tm-about-art-sparks">
        <circle cx="90" cy="180" r="3" /><circle cx="294" cy="105" r="4" />
        <circle cx="555" cy="111" r="3" /><circle cx="620" cy="240" r="3" />
        <circle cx="216" cy="318" r="2.5" /><circle cx="485" cy="222" r="2.5" />
      </g>
    </svg>
  );
}
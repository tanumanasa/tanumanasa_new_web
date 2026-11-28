export default function NetworkBackground() {
  return (
    <svg className="tm-vision-network" viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g className="tm-vision-network-lines">
        <path d="M0 70 180 150 340 66 500 190 700 88 875 220 1070 100 1255 195 1440 75" />
        <path d="M0 285 180 150 320 300 500 190 650 320 700 88 875 220 1025 320 1070 100 1255 195 1440 295" />
        <path d="M180 150 320 300 340 66 500 190 650 320 875 220 1025 320 1255 195" />
        <path d="M340 66 700 88 1070 100 1255 195" />
        <path d="M0 285 320 300 650 320 1025 320 1440 295" />
      </g>
      <g className="tm-vision-network-nodes">
        <circle cx="180" cy="150" r="4" /><circle cx="320" cy="300" r="3" />
        <circle cx="340" cy="66" r="4" /><circle cx="500" cy="190" r="5" />
        <circle cx="650" cy="320" r="3" /><circle cx="700" cy="88" r="5" />
        <circle cx="875" cy="220" r="4" /><circle cx="1025" cy="320" r="3" />
        <circle cx="1070" cy="100" r="5" /><circle cx="1255" cy="195" r="4" />
      </g>
    </svg>
  );
}

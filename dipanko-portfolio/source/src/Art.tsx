export function Monogram() {
  return <svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="42" height="42" rx="12" stroke="currentColor" strokeOpacity=".55"/>
    <path d="M9 13h7c6 0 9 4 9 9s-3 9-9 9H9V13Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round"/>
    <path d="m21 31 6-18 7 13 4-13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d={diagonal ? 'M6 18 18 6M7 6h11v11' : 'M4 12h15m-6-6 6 6-6 6'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}

export function ScrollIcon() {
  return <svg viewBox="0 0 24 32" fill="none" aria-hidden="true">
    <rect x="4" y="2" width="16" height="27" rx="8" stroke="currentColor" strokeWidth="1.5"/>
    <path className="scroll-wheel" d="M12 8v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
}

export function SculptureFallback() {
  return <svg viewBox="0 0 500 440" className="sculpture-fallback" aria-hidden="true">
    <defs>
      <linearGradient id="fallback-ribbon" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#79e1ef"/><stop offset=".5" stopColor="#8c8cff"/><stop offset="1" stopColor="#4e5bb7"/>
      </linearGradient>
    </defs>
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M104 290C39 220 74 105 148 112c83 8 106 189 195 189 75 0 104-90 61-132-49-48-132 5-166 66-38 70-83 106-134 55Z" stroke="#b9c9ff" strokeWidth="34"/>
      <path d="M104 290C39 220 74 105 148 112c83 8 106 189 195 189 75 0 104-90 61-132-49-48-132 5-166 66-38 70-83 106-134 55Z" stroke="url(#fallback-ribbon)" strokeWidth="30"/>
      <path d="M78 276c55 58 119 26 172-55 51-78 100-107 145-77" stroke="#b9c9ff" strokeWidth="25"/>
      <path d="M78 276c55 58 119 26 172-55 51-78 100-107 145-77" stroke="url(#fallback-ribbon)" strokeWidth="21"/>
      <ellipse cx="250" cy="222" rx="195" ry="77" transform="rotate(-13 250 222)" stroke="#9b9cff" strokeWidth="1" opacity=".6"/>
    </g>
  </svg>
}

// Ilustrações genéricas em SVG: sem fotos de terceiros e sem imitar rótulos reais.
const shine = "rgba(255,255,255,0.28)";

const Emblem = ({ x, y, color }) => (
  <g>
    <circle cx={x} cy={y} r="8" fill={color} />
    <rect x={x - 12} y={y + 12} width="24" height="3" rx="1.5" fill={color} opacity="0.7" />
  </g>
);

const shapes = {
  longneck: (c, l) => (
    <>
      <rect x="43" y="8" width="14" height="8" rx="2" fill={l} />
      <path d="M44 16h12v28c0 8 12 14 12 28v58q0 6-6 6H38q-6 0-6-6V72c0-14 12-20 12-28z" fill={c} />
      <rect x="32" y="80" width="36" height="36" fill={l} />
      <Emblem x={50} y={93} color={c} />
      <rect x="37" y="64" width="4" height="64" rx="2" fill={shine} />
    </>
  ),
  bottle: (c, l) => (
    <>
      <rect x="42" y="12" width="16" height="9" rx="2" fill={l} />
      <path d="M43 21h14v22c0 10 17 14 17 32v55q0 6-6 6H32q-6 0-6-6V75c0-18 17-22 17-32z" fill={c} />
      <rect x="26" y="80" width="48" height="40" fill={l} />
      <Emblem x={50} y={95} color={c} />
      <rect x="31" y="68" width="5" height="62" rx="2.5" fill={shine} />
    </>
  ),
  wine: (c, l) => (
    <>
      <rect x="42" y="6" width="16" height="22" rx="2" fill="#7b1f2b" />
      <path d="M43 28h14v18c0 10 15 12 15 28v58q0 5-5 5H33q-5 0-5-5V74c0-16 15-18 15-28z" fill={c} />
      <rect x="32" y="86" width="36" height="34" rx="1" fill={l} />
      <Emblem x={50} y={99} color={c} />
      <rect x="33" y="68" width="4" height="64" rx="2" fill={shine} />
    </>
  ),
  champagne: (c, l) => (
    <>
      <path d="M41 8h18v36H41z" fill={l} />
      <path d="M42 40h16c0 14 18 20 18 40v52q0 5-5 5H29q-5 0-5-5V80c0-20 18-26 18-40z" fill={c} />
      <ellipse cx="50" cy="104" rx="18" ry="20" fill={l} />
      <Emblem x={50} y={99} color={c} />
      <rect x="29" y="78" width="5" height="54" rx="2.5" fill={shine} />
    </>
  ),
  whisky: (c, l) => (
    <>
      <rect x="40" y="14" width="20" height="16" rx="2" fill="#1c1c1c" />
      <path d="M42 30h16v12q18 4 18 16v74q0 5-5 5H29q-5 0-5-5V58q0-12 18-16z" fill={c} />
      <rect x="24" y="76" width="52" height="40" fill={l} />
      <Emblem x={50} y={91} color={c} />
      <rect x="29" y="58" width="5" height="72" rx="2.5" fill={shine} />
    </>
  ),
  spirit: (c, l) => (
    <>
      <rect x="42" y="8" width="16" height="16" rx="3" fill={l} />
      <path d="M43 24h14v18q13 5 13 20v70q0 5-5 5H35q-5 0-5-5V62q0-15 13-20z" fill={c} />
      <rect x="30" y="70" width="40" height="52" fill={l} />
      <Emblem x={50} y={90} color={c} />
      <rect x="34" y="52" width="4" height="80" rx="2" fill={shine} />
    </>
  ),
  liqueur: (c, l) => (
    <>
      <rect x="41" y="20" width="18" height="16" rx="4" fill="#c9a24b" />
      <path d="M43 36h14v20c16 6 24 20 24 40 0 26-14 41-31 41S19 122 19 96c0-20 8-34 24-40z" fill={c} />
      <ellipse cx="50" cy="100" rx="21" ry="18" fill={l} />
      <Emblem x={50} y={95} color={c} />
      <path d="M27 92q1-20 18-28" stroke={shine} strokeWidth="5" strokeLinecap="round" fill="none" />
    </>
  ),
  can: (c, l) => (
    <>
      <rect x="32" y="36" width="36" height="6" rx="3" fill="#c7ccd1" />
      <path d="M32 40h36l4 8v80l-4 9H32l-4-9V48z" fill={c} />
      <path d="M28 78q22-14 44 0v30q-22-14-44 0z" fill={l} />
      <Emblem x={50} y={86} color={c} />
      <rect x="33" y="48" width="5" height="82" rx="2.5" fill={shine} />
    </>
  ),
  pet: (c, l) => (
    <>
      <rect x="42" y="12" width="16" height="10" rx="2" fill={l} />
      <path d="M43 22h14v10q15 8 15 24v18q-5 5 0 10v48q0 6-6 6H34q-6 0-6-6V84q5-5 0-10V56q0-16 15-24z" fill={c} />
      <rect x="29" y="88" width="42" height="28" fill={l} />
      <rect x="37" y="99" width="26" height="5" rx="2.5" fill="#ffffff" opacity="0.8" />
      <rect x="33" y="50" width="4" height="80" rx="2" fill={shine} />
    </>
  ),
  chopp: (c, l) => (
    <>
      <path d="M68 70h8q10 0 10 12v22q0 12-10 12h-8" fill="none" stroke="#d6e2ea" strokeWidth="7" />
      <rect x="24" y="52" width="46" height="84" rx="7" fill={c} />
      <path d="M22 56c-4-12 8-20 16-15 4-12 22-12 26-2 10-3 15 10 7 17q-4 5-10 2-7 7-16 1-8 6-14-1-6 2-9-2z" fill={l} />
      <rect x="31" y="72" width="5" height="54" rx="2.5" fill={shine} />
      <rect x="46" y="72" width="5" height="54" rx="2.5" fill={shine} />
    </>
  ),
  keg: (c, l) => (
    <>
      <rect x="36" y="30" width="28" height="10" rx="3" fill="#6b737b" />
      <rect x="24" y="38" width="52" height="98" rx="10" fill={c} />
      <rect x="22" y="52" width="56" height="6" rx="3" fill="#6b737b" />
      <rect x="22" y="116" width="56" height="6" rx="3" fill="#6b737b" />
      <rect x="24" y="72" width="52" height="30" fill={l} />
      <Emblem x={50} y={82} color="#3b3f44" />
      <rect x="30" y="44" width="6" height="84" rx="3" fill={shine} />
    </>
  ),
  martini: (c, l) => (
    <>
      <path d="M15 48h70L50 90z" fill="rgba(210,230,240,0.25)" />
      <path d="M23 57h54L50 90z" fill={c} />
      <path d="M50 88v44M32 134h36" stroke="#d6e2ea" strokeWidth="5" strokeLinecap="round" />
      <circle cx="74" cy="48" r="13" fill={l} />
      <circle cx="74" cy="48" r="8" fill={shine} />
    </>
  ),
  highball: (c, l) => (
    <>
      <path d="M62 20l-12 60" stroke="#e5484d" strokeWidth="5" strokeLinecap="round" />
      <path d="M28 44h44l-5 92H33z" fill="rgba(210,230,240,0.22)" />
      <path d="M30 62h40l-4 71H34z" fill={c} />
      <rect x="36" y="72" width="15" height="15" rx="3" fill={shine} transform="rotate(14 43 79)" />
      <rect x="48" y="96" width="14" height="14" rx="3" fill={shine} transform="rotate(-18 55 103)" />
      <circle cx="30" cy="46" r="13" fill={l} />
      <circle cx="30" cy="46" r="8" fill={shine} />
    </>
  ),
  rocks: (c, l) => (
    <>
      <path d="M22 70h56l-5 66H27z" fill="rgba(210,230,240,0.22)" />
      <path d="M25 90h50l-4 42H29z" fill={c} />
      <rect x="34" y="82" width="26" height="26" rx="5" fill={shine} transform="rotate(12 47 95)" />
      <path d="M58 72q22-6 24-24-24 0-24 24z" fill={l} />
    </>
  ),
  bag: (c, l) => (
    <>
      <path d="M26 34l6 6 6-6 6 6 6-6 6 6 6-6 6 6 6-6v10l-4 8 9 76q0 8-8 8H30q-8 0-8-8l9-76-5-8z" fill={c} />
      <rect x="30" y="74" width="40" height="38" rx="8" fill={l} />
      <Emblem x={50} y={87} color={c} />
      <path d="M33 58l-5 66" stroke={shine} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
};

shapes.combo = (c, l) => (
  <>
    <g transform="translate(-14 14) scale(0.82)">{shapes.longneck(c, l)}</g>
    <g transform="translate(33 14) scale(0.82)">{shapes.can(c, l)}</g>
    <g transform="translate(9 34) scale(0.78)">{shapes.bag("#a8d8f0", "#12618f")}</g>
  </>
);

export default function ProductArt({ art, title, className = "" }) {
  const draw = shapes[art.shape] || shapes.bottle;
  return (
    <svg viewBox="0 0 100 150" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <ellipse cx="50" cy="140" rx="30" ry="5" fill="rgba(0,0,0,0.35)" />
      {draw(art.liquid, art.label)}
    </svg>
  );
}

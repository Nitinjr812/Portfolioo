const V = { viewBox: '0 0 640 400', className: 'w-full h-full', preserveAspectRatio: 'xMidYMid slice' }
const Chrome = ({ url, bg }) => (<><rect width="640" height="400" fill="#0b0b0a"/><rect x="24" y="18" width="592" height="364" rx="8" fill={bg} stroke="#fff" strokeOpacity=".12"/>
  <path d="M24 26a8 8 0 0 1 8-8h576a8 8 0 0 1 8 8v20H24Z" fill="#14130f"/>{[0, 1, 2].map(i => <circle key={i} cx={42 + i * 14} cy="32" r="3.5" fill="#fff" fillOpacity=".25"/>)}
  <rect x="200" y="24" width="240" height="16" rx="8" fill="#232420"/><text x="320" y="35.5" textAnchor="middle" fontSize="9" fill="#92948B" fontFamily="Inter Tight, sans-serif">{url}</text></>)
const serif = { fontFamily: 'Instrument Serif, Georgia, serif' }
const Asrani = () => (
  <svg {...V}><defs><clipPath id="ac"><rect x="330" y="66" width="270" height="222"/></clipPath>
    <linearGradient id="aw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e7c1"/><stop offset="1" stopColor="#c9a24b" stopOpacity=".3"/></linearGradient>
    <linearGradient id="ab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e7c1" stopOpacity=".5"/><stop offset="1" stopColor="#f6e7c1" stopOpacity="0"/></linearGradient></defs>
    <Chrome url="asraniinteriors.com" bg="#f3ecdd"/>
    <text x="48" y="76" fontSize="17" fill="#c9a24b" letterSpacing="3" style={serif}>ASRANI</text>
    {[0, 1, 2, 3].map(i => <rect key={i} x={380 + i * 56} y="68" width="36" height="5" rx="2.5" fill="#1d1c19" fillOpacity=".55"/>)}
    <text x="48" y="148" fontSize="46" fill="#1d1c19" style={serif}>Spaces that</text><text x="48" y="194" fontSize="46" fill="#1d1c19" style={serif}>feel like</text>
    <text x="48" y="240" fontSize="46" fill="#c9a24b" fontStyle="italic" style={serif}>home.</text>
    <rect x="48" y="258" width="190" height="5" rx="2.5" fill="#1d1c19" fillOpacity=".3"/><rect x="48" y="270" width="140" height="5" rx="2.5" fill="#1d1c19" fillOpacity=".3"/>
    <g clipPath="url(#ac)"><rect x="330" y="66" width="270" height="222" fill="#1d1c19"/>
      <g transform="translate(284 52) scale(.6)">
        {[0, 1].map(i => <rect key={i} x={30 + i * 20} y={36 + i * 10} width={580 - i * 40} height={270 - i * 14} fill="none" stroke="#c9a24b" strokeOpacity={.3 - i * .1}/>)}
        <rect y="300" width="640" height="100" fill="#13120f"/><path d="M230 300V150a90 90 0 0 1 180 0V300Z" fill="url(#aw)"/><path d="M320 60V300M230 190H410" stroke="#1d1c19" strokeWidth="4"/>
        <path className="glow" d="M230 300H410L520 400H120Z" fill="url(#ab)"/><ellipse cx="320" cy="350" rx="190" ry="26" fill="none" stroke="#c9a24b" strokeOpacity=".5"/>
        <g className="bob tb"><rect x="70" y="232" width="190" height="70" rx="16" fill="#2c2a25" stroke="#c9a24b" strokeOpacity=".6"/><rect x="62" y="262" width="206" height="38" rx="14" fill="#38352e"/></g>
        <path d="M520 316V150" stroke="#c9a24b" strokeWidth="3"/><path className="glow" d="M490 150l14-44h32l14 44Z" fill="#f6e7c1"/></g></g>
    <rect x="48" y="290" width="124" height="30" rx="15" fill="#1d1c19"/><rect x="66" y="302" width="60" height="6" rx="3" fill="#f3ecdd"/><circle cx="154" cy="305" r="5" fill="#c9a24b"/>
    {['#2c2a25', '#c9a24b', '#3a362d'].map((c, i) => <g key={i} className="bob tb" style={{ animationDelay: `${i * .6}s` }}><rect x={48 + i * 188} y="334" width="172" height="40" rx="3" fill={c} fillOpacity={i === 1 ? .6 : 1}/><circle cx={72 + i * 188} cy="354" r="9" fill="#f3ecdd" fillOpacity=".5"/><rect x={92 + i * 188} y="350" width="60" height="5" rx="2.5" fill="#f3ecdd" fillOpacity=".5"/></g>)}
  </svg>)
const Bill = () => (
  <svg {...V}><defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C7F36B" stopOpacity=".35"/><stop offset="1" stopColor="#C7F36B" stopOpacity="0"/></linearGradient></defs>
    <Chrome url="firstbilling.vercel.app" bg="#10110F"/>
    <rect x="24" y="46" width="96" height="336" fill="#181A17"/><rect x="40" y="62" width="48" height="10" rx="3" fill="#F2F0E9"/>
    {[0, 1, 2, 3, 4].map(i => <g key={i}><rect x="40" y={96 + i * 36} width="14" height="14" rx="3" fill={i === 0 ? '#C7F36B' : '#3a3d37'}/><rect x="62" y={100 + i * 36} width={i === 0 ? 44 : 36} height="6" rx="3" fill={i === 0 ? '#F2F0E9' : '#92948B'} fillOpacity={i === 0 ? 1 : .6}/></g>)}
    <rect x="140" y="62" width="150" height="12" rx="3" fill="#F2F0E9"/><rect x="480" y="58" width="112" height="22" rx="11" fill="#C7F36B"/><rect x="500" y="66" width="72" height="6" rx="3" fill="#10110F"/>
    {[0, 1, 2].map(i => <g key={i} className="bob tb" style={{ animationDelay: `${i * .5}s` }}><rect x={140 + i * 152} y="92" width="140" height="62" fill="#181A17" stroke="#fff" strokeOpacity=".12"/><rect x={154 + i * 152} y="106" width="50" height="6" rx="3" fill="#92948B"/><rect x={154 + i * 152} y="124" width="84" height="14" rx="3" fill={i === 0 ? '#C7F36B' : '#F2F0E9'}/></g>)}
    <rect x="140" y="170" width="290" height="200" fill="#181A17" stroke="#fff" strokeOpacity=".12"/>
    {[0, 1, 2, 3].map(i => <path key={i} d={`M156 ${200 + i * 36}H414`} stroke="#fff" strokeOpacity=".07"/>)}
    <path d="M156 340C190 320 210 300 240 306S290 250 320 262S370 214 414 196V352H156Z" fill="url(#bg1)"/>
    <path className="draw" pathLength="1" d="M156 340C190 320 210 300 240 306S290 250 320 262S370 214 414 196" fill="none" stroke="#C7F36B" strokeWidth="3" strokeLinecap="round"/>
    <rect x="442" y="170" width="150" height="200" fill="#181A17" stroke="#fff" strokeOpacity=".12"/><rect x="456" y="184" width="64" height="7" rx="3" fill="#F2F0E9"/>
    {[0, 1, 2, 3, 4].map(i => <g key={i}><circle cx="466" cy={218 + i * 30} r="9" fill="#2c2f2a"/><rect x="482" y={211 + i * 30} width="56" height="6" rx="3" fill="#92948B" fillOpacity=".7"/><rect x="482" y={222 + i * 30} width="34" height="5" rx="2.5" fill="#92948B" fillOpacity=".35"/><rect x="552" y={212 + i * 30} width="26" height="12" rx="6" fill={i % 2 ? '#3a3d37' : '#C7F36B'}/></g>)}
  </svg>)
const Cart = () => (
  <svg {...V}><rect width="640" height="400" fill="#101a12"/>
    {['#ff7a45', '#e63946', '#C7F36B', '#ffd166', '#8ecf5b', '#ff9f1c'].map((c, i) => (
      <g key={i} className="bob tb" style={{ animationDelay: `${i * .4}s` }}>
        <rect x={50 + (i % 3) * 190} y={60 + Math.floor(i / 3) * 170} width="170" height="150" rx="10" fill="#1a281c" stroke="#ffffff" strokeOpacity=".1"/>
        <circle cx={135 + (i % 3) * 190} cy={115 + Math.floor(i / 3) * 170} r="34" fill={c}/><circle cx={125 + (i % 3) * 190} cy={105 + Math.floor(i / 3) * 170} r="10" fill="#fff" fillOpacity=".25"/>
        <rect x={72 + (i % 3) * 190} y={168 + Math.floor(i / 3) * 170} width="80" height="8" rx="3" fill="#F2F0E9" fillOpacity=".8"/><rect x={72 + (i % 3) * 190} y={186 + Math.floor(i / 3) * 170} width="46" height="7" rx="3" fill="#92948B"/>
        <circle cx={186 + (i % 3) * 190} cy={184 + Math.floor(i / 3) * 170} r="12" fill="#C7F36B"/><path d={`M${181 + (i % 3) * 190} ${184 + Math.floor(i / 3) * 170}h10M${186 + (i % 3) * 190} ${179 + Math.floor(i / 3) * 170}v10`} stroke="#10110F" strokeWidth="2"/></g>))}
    <circle className="glow" cx="600" cy="36" r="14" fill="#C7F36B"/>
  </svg>)
const Fields = () => (
  <svg {...V}><defs><linearGradient id="fs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2b22"/><stop offset=".7" stopColor="#d9a65a"/></linearGradient></defs>
    <rect width="640" height="400" fill="url(#fs)"/>
    <g className="sun"><circle cx="430" cy="190" r="90" fill="#f6d28b" opacity=".18"/><circle cx="430" cy="190" r="52" fill="#f6d28b"/></g>
    <path d="M0 230Q160 170 320 220T640 200V400H0Z" fill="#3b5a35"/><path d="M0 280Q200 220 400 270T640 250V400H0Z" fill="#2a4429"/>
    <path d="M0 330Q220 290 640 320V400H0Z" fill="#1a2d1b"/>
    {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M${320 + (i - 5) * 14} 300L${320 + (i - 5) * 150} 400`} stroke="#C7F36B" strokeOpacity=".35"/>)}
    <g className="bob tb" fill="none" stroke="#10110F" strokeWidth="2"><path d="M120 90q10-12 20 0q10-12 20 0M190 120q8-10 16 0q8-10 16 0"/></g>
  </svg>)
const map = { '01': Asrani, '02': Bill, '03': Cart, '04': Fields }
export default function Thumb({ n }) { const T = map[n]; return <T /> }
// Illustrated stand-in avatar (not a real photo). A real /portrait.webp automatically replaces it.
export const Avatar = () => (
  <svg viewBox="0 0 400 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrated portrait">
    <rect width="400" height="500" fill="#181A17"/><circle cx="200" cy="230" r="165" fill="#C7F36B"/>
    <path d="M40 500c0-90 70-140 160-140s160 50 160 140Z" fill="#10110F"/><path d="M165 360l35 50 35-50" fill="none" stroke="#C7F36B" strokeWidth="3"/>
    <path d="M178 410v50M222 410v50" stroke="#92948B" strokeWidth="3" strokeLinecap="round"/>
    <rect x="170" y="300" width="60" height="70" rx="22" fill="#b98560"/>
    <ellipse cx="200" cy="230" rx="68" ry="82" fill="#d9a77c"/><ellipse cx="133" cy="238" rx="10" ry="18" fill="#c8946a"/><ellipse cx="267" cy="238" rx="10" ry="18" fill="#c8946a"/>
    <path d="M128 215c-8-70 40-104 80-100 52 4 76 44 66 100-10-34-34-52-70-52s-62 18-76 52Z" fill="#14130f"/>
    <g fill="none" stroke="#10110F" strokeWidth="5"><rect x="150" y="222" width="42" height="32" rx="12"/><rect x="208" y="222" width="42" height="32" rx="12"/><path d="M192 236h16"/></g>
    <circle cx="171" cy="238" r="4" fill="#10110F"/><circle cx="229" cy="238" r="4" fill="#10110F"/>
    <path d="M178 276q22 16 44 0" fill="none" stroke="#8a5a3c" strokeWidth="4" strokeLinecap="round"/>
    <text x="200" y="470" textAnchor="middle" fontSize="26" fill="#C7F36B" fontFamily="monospace">{'</>'}</text>
  </svg>)

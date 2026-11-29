const palettes = [
  ['#e9ffff','#9cecf1','#7785ff','#4032a8','#dcacff'],
  ['#fff2dc','#ffc580','#fb86a9','#942a88','#ffd5e4'],
  ['#ebffdd','#96ffce','#45cacc','#24567c','#ceff8c'],
];

export default function Crystal({ tone }) {
  const [light, aqua, mid, dark, pink] = palettes[tone];
  const faces = [
    ['176,17 236,71 198,93',light,pink],['176,17 198,93 143,127',aqua,mid],
    ['176,17 143,127 97,111',light,aqua],['97,111 143,127 138,230',aqua,dark],
    ['143,127 198,93 138,230',light,mid],['198,93 236,71 222,169',pink,mid],
    ['198,93 222,169 138,230',mid,dark],['97,111 138,230 94,187',mid,pink],
    ['69,128 93,153 93,207',light,aqua],['69,128 93,207 59,185',aqua,dark],
    ['239,165 264,131 251,192',light,pink],['239,165 251,192 222,212',mid,dark]
  ];
  return <svg aria-hidden="true" viewBox="0 0 320 250" className="crystal-art">
    <defs>{faces.map(([,a,b],i)=><linearGradient id={'facet'+i} key={i} x2="80%" y2="100%"><stop stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient>)}</defs>
    <g fill="none" stroke="#d8d0ff" opacity=".43"><ellipse cx="160" cy="148" rx="142" ry="43" transform="rotate(-18 160 148)"/><ellipse cx="160" cy="148" rx="125" ry="34" transform="rotate(16 160 148)" strokeDasharray="2 6"/></g>
    <g key={tone} className="facet-group">{faces.map(([points],i)=><polygon key={i} points={points} fill={'url(#facet'+i+')'} stroke="#f2f1ff" strokeOpacity=".58" strokeWidth=".8"/>)}</g>
    <path fill="#f2eaff" d="m64 67 2 7 7 2-7 2-2 7-2-7-7-2 7-2zm195-23 1.5 5 5 1.5-5 1.5-1.5 5-1.5-5-5-1.5 5-1.5z"/>
  </svg>;
}

// All drawings used by the app (original SVG artwork).
{
const E=(x,y,r=8,c="#2b1b2e")=>`<g class="eye"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+r*.12}" cy="${y+r*.1}" r="${r*.68}" fill="${c}"/><circle cx="${x+r*.36}" cy="${y-r*.28}" r="${r*.24}" fill="#fff"/></g>`;
const svg=(vb,inner,cls="",par="xMidYMid meet")=>`<svg class="${cls}" viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${inner}</svg>`;
const splash=c=>`<g class="splash" fill="${c}"><circle cx="40" cy="160" r="6"/><circle cx="64" cy="150" r="5"/><circle cx="160" cy="150" r="6"/><circle cx="186" cy="158" r="5"/><circle cx="112" cy="146" r="4"/></g>`;
const ripple=`<g class="rip" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M26 182q14-8 28 0t28 0 28 0 28 0 28 0 28 0"/><path d="M56 193q12-6 24 0t24 0 24 0 24 0" opacity=".6"/></g>`;

// Thailand: a Siamese cat who is not sure about boats
const cat=`<g class="bob"><path class="tail" d="M70 142C40 138 30 112 44 92c5-7 13-3 10 5-7 16 2 28 24 34z" fill="#5a382c"/>
<ellipse cx="104" cy="126" rx="34" ry="34" fill="#f6e7cb"/><path d="M84 112q20 16 40 0l-3 30q-17 8-34 0z" fill="#fff4de"/>
<g class="head"><path d="M66 60l-6-38q-1-7 6-4l28 20z" fill="#5a382c"/><path d="M142 60l6-38q1-7-6-4l-28 20z" fill="#5a382c"/><path d="M69 48l-3-20 16 13z" fill="#c98a7a"/><path d="M139 48l3-20-16 13z" fill="#c98a7a"/>
<path d="M104 32c30 0 44 18 44 38s-18 36-44 36-44-16-44-36 14-38 44-38z" fill="#f6e7cb"/>
<path d="M104 52c15 0 27 14 27 30s-12 24-27 24-27-8-27-24 12-30 27-30z" fill="#7a5040"/><path d="M104 66c9 0 17 8 17 20s-8 18-17 18-17-6-17-18 8-20 17-20z" fill="#5a382c"/>
${E(84,70,13,"#2f95e0")}${E(124,70,13,"#2f95e0")}<circle cx="85.500" cy="71.500" r="4" fill="#12233a"/><circle cx="125.500" cy="71.500" r="4" fill="#12233a"/>
<path d="M99 85h10l-5 6z" fill="#f2a5a0"/><path d="M95 98q4.500-5 9 0 4.500-5 9 0" fill="none" stroke="#f6e7cb" stroke-width="2.600" stroke-linecap="round"/>
<path d="M72 88l-20-3M72 93l-19 4M136 88l20-3M136 93l19 4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
<path d="M72 44q8-7 16-4M136 44q-8-7-16-4" stroke="#5a382c" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>
<path d="M6 128l26 20-4 8-28-18z" fill="#6b6f7a"/><rect x="24" y="128" width="26" height="20" rx="4" fill="#8f96a5"/><rect x="29" y="122" width="14" height="8" rx="2" fill="#e8433a"/>
<path d="M18 146h150q28-6 36-46l8 2q0 46-28 66-12 8-40 8H60q-30 0-42-30z" fill="#a4492a"/><path d="M20 152h152q16-4 26-20l2 5q-8 18-24 25H26z" fill="#ffc93c"/>
<g class="flag2"><path d="M200 104l-12 30 10-2 8-28z" fill="#ff5d8f"/><path d="M203 104l-4 34 9-3 2-32z" fill="#ffe14d"/><path d="M207 104l4 30 8-6-6-26z" fill="#36b37e"/><circle cx="206" cy="102" r="7" fill="#fff"/><circle cx="206" cy="102" r="3" fill="#ff9f1c"/></g>
<ellipse cx="80" cy="147" rx="12" ry="8" fill="#5a382c"/><ellipse cx="128" cy="147" rx="12" ry="8" fill="#5a382c"/></g>`;

// Laos: an elephant in a very small boat, with a sticky rice basket for a hat
const elephant=`<g class="bob"><path d="M58 150q-4-54 50-56 56 0 54 56z" fill="#8f87b8"/>
<g class="earL"><path d="M74 62C40 34 12 52 16 84s34 40 58 20z" fill="#8f87b8"/><path d="M68 68C46 50 28 62 30 82s22 26 38 14z" fill="#f0a9b8"/></g>
<g class="earR"><path d="M142 62c34-28 62-10 58 22s-34 40-58 20z" fill="#8f87b8"/><path d="M148 68c22-18 40-6 38 14s-22 26-38 14z" fill="#f0a9b8"/></g>
<path d="M108 42c28 0 42 18 42 42s-16 42-42 42-42-18-42-42 14-42 42-42z" fill="#a49ccc"/>
${E(88,82,8)}${E(128,82,8)}<path d="M79 70q8-6 16-2M121 68q8-4 16 2" stroke="#6b628f" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="78" cy="98" rx="8" ry="5" fill="#f0a9b8"/><ellipse cx="138" cy="98" rx="8" ry="5" fill="#f0a9b8"/>
<g class="trunk"><path d="M94 94c0 34 4 46 24 46 26 0 40-18 38-46-1-9-14-9-14 0 1 18-8 28-18 28-6 0-6-10-4-28z" fill="#a49ccc" stroke="#8279ad" stroke-width="2.500"/><path d="M99 112h16M103 124l14-5M126 135l-4-12" stroke="#8279ad" stroke-width="2.500" stroke-linecap="round"/>
<g class="spray" fill="#bff0ff"><circle cx="150" cy="70" r="5"/><circle cx="162" cy="58" r="4"/><circle cx="142" cy="54" r="4"/><circle cx="154" cy="42" r="5"/><circle cx="170" cy="44" r="3"/></g></g>
<path d="M88 112q-4 12 4 16l4-14zM126 112q8 6 4 14l-8-10z" fill="#fff8e6"/>
<g><path d="M82 48q-4-26 26-26t26 26q-26 10-52 0z" fill="#e0ab57"/><path d="M84 40q24 9 48 0M88 30q20 7 40 0M96 24l-4 26M108 22v31M120 24l4 26" stroke="#a87426" stroke-width="2.500" fill="none"/><ellipse cx="108" cy="21" rx="19" ry="6" fill="#c98f3a"/><path d="M80 48q28 12 56 0" stroke="#7b4f16" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<g transform="translate(66 52)"><g fill="#fff"><ellipse cx="0" cy="-8" rx="5" ry="7"/><ellipse cx="8" cy="-2" rx="7" ry="5"/><ellipse cx="5" cy="7" rx="5" ry="7"/><ellipse cx="-5" cy="7" rx="5" ry="7"/><ellipse cx="-8" cy="-2" rx="7" ry="5"/></g><circle r="5" fill="#ffc93c"/></g>
<path d="M14 142q92 20 192 0-10 34-44 36H58q-34-2-44-36z" fill="#7a4a24"/><path d="M14 142q92 20 192 0l-3 8q-92 20-186 0z" fill="#b47338"/></g>`;

// Cambodia: a Mekong river dolphin wearing a krama
const dolphin=`<defs><pattern id="krm" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><rect width="12" height="12" fill="#fff"/><rect width="6" height="12" fill="#e5383b" opacity=".75"/><rect width="12" height="6" fill="#e5383b" opacity=".75"/></pattern></defs>
<g class="leap"><path class="fluke" d="M40 168c-20-10-34-8-38-20 14-8 26-2 34 6 0-14 8-24 24-26 2 14-4 24-12 34z" fill="#5f7f9c"/>
<path d="M34 170C44 96 82 36 134 34c36-1 56 22 54 50-2 26-24 38-46 42-28 5-40 24-46 52z" fill="#7b9cba"/>
<path d="M70 178c6-34 26-52 58-60 24-6 44-4 56-20-2 20-22 30-42 34-28 5-40 24-46 46z" fill="#e6f1f8"/>
<path d="M92 50q-6-24-26-24 0 24 8 40z" fill="#5f7f9c"/>
<path class="fin" d="M116 124q-4 34-34 42 0-26 14-44z" fill="#5f7f9c"/>
<path d="M106 38q-10 46 22 88l16-5Q114 82 122 34z" fill="url(#krm)" stroke="#b3262b" stroke-width="2"/><g class="flag2"><path d="M124 116l-16 34 14 4 14-32z" fill="url(#krm)" stroke="#b3262b" stroke-width="2"/><path d="M134 118l2 36 14-3-4-34z" fill="url(#krm)" stroke="#b3262b" stroke-width="2"/></g>
${E(154,66,10)}<path d="M146 50q8-5 16 0" stroke="#4a6884" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M186 84q-14 22-42 14" stroke="#33506b" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M177 95q-8 10-20 7l2-5q10 1 18-2z" fill="#ff8fa3"/>
<ellipse cx="148" cy="84" rx="8" ry="5" fill="#ff9fb0" opacity=".8"/></g>`;

// Vietnam: a water buffalo going round and round in a basket boat
const buffalo=`<g class="spin"><path d="M60 152q-6-46 50-48 56 2 50 48z" fill="#5b5167"/>
<g class="head"><path d="M74 76C38 78 14 60 14 30c0-8 8-9 10-2 6 22 26 28 56 26zM146 76c36 2 60-16 60-46 0-8-8-9-10-2-6 22-26 28-56 26z" fill="#e9dcc3" stroke="#b7a585" stroke-width="2.500"/>
<path d="M70 82q-22-6-30 6 10 14 32 8zM150 82q22-6 30 6-10 14-32 8z" fill="#5b5167"/><path d="M66 86q-12-3-18 3 8 6 18 3zM154 86q12-3 18 3-8 6-18 3z" fill="#f0a9b8"/>
<path d="M110 48c26 0 40 14 40 38 0 32-16 52-40 52s-40-20-40-52c0-24 14-38 40-38z" fill="#6e6379"/>
<path d="M110 100c18 0 28 8 28 20s-12 22-28 22-28-10-28-22 10-20 28-20z" fill="#cbb9c4"/><ellipse cx="100" cy="116" rx="4" ry="5" fill="#5b5167"/><ellipse cx="120" cy="116" rx="4" ry="5" fill="#5b5167"/>
<path class="chew" d="M98 129q12 8 24 0" stroke="#5b5167" stroke-width="3.500" fill="none" stroke-linecap="round"/><g class="straw"><path d="M120 131q20 2 32-12" stroke="#7bbf3a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M152 119q2-10 10-12 0 10-10 12z" fill="#9bd94e"/></g>
${E(92,88,9)}${E(128,88,9)}<path d="M82 82q10-6 20 0v-6H82zM118 82q10-6 20 0v-6h-20z" fill="#6e6379"/>
<path d="M44 58Q80 16 110 4q30 12 66 54-66 20-132 0z" fill="#f4dfa4"/><path d="M44 58q66 20 132 0M66 40q44 12 88 0M88 20q22 6 44 0M110 4v66M110 4L76 65M110 4l34 61" stroke="#cda955" stroke-width="2.200" fill="none"/></g>
<path d="M30 138q80 20 160 0 4 42-80 44-84-2-80-44z" fill="#b9782f"/><path d="M40 152l24 22M62 150l28 28M90 150l26 28M118 150l22 26M146 148l16 20M180 152l-24 22M158 150l-28 28M130 150l-26 28M102 150l-22 26M74 148l-16 20" stroke="#8a5419" stroke-width="3" opacity=".75"/><path d="M30 138q80 20 160 0" stroke="#e8b05a" stroke-width="9" fill="none" stroke-linecap="round"/>
<ellipse cx="80" cy="146" rx="13" ry="9" fill="#43394e"/><ellipse cx="140" cy="146" rx="13" ry="9" fill="#43394e"/></g>`;

const CHAR={th:cat,lo:elephant,km:dolphin,vi:buffalo};
const HEAD={th:"54 10 100 100",lo:"58 12 100 118",km:"92 24 104 104",vi:"44 0 132 146"};
const char=(k,still)=>svg("0 0 220 200",CHAR[k]+(still?"":splash("#dffbff")+ripple),"char c-"+k+(still?" still":""));
const face=k=>svg(HEAD[k],CHAR[k],"char face-s still");

// ---------- Front page: the Mekong ----------
const palm=(x,y,s=1,c="var(--pine)")=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-3 0q4-30 0-56l5 0q5 28 2 56z"/><path d="M0-56q-22-14-34 6 18-8 34-6zM0-56q22-14 34 6-18-8-34-6zM0-56q-12-24-30-18 18 4 30 18zM0-56q12-24 30-18-18 4-30 18zM0-56q-2 14-14 22-2-16 14-22zM0-56q2 14 14 22 2-16-14-22z"/></g>`;
const river=svg("0 0 400 700",`
<g class="mtn"><path d="M-40 250Q0 130 36 132t34 60q18-70 46-72t40 78q20-46 44-46t40 52q22-96 54-98t44 92q18-40 40-40t62 70v80H-40z" fill="var(--m1)"/>
<path d="M-40 290q30-70 70-72t62 54q30-50 62-46t56 42q36-62 74-58t58 52q28-30 98-14v80H-40z" fill="var(--m2)"/></g>
<path d="M-60 268Q100 236 200 262T460 256V720H-60z" fill="var(--bank)"/>
<path d="M-60 300Q60 276 150 300T460 292V720H-60z" fill="var(--bank2)" opacity=".6"/>
<path d="M206 256c-40 14 6 26-40 44C96 322 18 322 8 376c-10 46 34 62 20 110-10 36-40 60-44 110v140h440V600c-8-40-40-50-36-92 4-36 34-50 28-92-8-52-94-62-140-96-34-26-24-52-54-64z" fill="var(--riv)"/>
<path d="M214 262c-20 18 34 30 0 52-46 26-140 26-150 72-8 40 40 62 26 104-14 44-56 60-56 246h320c10-110-40-120-34-186 4-44 40-56 34-96-8-48-84-56-116-92-26-30 0-80-24-100z" fill="var(--riv2)"/>
<g class="flow" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"><path d="M244 296q10-6 20 0t20 0"/><path d="M196 372q12-7 24 0t24 0"/><path d="M126 432q12-7 24 0t24 0"/><path d="M236 486q12-7 24 0t24 0"/><path d="M280 570q12-7 24 0t24 0"/><path d="M210 640q12-7 24 0t24 0"/></g>
<g transform="translate(26 306)" fill="var(--gold3)"><path d="M0 0h36l-5-14H5zM8-14h20q-2-16-8-22L18-62l-2 26q-6 6-8 22z"/></g>
<g transform="translate(330 282)"><path d="M-6 0h52v-12H-6z" fill="var(--gold3)"/><path d="M-20-10q24-6 40-34 16 28 40 34z" fill="var(--roof)"/><path d="M-6-22Q12-28 20-52q8 24 26 30z" fill="var(--roof)"/><path d="M20-52v-12" stroke="var(--gold3)" stroke-width="3"/></g>
<g transform="translate(-22 470) scale(.8)" fill="var(--stone)"><path d="M-14 0h84v-12h-84zM-4-12h64v-10H-4z"/><path d="M2-22q0-16 7-24 7 8 7 24zM40-22q0-16 7-24 7 8 7 24zM18-22q0-28 10-40 10 12 10 40z"/></g>
<g transform="translate(352 520)" stroke="var(--rice)" stroke-width="5" fill="none"><path d="M-30 20q30-20 90-8M-34 6q34-20 94-8M-30-8q30-18 90-8M-20-22q26-14 80-8"/></g>
${palm(4,420,.7)}${palm(394,470,.95)}${palm(384,356,.6)}${palm(-2,590,1)}${palm(92,302,.5)}`,"rivbg tallbg","xMidYMin slice")
+svg("0 0 1400 760",`<path d="M-20 420Q60 210 130 214t110 120q60-150 140-154t130 130q50-90 120-90t120 96q70-190 160-194t140 160q60-80 130-80t120 80q50-120 120-120t120 120v160H-20z" fill="var(--m1)"/>
<path d="M-20 440Q120 330 240 334t190 70q120-90 230-86t220 80q110-100 220-96t180 70 160-10v160H-20z" fill="var(--m2)"/>
<path d="M-20 420q200-40 420-10t460-10 560 0v400H-20z" fill="var(--bank)"/>
<path d="M-20 476q240-46 480-16t480-14 480 10v320H-20z" fill="var(--riv)"/><path d="M-20 560q260-50 520-10t460-20 460 20v230H-20z" fill="var(--riv2)"/>
<g class="flow" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"><path d="M90 540q16-9 32 0t32 0"/><path d="M430 520q16-9 32 0t32 0"/><path d="M640 640q16-9 32 0t32 0"/><path d="M780 530q16-9 32 0t32 0"/><path d="M1010 660q16-9 32 0t32 0"/><path d="M1240 540q16-9 32 0t32 0"/><path d="M340 690q16-9 32 0t32 0"/></g>
<g transform="translate(60 432) scale(1.8)" fill="var(--gold3)"><path d="M0 0h36l-5-14H5zM8-14h20q-2-16-8-22L18-62l-2 26q-6 6-8 22z"/></g>
<g transform="translate(470 424) scale(1.7)"><path d="M-6 0h52v-12H-6z" fill="var(--gold3)"/><path d="M-20-10q24-6 40-34 16 28 40 34zM-6-22Q12-28 20-52q8 24 26 30z" fill="var(--roof)"/><path d="M20-52v-12" stroke="var(--gold3)" stroke-width="3"/></g>
<g transform="translate(700 420) scale(1.7)" fill="var(--stone)"><path d="M-14 0h84v-12h-84zM-4-12h64v-10H-4zM2-22q0-16 7-24 7 8 7 24zM40-22q0-16 7-24 7 8 7 24zM18-22q0-28 10-40 10 12 10 40z"/></g>
<g transform="translate(1180 424)" stroke="var(--rice)" stroke-width="7" fill="none"><path d="M-60 10q70-36 230 0M-50-10q70-34 210 0M-34-28q60-26 170 0"/></g>
${palm(180,430,1.5)}${palm(230,434,1.1)}${palm(620,432,1.4)}${palm(900,428,1.3)}${palm(1070,436,1.6)}${palm(1360,440,1.5)}`,"rivbg widebg","xMidYMax slice");

// ---------- Full-screen country scenes ----------
const flower=(x,y,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><g fill="#fff"><ellipse cx="0" cy="-13" rx="8" ry="13"/><ellipse cx="12" cy="-4" rx="13" ry="8" transform="rotate(-18 12 -4)"/><ellipse cx="8" cy="11" rx="8" ry="13" transform="rotate(-36 8 11)"/><ellipse cx="-8" cy="11" rx="8" ry="13" transform="rotate(36 -8 11)"/><ellipse cx="-12" cy="-4" rx="13" ry="8" transform="rotate(18 -12 -4)"/></g><circle r="8" fill="#ffc93c"/></g>`;
const watLao=`<g transform="translate(196 560)"><path d="M-104 0h208v-54h-208z" fill="#f7e2b8"/><path d="M-104 0h208v10h-208z" fill="#8c3a4a"/>
<g fill="#7c1d3f"><path d="M-84-50h20V0h-20zM-44-50h20V0h-20zM24-50h20V0H24zM64-50h20V0H64z"/></g><path d="M-14 0v-40q14-18 28 0V0z" fill="#c8901f"/><path d="M-8 0v-36q8-10 16 0V0z" fill="#4c1230"/>
<g fill="#c8901f"><path d="M-104-54h10V0h-10zM-60-54h10V0h-10zM-20-54h8V0h-8zM12-54h8V0h-8zM50-54h10V0H50zM94-54h10V0H94z"/></g>
<path d="M-168-34Q-70-58-26-150h52Q70-58 168-34q-20-16-26-24L30-166h-60L-142-58q-6 8-26 24z" fill="#5c1435"/>
<path d="M-150-44Q-66-66-22-150h44q44 84 172 106Q90-70 0-70t-150 26z" fill="#a22c4e"/>
<path d="M-112-92Q-40-120-16-196h32q24 76 128 104Q60-110 0-110T-112-92z" fill="#7c1d3f"/><path d="M-78-136Q-22-160 0-226q22 66 78 90-40-16-78-16t-78 16z" fill="#a22c4e"/>
<path d="M0-226v-26M-6-232h12M-9-226H9" stroke="#ffd35c" stroke-width="4"/><path d="M-168-34q-10-4-14-16M168-34q10-4 14-16M-112-92q-8-3-12-13M112-92q8-3 12-13M-78-136q-8-3-10-12M78-136q8-3 10-12" stroke="#ffd35c" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M-150-44Q0-96 150-44M-112-92Q0-134 112-92" stroke="#ffd35c" stroke-width="3" fill="none"/></g>`;
const laos=svg("0 0 390 780",`<defs><linearGradient id="ls" x2="0" y2="1"><stop offset="0" stop-color="#4a1c64"/><stop offset=".3" stop-color="#b43a73"/><stop offset=".52" stop-color="#ff9a5a"/><stop offset=".66" stop-color="#ffd98a"/></linearGradient><linearGradient id="lw" x2="0" y2="1"><stop offset="0" stop-color="#f7a868"/><stop offset="1" stop-color="#5a1c56"/></linearGradient></defs>
<rect width="390" height="780" fill="url(#ls)"/><g transform="translate(0 -118)"><circle class="glow" cx="286" cy="360" r="74" fill="#fff0b8" opacity=".35"/><circle cx="286" cy="360" r="42" fill="#fff3c9"/>
<path d="M0 470V390q26-70 50-66t34 54q22-104 56-104t46 100q18-50 42-46t38 60q26-84 56-80t68 92v80z" fill="#a24a7c" opacity=".75"/><path d="M0 520v-84q40-46 74-40t52 44q40-52 80-44t54 48q36-44 72-38t58 40v80z" fill="#6e2a63"/>
<path d="M0 508q100-22 200-8t190-6v80H0z" fill="#3f6b4a"/>
<path d="M0 566h390v334H0z" fill="url(#lw)"/><g stroke="#ffe3ad" stroke-width="3" stroke-linecap="round" opacity=".6" class="flow"><path d="M250 600h70M270 616h40M40 604h50M120 640h70M290 660h60M30 680h60"/></g>
<g class="boat"><path d="M40 640q50 14 116-2-10 20-34 20H70q-20 0-30-18z" fill="#3a1230"/><path d="M96 636q-2-24 8-24t8 24z" fill="#3a1230"/><circle cx="104" cy="606" r="7" fill="#3a1230"/><path d="M90 604q14-14 28 0z" fill="#f4dfa4"/><path d="M118 602l26 52" stroke="#3a1230" stroke-width="3"/></g>
${watLao}<path d="M0 566q190-14 390 0v10H0z" fill="#2f5238"/></g>
<path d="M390 0v210q-30-10-40-50-40-10-50-50-46-8-60-50 40-30 60-60z" fill="#2c4a33"/><g fill="#3f6b4a"><path d="M250 40q40-20 80 20-50 16-80-20zM300 110q40-10 70 30-46 10-70-30zM340 170q30 0 50 36v-40z"/></g>
${flower(286,58,1.1,10)}${flower(338,96,1.3,40)}${flower(364,158,1,0)}${flower(330,30,.9,70)}`,"scene","xMidYMid slice");
const tower=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0V-24q-2-10 4-16-1-12 5-18 0-12 5-16 0-10 3-14l3-14 3 14q3 4 3 14 5 4 5 16 6 6 5 18 6 6 4 16V0z"/></g>`;
const angkorShape=`<path d="M20 0h350v-26H20zM60-26h270v-22H60zM100-48h190v-16H100z"/><path d="M30-26v-12h30v12zM330-26v-12h30v12zM165-60h60v-14h-60z"/>${tower(195,-64,1.25)}${tower(140,-56,.95)}${tower(250,-56,.95)}${tower(84,-40,.8)}${tower(306,-40,.8)}`;
const angkor=svg("0 0 390 780",`<defs><linearGradient id="as" x2="0" y2="1"><stop offset="0" stop-color="#0c2f55"/><stop offset=".28" stop-color="#5a4a8a"/><stop offset=".48" stop-color="#f0697a"/><stop offset=".64" stop-color="#ffc46b"/></linearGradient><linearGradient id="aw" x2="0" y2="1"><stop offset="0" stop-color="#ffb067"/><stop offset=".45" stop-color="#b8527a"/><stop offset="1" stop-color="#0c2f55"/></linearGradient></defs>
<rect width="390" height="780" fill="url(#as)"/><g transform="translate(0 -118)"><circle class="glow" cx="195" cy="408" r="110" fill="#ffe9a8" opacity=".35"/><circle cx="195" cy="408" r="58" fill="#fff0b8"/>
<g fill="#ffd9c0" opacity=".5"><path d="M230 300q60-14 160 0-90 14-160 0z"/></g>
<g fill="#2a1840" transform="translate(0 540)">${angkorShape}</g><path d="M0 540h390v8H0z" fill="#1c1030"/>
<g fill="#1c1030"><path d="M34 544q-6-90 2-150h6q-4 70 4 150z"/><circle cx="38" cy="386" r="28"/><path d="M38 386l-44-16 14 26-18 14 30 2 6 22 14-20 24 14-4-24 28-4-24-14 8-26-24 14z"/><path d="M354 544q-6-70 2-116h5q-4 60 4 116z"/><circle cx="358" cy="420" r="22"/><path d="M358 420l-34-12 11 20-14 11 23 2 5 17 11-16 19 11-3-19 22-3-19-11 6-20-19 11z"/></g>
<rect y="548" width="390" height="352" fill="url(#aw)"/><g fill="#2a1840" opacity=".5" transform="translate(0 552) scale(1 -.75)">${angkorShape}</g>
<g stroke="#ffe3ad" stroke-width="3" stroke-linecap="round" opacity=".6" class="flow"><path d="M150 580h90M170 598h50M130 622h60M210 640h60"/></g>
<g><g fill="#1f6b52"><ellipse cx="70" cy="700" rx="60" ry="14"/><ellipse cx="320" cy="680" rx="54" ry="12"/><ellipse cx="200" cy="742" rx="70" ry="15"/></g>
${[[70,694,1.1],[322,674,.9],[206,734,1.25]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q-34-4-36-30 22 2 36 30zM0 0q34-4 36-30-22 2-36 30z" fill="#ff8fb0"/><path d="M0 0q-22-14-18-42 18 14 18 42zM0 0q22-14 18-42-18 14-18 42z" fill="#ffb3c9"/><path d="M0 0q-13-22 0-50 13 28 0 50z" fill="#ffd6e2"/></g>`).join("")}</g></g>`,"scene","xMidYMid slice");

// ---------- Story pictures ----------
const sky=(a,b,id)=>`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="360" height="400" fill="url(#${id})"/>`;
const jar=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0q-14-40-4-84 4-14 38-14t38 14q10 44-4 84-34 12-68 0z" fill="#8d8a86"/><path d="M8-97q26 2 30 13 10 44-4 84-10 6-22 6 20-46-4-103z" fill="#6f6c6a"/><ellipse cx="0" cy="-86" rx="37" ry="12" fill="#a9a6a0"/><ellipse cx="0" cy="-86" rx="27" ry="8" fill="#3d3a3a"/><path d="M-28-30q8-6 14 0M-10-52q10-4 14 2" stroke="#b8c28a" stroke-width="5" stroke-linecap="round" fill="none"/></g>`;
const STORY={
wat:laos,angkor:angkor,
khaen:svg("0 0 360 400",sky("#ffcf6b","#f0697a","k1")+`<circle cx="180" cy="190" r="150" fill="#fff" opacity=".18"/><g transform="rotate(14 180 200)">${Array.from({length:8},(_,i)=>`<rect x="${118+i*16}" y="${40+Math.abs(3.5-i)*10-(i<4?16:0)}" width="13" height="${300-Math.abs(3.5-i)*16}" rx="6" fill="${i%2?"#e3b04b":"#c98f2e"}"/><circle cx="${124.5+i*16}" cy="${150+i%3*16}" r="3" fill="#5c3a10"/>`).join("")}<rect x="104" y="214" width="156" height="36" rx="18" fill="#7a3b16"/><path d="M106 224l-26 6v8l26 4z" fill="#5a2a0e"/><g fill="#a22c4e"><rect x="114" y="100" width="136" height="9" rx="4"/><rect x="114" y="286" width="136" height="9" rx="4"/></g></g><g class="notes" fill="#7c1d3f" font-size="44" font-weight="800"><text x="44" y="120">♪</text><text x="290" y="96">♫</text><text x="304" y="250">♪</text></g>`,"story"),
jars:svg("0 0 360 400",sky("#7ec8e3","#ffe7b0","j1")+`<circle cx="292" cy="78" r="30" fill="#fff6cf"/><path d="M0 230q70-70 130-40t110-10 120 40v180H0z" fill="#8fb56a"/><path d="M0 270q90-40 180-14t180-10v160H0z" fill="#a8c76b"/>${jar(70,268,.5)}${jar(300,272,.55)}${jar(196,284,.62)}${jar(110,368,1.05)}${jar(268,376,1.25)}<path d="M0 392q90-22 180-8t180-6v30H0z" fill="#7ea153"/>`,"story"),
rice:svg("0 0 360 400",sky("#fbe3c0","#f2b98a","r1")+`<path d="M0 300h360v100H0z" fill="#8c4a2a"/><g class="steam" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"><path d="M140 96q-20-20 0-40t0-40"/><path d="M184 90q-20-20 0-40t0-40"/><path d="M228 96q-20-20 0-40t0-40"/></g><path d="M92 170q-4 120 26 160h126q30-40 26-160z" fill="#d9a04a"/><path d="M100 220h162M102 254h158M108 288h146M130 176l10 150M162 176l4 154M198 176l-4 154M232 176l-10 150" stroke="#a86f22" stroke-width="6"/><ellipse cx="181" cy="166" rx="92" ry="30" fill="#b97f2e"/><path d="M104 164q8-54 77-54t77 54q-77 34-154 0z" fill="#fffaf0"/><g fill="#eadfca"><ellipse cx="150" cy="136" rx="7" ry="3"/><ellipse cx="184" cy="126" rx="7" ry="3"/><ellipse cx="212" cy="142" rx="7" ry="3"/><ellipse cx="170" cy="154" rx="7" ry="3"/></g><ellipse cx="66" cy="342" rx="46" ry="14" fill="#fff"/><ellipse cx="66" cy="338" rx="32" ry="9" fill="#d0402a"/><circle cx="306" cy="334" r="20" fill="#fffaf0"/>`,"story"),
weave:svg("0 0 360 400",`<rect width="360" height="400" fill="#7c1d3f"/>${Array.from({length:7},(_,r)=>`<path d="${Array.from({length:10},(_,i)=>`${i?"L":"M"}${i*40} ${28+r*58+(i%2?26:0)}`).join("")}" fill="none" stroke="${["#ffc93c","#f0697a","#ffe7b0","#3fa58a"][r%4]}" stroke-width="${r%2?8:13}"/>`).join("")}${Array.from({length:21},(_,i)=>`<path d="M${20+i%7*53} ${66+Math.floor(i/7)*116}l12 14-12 14-12-14z" fill="#ffe7b0"/>`).join("")}<g fill="none" stroke="#ffc93c" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"><path d="M40 330q40-70 80 0t80 0 80-60" stroke="#3a0d1f" stroke-width="32"/><path d="M40 330q40-70 80 0t80 0 80-60"/></g><path d="M262 282q6-44 46-40 26 6 24 26-12 12-34 10-10 14-36 4z" fill="#ffc93c" stroke="#3a0d1f" stroke-width="6"/><circle cx="304" cy="258" r="6" fill="#3a0d1f"/><path d="M288 240q-4-22 10-30 0 16 14 28z" fill="#f0697a" stroke="#3a0d1f" stroke-width="5"/>`,"story"),
krama:svg("0 0 360 400",`<defs><pattern id="km2" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#fff"/><rect width="24" height="48" fill="#d62839" opacity=".72"/><rect width="48" height="24" fill="#d62839" opacity=".72"/></pattern></defs><rect width="360" height="400" fill="#0a7a80"/><path d="M-10 60q90 40 190 0t190 10v220q-90 30-180 0t-200 10z" fill="url(#km2)"/><path d="M-10 60q90 40 190 0t190 10v24q-90-40-190-10T-10 90zM60 90q20 100 0 200M180 66q-20 120 6 226M300 60q16 110 0 236" fill="none" stroke="#7a0f1c" stroke-width="10" opacity=".18"/><g stroke="#d62839" stroke-width="4">${Array.from({length:19},(_,i)=>`<path d="M${i*20} ${292+Math.sin(i)*6}v40"/>`).join("")}</g>`,"story"),
lake:svg("0 0 360 400",sky("#ffb067","#ffe7b0","l1")+`<circle cx="180" cy="180" r="44" fill="#fff6cf"/><path d="M0 220h360v180H0z" fill="#17908f"/><path d="M0 214q100-10 360 0v12H0z" fill="#0c5e63"/>${[[60,196,1,"#d62839"],[196,206,1.25,"#2d5f8a"],[306,192,.85,"#ffc93c"]].map(([x,y,s,c])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0v80M-12 0v88M12 0v88M34 0v80" stroke="#4a2a18" stroke-width="5"/><path d="M-42 0h84v-40h-84z" fill="#b0713a"/><path d="M-54-36L0-72l54 36z" fill="${c}"/><path d="M-10 0h20v-28h-20z" fill="#4a2a18"/><path d="M-32-12h14v-14h-14zM18-12h14v-14H18z" fill="#ffe7b0"/></g>`).join("")}<g class="flow" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"><path d="M40 330h110M150 330l-18-14M150 330l-18 14"/><path d="M320 368H210M210 368l18-14M210 368l18 14"/></g>`,"story"),
palm:svg("0 0 360 400",sky("#2aa6b5","#ffe7b0","p1")+`<path d="M0 330q180-30 360 0v70H0z" fill="#7fb04a"/><g stroke="#5f8f33" stroke-width="5"><path d="M10 360h340M0 380h360"/></g>${[[110,340,1],[262,334,.78]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 0q8-120 0-210h20q-4 100 6 210z" fill="#5a4632"/>${Array.from({length:13},(_,i)=>`<path transform="translate(0 -214) rotate(${-120+i*20})" d="M0 0l-14-66 14 10 14-10z" fill="${i%2?"#2f7d4a":"#3f9a5a"}"/>`).join("")}<g fill="#4a2342"><circle cx="-14" cy="-196" r="11"/><circle cx="8" cy="-190" r="12"/><circle cx="20" cy="-204" r="10"/></g></g>`).join("")}`,"story"),
dolphin:svg("0 0 360 400",sky("#7ec8e3","#dff6ee","d1")+`<path d="M0 170q90-50 180-20t180-10v90H0z" fill="#5fa56a"/><path d="M0 220h360v180H0z" fill="#1c9aa0"/><g transform="translate(40 70) scale(1.35)">${dolphin}</g><path d="M0 306q30-16 60 0t60 0 60 0 60 0 60 0 60 0v94H0z" fill="#14808a"/><path d="M0 306q30-16 60 0t60 0 60 0 60 0 60 0 60 0" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`,"story")
};
window.ART={char,face,river,laos,angkor,STORY,SCENE:{lo:laos,km:angkor}};
}

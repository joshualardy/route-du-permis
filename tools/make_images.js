// Génère icônes et écrans de démarrage iOS. Lancer : node tools/make_images.js
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const R=path.resolve(__dirname,'..');
const font=f=>`url(data:font/woff2;base64,${fs.readFileSync(R+'/assets/fonts/'+f).toString('base64')})`;
const css=`@font-face{font-family:O;font-weight:900;src:${font('overpass-latin-900-normal.woff2')}}
@font-face{font-family:A;src:${font('atkinson-hyperlegible-latin-400-normal.woff2')}}
html,body{margin:0;width:100%;height:100%}body{background:#1f4e9c;display:grid;place-items:center;overflow:hidden}`;
const diamond=(s,b)=>`<div style="width:${s}px;height:${s}px;background:#f6c500;border:${b}px solid #fff;border-radius:${s*.08}px;transform:rotate(45deg);box-shadow:0 ${s*.05}px 0 rgba(0,0,0,.25)"></div>`;
const icon=(scale)=>`<style>${css}</style>${diamond(512*scale*.42,512*scale*.06)}`;
const splash=(w)=>`<style>${css}.c{display:grid;justify-items:center;gap:${w*.12}px;color:#fff;text-align:center}
h1{font:900 ${w*.11}px O;margin:0}p{font:${w*.042}px A;margin:0;color:#dbe5f7}</style><div class="c">${diamond(w*.26,w*.035)}<div><h1>Route du permis</h1><p>Théorie du permis B</p></div></div>`;
const SPL=[[1320,2868],[1206,2622],[1290,2796],[1179,2556],[1170,2532],[1284,2778],[1125,2436],[828,1792],[1242,2688],[750,1334]];
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const shot=async(html,w,h,out,type='png')=>{await p.setViewportSize({width:w,height:h});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out,type,...(type==='jpeg'?{quality:80}:{})});};
for(const [s,o,sc] of [[512,'icon-512.png',1],[192,'icon-192.png',192/512],[180,'apple-touch-icon.png',180/512],[32,'favicon-32.png',32/512]]) await shot(icon(sc),s,s,`${R}/assets/icons/${o}`);
await shot(icon(.8),512,512,`${R}/assets/icons/icon-maskable-512.png`);
const links=[];
for(const [w,h] of SPL){const f=`splash-${w}x${h}.jpg`;await shot(splash(w),w,h,`${R}/assets/splash/${f}`,'jpeg');
 const dpr=(w===828||w===750)?2:3;links.push(`<link rel="apple-touch-startup-image" media="(device-width: ${w/dpr}px) and (device-height: ${h/dpr}px) and (-webkit-device-pixel-ratio: ${dpr}) and (orientation: portrait)" href="assets/splash/${f}">`);}
fs.writeFileSync(`${R}/tools/splash-links.html`,links.join('\n'));
await b.close();})();

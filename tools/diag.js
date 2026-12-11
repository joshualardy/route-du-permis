import { sceneSVG } from "../js/scenes.js";
const L=[{type:"parking"},{type:"parking",zones:false,cars:[{x:90,label:"1",ok:true},{x:142,label:"2",ok:false},{x:240,label:"3",ok:false}]},{type:"bike"},{type:"crest"},{type:"stopdist"},{type:"lines"},{type:"lines",mixte:"mine-cont"},{type:"corridor"}];
document.getElementById("g").innerHTML=L.map(s=>`<div style-x>${sceneSVG(s)}</div>`).join("");

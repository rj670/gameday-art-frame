window.MAIN_STREET_MUSIC={"1900s": {"files": ["assets/1900s/Antioch.mp3", "assets/1900s/Adeste.mp3"], "lens": [45.0, 56.484]}, "1910s": {"files": ["assets/1910s/Antioch.mp3", "assets/1910s/Adeste.mp3"], "lens": [42.552, 52.956]}, "1920s": {"files": ["assets/1920s/Antioch.mp3", "assets/1920s/Adeste.mp3"], "lens": [39.384, 48.492]}, "1930s": {"files": ["assets/1930s/Antioch.mp3", "assets/1930s/Adeste.mp3"], "lens": [41.076, 50.868]}, "1940s": {"files": ["assets/1940s/Antioch.mp3", "assets/1940s/Adeste.mp3"], "lens": [44.136, 55.26]}, "1950s": {"files": ["assets/1950s/Antioch.mp3", "assets/1950s/Adeste.mp3"], "lens": [41.796, 51.912]}, "1960s": {"files": ["assets/1960s/Antioch.mp3", "assets/1960s/Adeste.mp3"], "lens": [41.076, 50.868]}, "1970s": {"files": ["assets/1970s/Antioch.mp3", "assets/1970s/Adeste.mp3"], "lens": [43.74, 54.648]}, "1980s": {"files": ["assets/1980s/Antioch.mp3", "assets/1980s/Adeste.mp3"], "lens": [42.948, 53.532]}};

;
/* Christmas on Main Street • renderer in 1536 × 864 stage coordinates.
   No playback or network access in the drawing core. All positions are absolute-time functions. */
(function(root){
'use strict';
const L={"stories":[[2,2,148,164],[156,2,145,164],[310,2,150,142],[464,2,150,103],[2,170,150,152],[156,170,105,164],[310,170,150,157],[464,170,133,164],[2,338,150,162],[156,338,76,164],[310,338,150,158],[464,338,107,164],[2,506,139,164],[156,506,150,145],[310,506,92,164],[464,506,111,164]],"horse":[[2,2,206,144],[212,2,206,140],[422,2,206,138],[2,157,206,139],[212,157,206,138],[422,157,206,137]],"eras":[{"heights":[513,463],"people":[[2,2,69,128],[92,2,69,128],[182,2,67,128],[272,2,60,128],[362,2,66,128],[452,2,67,128],[2,134,67,128],[92,134,61,128],[182,134,67,128],[272,134,63,128],[362,134,61,128],[452,134,60,128],[2,266,66,128],[92,266,69,128],[182,266,52,128],[272,266,85,128],[362,266,65,128],[452,266,59,128]],"cars":[[2,2,274,178],[356,2,180,178],[710,2,200,178],[2,184,274,178],[356,184,218,178],[710,184,350,172]],"lamp":[2,2,57,252],"motor":[3.75,1.04,0.4,0.7,1.49,1.01],"flue":[21,170],"snow":[[34,191],[54,186],[74,181],[114,170],[134,165],[154,160],[334,235],[374,216],[394,207],[534,154],[554,146],[594,235],[614,205],[634,221],[654,215],[674,208],[694,201],[714,194],[854,187],[874,187],[894,187],[914,187],[934,187],[954,187],[974,187],[994,187],[1014,187],[1094,250],[1114,242],[1134,233],[1254,136],[1294,136],[1354,136]],"bulbs":[[607,440],[613,385],[619,440],[625,385],[631,440],[637,385],[643,440],[649,385],[655,440],[661,385],[667,440],[673,385],[679,440],[685,385],[691,440],[697,385],[703,440],[709,385],[715,440],[721,385],[727,440],[733,385],[739,440],[745,385],[751,440],[757,385],[763,440],[769,385],[775,440],[781,385],[787,440],[793,385],[799,440],[805,385],[811,440],[817,385],[823,440],[829,385],[835,440],[841,385]]},{"heights":[485,422],"people":[[2,2,68,128],[92,2,69,128],[182,2,60,128],[272,2,60,128],[362,2,66,128],[452,2,69,128],[2,134,68,128],[92,134,67,128],[182,134,68,128],[272,134,64,128],[362,134,65,128],[452,134,61,128],[2,266,66,128],[92,266,69,128],[182,266,52,128],[272,266,85,128],[362,266,65,128],[452,266,59,128]],"cars":[[2,2,286,178],[356,2,349,178],[710,2,307,178],[2,184,323,178],[356,184,218,178],[710,184,350,172]],"lamp":[2,2,142,252],"motor":[4.3,1.33,0.411,0.77,1.89,1.11],"flue":[265,181],"snow":[[34,210],[54,210],[74,210],[94,210],[114,210],[154,210],[174,210],[194,210],[214,210],[254,204],[294,188],[314,180],[334,172],[474,206],[494,190],[514,172],[534,153],[654,196],[674,191],[754,181],[774,181],[794,181],[854,181],[894,181],[914,181],[934,181],[1014,269],[1034,261],[1174,251],[1194,231],[1214,228],[1314,170],[1334,144],[1354,156],[1374,149],[1394,142],[1414,134]],"bulbs":[[730,440],[736,385],[742,440],[748,385],[754,440],[760,385],[766,440],[772,385],[778,440],[784,385],[790,440],[796,385],[802,440],[808,385],[814,440],[820,385],[826,440],[832,385],[838,440],[844,385],[850,440],[856,385],[862,440],[868,385],[874,440],[880,385],[886,440],[892,385],[898,440],[904,385],[910,440],[916,385],[922,440],[928,385],[934,440],[940,385]]},{"heights":[504,459],"people":[[2,2,72,128],[92,2,67,128],[182,2,65,128],[272,2,56,128],[362,2,63,128],[452,2,67,128],[2,134,70,128],[92,134,67,128],[182,134,67,128],[272,134,65,128],[362,134,66,128],[452,134,65,128],[2,266,70,128],[92,266,76,128],[182,266,53,128],[272,266,86,117],[362,266,71,128],[452,266,59,128]],"cars":[[2,2,318,178],[356,2,333,178],[710,2,330,178],[2,184,186,92],[356,184,187,91],[710,184,350,176],[2,366,271,178],[356,366,190,90]],"lamp":[2,2,64,252],"motor":[4.68,1.41,0.394,0.82,2.08,1.105],"flue":[21,187],"snow":[[14,187],[34,223],[154,176],[274,223],[294,239],[314,239],[334,253],[374,229],[394,242],[414,254],[434,274],[454,294],[514,142],[574,241],[594,187],[614,212],[634,201],[654,189],[674,176],[694,176],[714,177],[734,189],[814,222],[854,256],[874,284],[914,272],[934,272],[954,272],[994,272],[1054,290],[1074,255],[1094,226],[1114,238],[1134,229],[1154,220],[1274,150],[1334,160],[1374,160],[1394,160],[1434,160],[1474,160],[1494,160],[1514,160]],"bulbs":[[584,440],[590,385],[596,440],[602,385],[608,440],[614,385],[620,440],[626,385],[632,440],[638,385],[644,440],[650,385],[656,440],[662,385],[668,440],[674,385],[680,440],[686,385],[692,440],[698,385],[704,440],[710,385],[716,440],[722,385],[728,440],[734,385],[740,440],[746,385],[752,440],[758,385],[764,440],[770,385],[776,440],[782,385],[788,440],[794,385],[800,440],[806,385],[812,440],[818,385]]},{"heights":[490,444],"people":[[2,2,79,128],[92,2,56,128],[182,2,52,128],[272,2,62,128],[362,2,62,128],[452,2,72,128],[2,134,79,128],[92,134,68,128],[182,134,67,128],[272,134,68,128],[362,134,71,128],[452,134,79,128],[2,266,70,128],[92,266,76,128],[182,266,53,128],[272,266,86,117],[362,266,71,128],[452,266,59,128]],"cars":[[2,2,350,152],[356,2,350,152],[710,2,350,154],[2,184,189,78],[356,184,190,89],[710,184,350,173],[2,366,271,178],[356,366,191,83]],"lamp":[2,2,56,252],"motor":[5.24,1.51,0.396,0.89,2.36,1.14],"flue":[21,215],"snow":[[14,215],[114,228],[134,228],[214,241],[254,251],[294,253],[314,280],[334,268],[354,268],[374,268],[394,268],[414,281],[434,287],[454,288],[514,191],[594,174],[614,183],[654,145],[674,145],[754,209],[854,308],[874,308],[894,308],[934,308],[954,218],[994,200],[1014,191],[1034,183],[1154,217],[1174,233],[1194,233],[1274,167],[1334,118],[1354,118],[1374,118],[1434,118]],"bulbs":[[576,440],[582,385],[588,440],[594,385],[600,440],[606,385],[612,440],[618,385],[624,440],[630,385],[636,440],[642,385],[648,440],[654,385],[660,440],[666,385],[672,440],[678,385],[684,440],[690,385],[696,440],[702,385],[708,440],[714,385],[720,440],[726,385],[732,440],[738,385],[744,440],[750,385]]},{"heights":[482,457],"people":[[2,2,77,128],[92,2,56,128],[182,2,47,128],[272,2,62,128],[362,2,62,128],[452,2,73,128],[2,134,80,128],[92,134,71,128],[182,134,70,128],[272,134,73,128],[362,134,76,128],[452,134,85,128],[2,266,73,128],[92,266,79,128],[182,266,57,128],[272,266,86,123],[362,266,72,128],[452,266,66,128]],"cars":[[2,2,350,146],[356,2,350,157],[710,2,350,172],[2,184,188,77],[356,184,188,90],[710,184,347,178],[2,366,261,178],[356,366,171,90]],"lamp":[2,2,136,252],"motor":[5.48,1.52,0.4,0.94,2.48,1.14],"flue":[21,181],"snow":[[14,181],[74,216],[114,216],[134,216],[154,216],[174,216],[194,216],[354,243],[374,243],[394,243],[414,243],[434,243],[454,243],[474,243],[494,243],[534,160],[554,157],[594,366],[614,184],[634,219],[654,200],[694,161],[714,162],[754,219],[774,219],[894,263],[914,263],[934,263],[974,263],[994,273],[1034,253],[1054,244],[1214,244],[1254,253],[1274,158],[1294,136],[1314,173],[1374,168],[1394,168],[1414,168],[1474,173],[1494,173]],"bulbs":[[609,440],[615,385],[621,440],[627,385],[633,440],[639,385],[645,440],[651,385],[657,440],[663,385],[669,440],[675,385],[681,440],[687,385],[693,440],[699,385],[705,440],[711,385],[717,440],[723,385],[729,440],[735,385],[741,440],[747,385],[753,440],[759,385],[765,440],[771,385],[777,440],[783,385],[789,440],[795,385]]},{"heights":[480,442],"people":[[2,2,79,128],[92,2,66,128],[182,2,57,128],[272,2,64,128],[362,2,65,128],[452,2,74,128],[2,134,81,128],[92,134,76,128],[182,134,74,128],[272,134,74,128],[362,134,74,128],[452,134,80,128],[2,266,74,128],[92,266,80,128],[182,266,63,128],[272,266,86,110],[362,266,76,128],[452,266,61,128]],"cars":[[2,2,245,91],[356,2,251,124],[710,2,248,104],[2,184,350,159],[356,184,313,178],[710,184,350,174]],"lamp":[2,2,102,252],"flue":[21,193],"snow":[[14,193],[34,210],[54,204],[74,197],[94,191],[114,185],[294,242],[334,279],[354,279],[374,279],[394,279],[414,279],[434,279],[454,279],[514,200],[534,206],[574,216],[594,181],[614,169],[654,131],[674,131],[814,310],[834,310],[854,310],[874,309],[894,310],[934,299],[954,235],[974,200],[994,227],[1034,216],[1154,209],[1274,246],[1334,139],[1354,132],[1374,126],[1394,120]],"bulbs":[[575,440],[581,385],[587,440],[593,385],[599,440],[605,385],[611,440],[617,385],[623,440],[629,385],[635,440],[641,385],[647,440],[653,385],[659,440],[665,385],[671,440],[677,385],[683,440],[689,385],[695,440],[701,385],[707,440],[713,385],[719,440],[725,385],[731,440],[737,385],[743,440],[749,385]]},{"heights":[493,465],"people":[[2,2,77,128],[92,2,55,128],[182,2,47,128],[272,2,53,128],[362,2,56,128],[452,2,58,128],[2,134,84,128],[92,134,52,128],[182,134,38,128],[272,134,39,128],[362,134,48,128],[452,134,71,128],[2,266,71,128],[92,266,77,128],[182,266,57,128],[272,266,86,113],[362,266,71,128],[452,266,59,128]],"cars":[[2,2,251,89],[356,2,241,103],[710,2,250,117],[2,184,350,159],[356,184,224,178],[710,184,350,172]],"lamp":[2,2,142,252],"motor":[5.199999999999999,1.37,0.347,0.927,2.34,0.972],"flue":[21,238],"snow":[[14,239],[74,274],[94,274],[134,274],[234,274],[254,274],[314,255],[334,272],[354,269],[414,258],[434,254],[454,250],[474,247],[494,243],[554,182],[574,188],[614,231],[634,208],[674,222],[714,167],[734,167],[794,202],[814,199],[834,195],[854,299],[954,280],[974,277],[994,273],[1034,266],[1054,223],[1074,188],[1094,216],[1354,148]],"bulbs":[[619,440],[625,385],[631,440],[637,385],[643,440],[649,385],[655,440],[661,385],[667,440],[673,385],[679,440],[685,385],[691,440],[697,385],[703,440],[709,385],[715,440],[721,385],[727,440],[733,385],[739,440],[745,385],[751,440],[757,385],[763,440],[769,385],[775,440],[781,385],[787,440],[793,385],[799,440],[805,385],[811,440],[817,385],[823,440],[829,385],[835,440],[841,385]]},{"heights":[517,463],"people":[[2,2,80,128],[92,2,55,128],[182,2,51,128],[272,2,49,128],[362,2,58,128],[452,2,63,128],[2,134,86,128],[92,134,56,128],[182,134,45,128],[272,134,49,128],[362,134,53,128],[452,134,73,128],[2,266,69,128],[92,266,76,128],[182,266,57,128],[272,266,86,123],[362,266,73,128],[452,266,55,128]],"cars":[[2,2,251,90],[356,2,253,118],[710,2,249,112],[2,184,350,157],[356,184,224,178],[710,184,350,178]],"lamp":[2,2,138,252],"motor":[5.77,1.54,0.377,0.997,2.625,1.06],"flue":[21,187],"snow":[[14,187],[34,204],[54,198],[74,192],[94,187],[114,181],[134,175],[334,226],[354,209],[374,193],[534,180],[554,171],[614,247],[634,210],[654,234],[674,223],[694,223],[714,223],[734,222],[754,223],[814,246],[874,257],[894,249],[914,240],[1054,212],[1094,249],[1114,249],[1134,249],[1174,249],[1194,249],[1214,249],[1234,249],[1254,249],[1274,216],[1314,198],[1514,197]],"bulbs":[[614,440],[620,385],[626,440],[632,385],[638,440],[644,385],[650,440],[656,385],[662,440],[668,385],[674,440],[680,385],[686,440],[692,385],[698,440],[704,385],[710,440],[716,385],[722,440],[728,385],[734,440],[740,385],[746,440],[752,385],[758,440],[764,385],[770,440],[776,385],[782,440],[788,385],[794,440],[800,385],[806,440],[812,385],[818,440],[824,385]]},{"heights":[495,463],"people":[[2,2,82,128],[92,2,55,128],[182,2,47,128],[272,2,50,128],[362,2,54,128],[452,2,61,128],[2,134,86,124],[92,134,50,128],[182,134,45,128],[272,134,46,128],[362,134,58,128],[452,134,76,128],[2,266,69,128],[92,266,76,128],[182,266,57,128],[272,266,86,123],[362,266,73,128],[452,266,55,128]],"cars":[[2,2,250,88],[356,2,254,91],[710,2,253,133],[2,184,350,157],[356,184,319,178],[710,184,350,166]],"lamp":[2,2,156,223],"motor":[4.699999999999999,1.265,0.328,0.857,2.09,0.905],"flue":[21,172],"snow":[[254,207],[274,209],[294,221],[314,257],[354,256],[374,256],[394,256],[414,256],[434,256],[494,186],[514,185],[574,234],[594,198],[614,211],[634,199],[654,187],[674,167],[694,175],[734,211],[754,223],[774,234],[834,297],[854,284],[874,284],[894,284],[934,284],[974,304],[1014,229],[1054,223],[1074,220],[1094,217],[1114,214],[1134,211],[1154,208],[1174,205],[1194,202],[1214,199],[1234,195],[1274,124],[1314,160],[1374,159],[1474,160],[1494,160],[1514,160]],"bulbs":[[573,440],[579,385],[585,440],[591,385],[597,440],[603,385],[609,440],[615,385],[621,440],[627,385],[633,440],[639,385],[645,440],[651,385],[657,440],[663,385],[669,440],[675,385],[681,440],[687,385],[693,440],[699,385],[705,440],[711,385],[717,440],[723,385],[729,440],[735,385],[741,440],[747,385],[753,440],[759,385],[765,440],[771,385],[777,440],[783,385]]}]},W=1536,H=864,B=532,TAU=2*Math.PI;
const mod=(x,n)=>((x%n)+n)%n, sat=x=>Math.min(1,Math.max(0,x)),smooth=x=>(x=sat(x),x*x*(3-2*x));
const wave=(t,p)=>.5+.5*Math.sin(t*TAU/p), rand=x=>mod(Math.sin(x*731.83+12.85)*7453.9,1);
const YR=d=>(1900+10*d)+'s';
// Pin HQ doorway, height of roof, star x and height, cinema doors, lamps, window, chimney.
const pin=[[421, 337, 546.5, 373, 720, [310, 848, 1042, 1248], 901, 905], [542, 340, 672.0, 337, 831, [234, 454, 948, 1168], 992, 387], [382, 323, 514.5, 374, 697, [288, 829, 1079, 1262], 923, 1145], [366, 258, 515.0, 325, 643, [269, 759, 947, 1121], 853, 1178], [391, 330, 548.0, 365, 700, [263, 809, 995, 1266], 894, 906], [366, 256, 517.5, 327, 666, [264, 764, 947, 1282], 852, 860], [411, 271, 558.0, 345, 725, [297, 842, 1046, 1275], 889, 889], [391, 352, 546.0, 367, 712, [287, 830, 1033, 1276], 876, 441], [374, 315, 509.5, 339, 674, [279, 795, 997, 1250], 891, 1060]];
function draw(k,im,b,x,y,h,flip=false,alpha=1){
 if(!b||alpha<=0)return;
 const w=h*b[2]/b[3];k.save();k.globalAlpha*=sat(alpha);k.translate(x,y);if(flip)k.scale(-1,1);
 k.drawImage(im,...b,-w/2,-h,w,h);k.restore()
}
function stamp(k,im,x,y,w,h,a){if(a<=0)return;k.save();k.globalAlpha*=sat(a);k.drawImage(im,x-w/2,y-h/2,w,h);k.restore()}
function build(mk){
 function light(col){
 let c=mk(64,64),k=c.getContext('2d'),g=k.createRadialGradient(32,32,0,32,32,32);
 for(let [r,a] of [[0,1],[.17,.7],[.5,.25],[1,0]])g.addColorStop(r,'rgba('+col+','+a+')');k.fillStyle=g;k.fillRect(0,0,64,64);return c}
 const gold=light('255,186,67'),white=light('255,252,221'),fog=light('233,242,255'),red=light('255,43,16'),ink=light('20,19,35');
 // Sample real snow and bake parallel tire grooves into a reusable strip.
 function flakes(k,t,layer){
   const count=[73,52,20][layer];k.save();k.fillStyle='#fff';
   for(let i=0;i<count;i++){
    let j=i+layer*127,p=rand(j),speed=18+layer*23+p*20;
    let fall=mod(t*speed+rand(j+220)*824,824),x=mod(rand(j+468)*1550+t*(7+layer*4)+31*Math.sin(t*.22)+19*Math.sin(t*.32+layer)+9*Math.sin(fall*.018+p*14),1550)-7;
    let a=.26+.3*p+layer*.06;
    if(layer===2)stamp(k,fog,x,fall,6+p*7,6+p*7,a);
    else{k.globalAlpha=a;k.beginPath();k.arc(x,fall,.7+layer*.58+p*.65,0,TAU);k.fill()}
   }k.restore()
 }
 function prepare(d,a){
  let M=L.eras[d],P=pin[d],snow=mk(W,58),ctx=snow.getContext('2d');
  ctx.drawImage(a.winter,0,718,W,48,0,0,W,58);
  for(let j of [17,38]){ctx.fillStyle='#67778e65';ctx.fillRect(0,j,W,3);ctx.fillStyle='#f8ffffb0';ctx.fillRect(0,j+3,W,2)}
  // Cached reflected shop lights on wet pavement, sampled from the shop glass.
  let refl=mk(384,38),r=refl.getContext('2d');
  for(let y=0;y<38;y++)r.drawImage(a.evening,0,a.evening.height-30-y*2,W,2,Math.sin(4*y)*3,y,384,1);
  let lights=[],ledge=[];
  for(let i=0;i<31;i++){let v=rand(i+810),x=P[2]+(rand(i)-.5)*118*(1-v);lights.push([x,B-24-v*(P[3]-65),rand(i+181)])}
  // Read only offline-derived roof points. The renderer never samples pixels from a TV canvas.
  function base(k,n,sky,light){
   if(sky){
    
    k.fillStyle='#22365a';k.fillRect(0,0,W,H);
    for(let j=0;j<2;j++){
      k.globalAlpha=j?n:1;k.drawImage(a.winter,344,256*j+2,848,252,0,0,W,462);
      k.drawImage(a.winter,0,246+j*256,W,8,0,461,W,74);
    }k.globalAlpha=1;
   }
   k.drawImage(a.winter,0,513,W,253,0,516,W,253);
   k.save();k.globalAlpha=n;k.drawImage(a.winter,0,770,W,253,0,516,W,253);k.restore();
   k.save();k.globalCompositeOperation='screen';stamp(k,refl,768,674,W,109,.09+.13*n);k.restore();
   // Avoid double edges during the long twilight blend.
   const stops=light&&a[light]?[[0,a[light]],[1,a[light]]]:[[0,a.morning],[.37,(light==='Sunrise'?a.Dawn:a.Gold)||a.morning],[.7,a.Twilight||a.evening],[1,a.evening]];
   let ix=1;while(n>stops[ix][0]&&ix<stops.length-1)ix++;
   let [v1,day]=stops[ix-1],[v2,dusk]=stops[ix],blend=sat((n-v1)/(v2-v1));
   k.drawImage(day,0,B-day.height);
   if(day!==dusk&&blend>0){k.save();k.globalAlpha=blend;k.drawImage(dusk,0,B-dusk.height);k.restore()}
   for(let x of P[5]){stamp(k,ink,x,571,77,15,.5);stamp(k,gold,x,573,180,38,n*.6)}
   for(let i=0;i<38;i++)stamp(k,ink,20+i*40,532,110,14,.24);
   if(sky){let g=k.createLinearGradient(0,752,0,796);g.addColorStop(0,'#0d1b2900');g.addColorStop(1,'#081727');k.fillStyle=g;k.fillRect(0,752,W,112)}
  }
  function actor(k,id,x,y,h,flip=false,u=1){
   stamp(k,ink,x,y,h*1.14,13,.55*u);draw(k,a.stories,L.stories[id],x,y,h,flip,u)
  }
  function rig(k,id,x,y,h,t,flip=false,alpha=1){
    let f=Math.floor(mod(t,1)*12);
    stamp(k,ink,x,y,h*.82,11,.55*alpha);draw(k,a.cast,[id*144,f*132,144,132],x,y+h*.062,h*1.13,flip,alpha)
  }
  function person(k,x,y,h,who,dir,dist,alpha=1,rest=false){
   const pose=rest?2:Math.floor(mod(dist/(h*.71),1)*6);
   stamp(k,ink,x+4,y,h*.79,10,.6*alpha);draw(k,a.promenade,M.people[pose+who*6],x,y,h,dir<0,alpha);
   if(mod(dist+who*21,178)<26){let v=mod(dist+who*21,178)/26;stamp(k,fog,x+dir*(10+15*v),y-h*.85-v*9,9+19*v,6+13*v,.55*(1-v)*alpha)}
  }
  function shopper(k,id,x,y,h,dir,dist,t,alpha=1){
   if(alpha<=0||x<-50||x>W+50)return;
   const scale=h/91, f=Math.floor(mod(dist/(55.6*scale),1)*16);
   stamp(k,ink,x+2,y+1,h*.88,9,.57*alpha);
   draw(k,a[(id>1?'family':'pair')+d],[(f%4)*172+86*(id%2),Math.floor(f/4)*104,86,104],x,y+4*scale,104*scale,dir<0,alpha);
   let p=mod(t/4.7+id*.47+dist*.0002,1);
   if(p<.22){let v=p/.22;stamp(k,fog,x+dir*(8+16*v),y-h*.84-v*12,8+18*v,6+12*v,.38*Math.sin(v*Math.PI)*alpha)}
  }
  function interiors(k,t,n){
   // Reserved apertures inside the Pin HQ cases and one independent shop window.
   for(let j=0;j<2;j++){
    const [x,span]=[[[365, 61], [901, 85]], [[491, 51], [992, 68]], [[332, 48], [923, 54]], [[421, 59], [853, 49]], [[322, 86], [894, 57]], [[424, 65], [852, 54]], [[348, 74], [889, 65]], [[334, 63], [876, 67]], [[320, 58], [891, 63]]][d][1-j];let period=j?29+2*d:43+d,phase=mod(t+(j?7:3*d),period);
    const dir=mod(Math.floor((t+(j?7:3*d))/period),2)?-1:1;
    if(phase>=17)continue;
    let offset=phase<6?67*(1-(1-phase/6)**2):phase<10?67:67+67*((phase-10)/7)**2;
    let dx=x+dir*(offset-67),y=B-(j?15:12),shelf=phase>=6&&phase<10;
    k.save();k.beginPath();k.rect(x-span/2,B-80,span,60);k.clip();
    shopper(k,j?2:0,dx,y,67,dir,offset,t,.58);
    if(shelf)stamp(k,gold,x+dir*12,y-29,29,22,.35*wave(t,1.6));
    stamp(k,white,x,B-62,85,78,.11+.05*n);k.restore()
   }
  }
  function threshold(k,t,door){
    let u=mod(t+10*d,89);if(u>22)return;
    const leaving=u>=12,phase=leaving?u-12:u,dir=leaving?-1:1;
    const f=smooth(phase/8),dist=f*158;
    const x=leaving?door+19-dist:door-139+dist;
    const depth=leaving?1-smooth(f*4):smooth((f-.75)*4);
    const light=leaving?smooth(phase/.6)*(1-smooth((phase-2.3)/2)):smooth((phase-4.1)/1.6)*(1-smooth((phase-7.2)/2));
    stamp(k,gold,door,486,64,100,.37*light);stamp(k,gold,door-8,535,108,19,.42*light);
    k.save();k.beginPath();k.rect(door-175,432,181,132);k.clip();
    const alpha=leaving?1-smooth((phase-6.5)/1.5):smooth(phase/1.5);
    shopper(k,1,x,550-19*depth,67-depth*7,dir,dist,t,alpha);
    k.restore()
  }
  function sparkle(k,x,y,v){stamp(k,gold,x,y,18,18,v*.8);stamp(k,white,x,y,5,5,v)}
  function high(k,t,n,events){
   // The lighting ceremony spreads from lower branches to the star.
   let waveTime=events.tree,limit=waveTime<0?1:1-smooth(waveTime/3)+smooth((waveTime-4)/7),power=.18+.82*n;
   if(waveTime>=0&&waveTime<11){
    stamp(k,ink,P[2],B-P[3]*.43,159,P[3],.78*(1-limit))
   }
   for(let [x,y,z] of lights)if((B-y)/P[3]<limit)sparkle(k,x,y,power*(.3+.7*wave(t+z*12,1+z*3)));
   if(limit===1){stamp(k,gold,P[2],B-P[3],65,65,.5*power);sparkle(k,P[2],B-P[3],.95)}
   for(let i=0;i<19;i++){
    let v=(i+.5)/21,z=B-28-v*(P[3]-58),w=(1-v)*56,x=P[2]+Math.sin(i*4.15)*w;
    if(v<limit){let intensity=.4+.6*wave(t+i*.64,3.6);stamp(k,(d<2||d===4)?gold:(i%3===0?red:i%3===1?white:gold),x,z,13+d,13+d,intensity*power)}
   }
   if(waveTime>4&&waveTime<18)stamp(k,gold,P[2],B-P[3]*.52,178,310,limit*.42*smooth((18-waveTime)/4));
   for(let i=0;i<10;i++){
    let f=mod(t*.104+i/10,1);stamp(k,fog,M.flue[0]+f*49+8*Math.sin(f*8+t*.4),M.flue[1]-f*121,15+69*f,24+40*f,.18*Math.sin(Math.PI*f))
   }
   for(let [x,y] of (M.snow||[])){
     let amt=wave(t+x/7,871);stamp(k,fog,x,y,24,2+6*amt,.26+.38*amt)
   }
  }
  function lanterns(k,n){
    let h=[134,143,136,149,151,149,167,170,169][d];
    for(let x of P[5]){
     let shift=d===6?27:d===7?29:0;
     draw(k,a.lantern,M.lamp,x+shift,573,h);
     for(let off of d===1||d===4?[-26,26]:d===8?[-34,34]:[shift]){
      stamp(k,gold,x+shift+off,573-h+20,105,108,n*.62);
      stamp(k,white,x+shift+off,573-h+20,32,30,n*.6)
     }
    }
  }
  function windowLife(k,t,n,e){
   let x=P[6];interiors(k,t,n)
   if(d===5||d===8){
     let sx=d===5?975:1043,sy=B-64;
     stamp(k,fog,sx,sy,38,25,.35+.37*wave(t,1.98));stamp(k,white,sx,sy-6+mod(t*12,12),28,2,.37)
   }
   if(d>=2){let v=mod(t,11)/11;stamp(k,fog,x+6*Math.sin(v*5),B-61-v*39,8+18*v,13+20*v,.37*(1-v))}

   // Source bulbs from the actual marquee, including the curved edges.
   for(let i=0;i<(M.bulbs||[]).length;i++){let p=M.bulbs[i];sparkle(k,p[0],p[1],(.48+n*.5)*(.1+.9*smooth(wave(t+i*.18,1.06))))}
  }
  // Surveyed hubs in a 133 px reference view. The fourth value trims partly skirted hubs.
  const hubs=[
    [[17,106,17],[27,110,24],null,[17,106,17],null,[20,68,14]],
    [[21,117,15],[24,119,13],[24,118,14],[32,113,13],null,[20,68,14]],
    [[23,118,16],[22,118,14],[23,117,15],[25,116,13],[31,117,13],[31,114,13],[26,111,16],[23,94,13]],
    [null,[29,113,11,.57],[32,113,11],[27,111,11],[30,111,10],[32,106,11],[26,111,16],[24,86,11]],
    [null,[31,108,11],[34,112,10],[28,105,11,.58],[30,108,12],[30,104,12],[30,108,13],[20,86,13]],
    [null,null,null,[29,94,10],[36,105,13],[27,84,11]],
    [null,[29,112,11],[26,102,11],[29,94,10],[25,93,12],[28,88,11]],
    [null,[32,110,11],[29,112,11],[26,88,10],[25,93,12],[27,88,12]],
    [null,[31,108,11],[30,110,12],[26,88,10],[29,106,12],[26,87,12]]
  ][d];
  function wheels(k,b,id,w,h,distance){
    const spec=hubs[id];if(!spec)return;
    const [rear,front,r,limit=.79]=spec,scale=w/133,rad=r*scale;
    for(let ax of [rear,front]){
     let xx=ax*scale-w/2;
     k.save();k.translate(xx,-rad);k.beginPath();k.arc(0,0,rad*limit,0,TAU);k.clip();
     k.rotate(mod(distance/rad,TAU));k.drawImage(a.traffic,...b,-ax*scale,-h+rad,w,h);k.restore()
    }
  }
  const count=M.cars.length-3;
  function route(t,lane){
    const local=t+lane*180,ph=mod(local,360),round=Math.floor(local/360),plow=ph<39;
    // The last trip owns the six spare seconds before the next plow.
    const slot=plow?-1:Math.min(8,Math.floor((ph-39)/35)),sec=plow?ph:ph-39-slot*35;
    const seed=round*113+lane*37+slot*11+d*17,dir=lane?-1:1;
    let id=mod(slot+round+lane*2+d-5,count);
    const santa=!lane&&slot===6&&mod(round,3)===1;
    const delivery=!!lane&&slot===2,tree=!!lane&&slot===5&&mod(round,2)===1;
    if(plow)id=count+2;
    else if(santa)id=count+1;
    else if(delivery)id=[1,2,4,2,4,2,2,2,2][d];
    else if(tree)id=[2,2,4,4,2,1,2,1,2][d];
    else if(slot===4||slot===8)id=count;
    // Pick the opposing car at the start of this trip, never while crossing the screen.
    if(lane&&!plow&&!delivery&&!tree&&id<count){
      let other=route(round*360+39+slot*35-180+14,0);
      if(id===other.id)id=(id+1)%count
    }
    let team=d<2&&(plow||santa||(!d&&(id===1||id===2)));
    const b=M.cars[id],scale=lane?.88:1;
    let w=scale*(team?(plow?205:145):plow?235:id===count&&d>0?(d===4?218:286):santa?183:d===0?144:d===1?174:d===4&&id===2?207:d===6&&id===1?160:204),h=w*b[3]/b[2];
    if(M.motor&&id===0){w=M.motor[4]*80*scale;h=M.motor[5]*40*scale/.42}
    const travel=W+840;
    let progress,hold=false,brake=0,stopX=null;
    if(santa||tree||delivery){
     // Integrate a smooth speed ramp on either side of a full stop.
     stopX=tree?P[2]-w*.54-48:delivery?P[6]-w*.54-68:P[2]+239;
     const q=(420+(lane?W-stopX:stopX))/travel;
     const arrival=4.2+16*q,departure=arrival+9.2;
     function approach(u,duration){
      const ramp=3.6,left=duration-u;
      if(left>=ramp)return u/(duration-ramp/2);
      let z=sat(left/ramp);
      return 1-ramp*(z*z*z-.5*z*z*z*z)/(duration-ramp/2)
     }
     if(sec<arrival){progress=q*approach(sec,arrival);brake=smooth((sec-arrival+4)/1.4)}
     else if(sec<departure){progress=q;hold=true;brake=1}
     else{progress=1-(1-q)*approach(34-sec,34-departure);brake=1-smooth((sec-departure)/.8)}
     const x=lane?W+420-progress*travel:-420+progress*travel;
     return {x,y:lane?651:716,dir,scale,id,w,h,b,plow,team,distance:progress*travel,sec,hold,brake,santa,delivery,tree,round,ph,arrival,departure,stopX,slot}
    }
    let dur=plow?39:team?33.8:lane?29+rand(seed)*4:23+rand(seed)*4;
    let v=sec/dur;progress=v-(plow?.006:.018)*Math.sin(v*TAU);
    const x=-420+progress*travel,y=lane?651:716;
    return {x:lane?W-x:x,y,dir,scale,id,w,h,b,plow,team,distance:progress*travel,sec,hold,brake,santa,delivery,tree,round,ph,slot}
  }

  function vehicle(k,v,t,n){
   let {x,y,dir,scale,id,w,h,b,plow,team,distance,sec,hold,brake}=v;
   if(x<-340||x>W+340)return;
   k.save();k.translate(x,y);k.scale(dir,1);
   if(!team){
    let f=mod(t*.89,1);
    stamp(k,fog,-w*.45-f*42,-11-f*23,18+f*40,10+f*24,.41*Math.sin(Math.PI*f));
    stamp(k,gold,w*.65,3,w*.8,23,n*.75);
    stamp(k,red,-w*.53,3,58,10,n*brake*.5);
   }
   stamp(k,ink,0,2,w*1.2,21,.9);
   let sprite=a.traffic,rect=b,dx=-w/2,dy=-h,dw=w,dh=h,motor=M.motor&&id===0;
   if(motor){
    const [span,axle,r,track,len,hood]=M.motor;
    sprite=a.coach;rect=[0,n>.55?288:0,480,288];
    dw=span*40*scale;dh=dw*.6;dx=-dw*.5;dy=-dh+(.14-.075*track)*40*scale;
    w=len*80*scale;h=hood*40*scale/.42
   }else if(d===5&&id<3){
    const utility=id!==0,rows=utility?3:4,fh=utility?154:120;
    const f=Math.floor(mod(distance/(w*.457),1)*(utility?6:12));
    sprite=a[['coupe','estate','pickup'][id]+(n>.55?'Night':'Day')];
    rect=[(f%rows)*320,Math.floor(f/rows)*fh,320,fh];
    dw=w*1.1;dh=dw*fh/320;dx=-dw/2;dy=utility?-w*.492:-w*.397
   }
   function coach(){
    k.drawImage(sprite,...rect,dx,dy,dw,dh);
    if(motor){
     let [span,axle,r,track]=M.motor,px=40*scale;
     for(let a0 of [-axle,axle]){
      let xx=a0*px,yy=-r*px,rad=(r-.052)*px;
      k.save();k.translate(xx,yy);k.beginPath();k.arc(0,0,rad,0,TAU);k.clip();
      k.rotate(mod(distance/(px*r),TAU));k.drawImage(sprite,...rect,dx-xx,dy-yy,dw,dh);k.restore()
     }
    }else if(sprite===a.traffic)wheels(k,b,id,w,h,distance)
   }
   k.save();k.globalAlpha=.095+n*.07;k.scale(1,-.22);coach();k.restore();
   coach();
   if(team){
    let hx=w*.5+(plow?104:78)*scale,hh=103*scale;
    stamp(k,ink,hx,1,153,15,.7);
    k.strokeStyle='#362119';k.lineWidth=1.7;k.beginPath();k.moveTo(w*.25,-h*.61);k.quadraticCurveTo(w*.55,-32,hx+49*scale,-hh*.69);k.stroke();
    draw(k,a.horse,L.horse[hold?0:Math.floor(distance/(17*scale))%6],hx,0,hh)
   }else{
    stamp(k,white,w*.478,-h*.42,25,21,n*.93);
    stamp(k,red,-w*.477,-h*.39,20,18,.16+brake*.84);
    if(plow&&d>=4)stamp(k,gold,w*(d===4?.01:-.06),-h*.965,57,55,wave(t,.76))
   }
   if(plow){
    for(let i=0;i<14;i++){let u=mod(t*1.65+i*.079,1);stamp(k,fog,w*.47+u*27,-Math.sin(u*Math.PI)*(10+i*1.3),10+i,8+i,.84*(1-u))}
   }
   k.restore()
  }
  // The same blade position drives the moving snow edge and the truck.
  function road(k,v){
    let top=v.dir===1?672:614,cut=Math.max(0,Math.min(W,v.x+v.dir*v.w*.46));
    let age=smooth((v.ph-39)/311);
    function strip(x,w,depth){if(w<.1)return;k.save();k.globalAlpha=.05+.84*depth;k.drawImage(snow,x,0,w,58,x,top,w,58);k.restore()}
    if(v.plow){strip(0,cut,v.dir===1?0:1);strip(cut,W-cut,v.dir===1?1:0);stamp(k,fog,cut,top+27,39,62,.54)}
    else strip(0,W,age)
  }
  function events(t){
    let e={};
    for(let [name,period,span,offset] of [['choir',367,49,54],['tree',733,18,59],['child',251,55,31],['family',153,31,3],['shop',419,22,106],['sweep',193,24,9],['lights',557,28,176]]){
      let v=mod(t-offset,period);e[name]=v<span?v:-1
    }
    return e
  }
  function stage(k,t,n,E,far){
    // Behind the walkway, two independent shop groups converse, then leave.
    for(let j=0;j<2;j++){
     const period=119+j*28+d,phase=mod(t+27*j+d*7,period);
     let start=j?1190:181,dir=j?-1:1;
     if(phase>period-13)continue;
     let approach=smooth(phase/7),leave=smooth((phase-period+21)/8),alpha=smooth(phase/2)*(1-smooth((phase-period+16)/3));
     let x=start+dir*(approach-1-leave)*72;
     for(let m=0;m<2;m++){
      let xx=x+m*44,yy=544+1.25*Math.sin(2.4*t+j+m);
      let ht=m?(j?67:48):69;
      const parked=smooth((phase-6)/1.2)*(1-smooth((phase-period+21)/1.2));if(parked<1){
       shopper(k,m&&!j?3:j?2-m:0,xx,545,ht,leave>0?-dir:dir,(approach+leave)*72,t,alpha*(1-parked))
      }if(parked>0){
       let pose=[12,14,16,15][j*2+m];
       stamp(k,ink,xx,545,46,9,.48*parked);
       draw(k,a.promenade,M.people[pose],xx,546,ht+yy-544,m===1,parked);
       const q=mod(t*.23+m*.46+j,1);
       if(q<.21)stamp(k,fog,xx+(m?-1:1)*(7+q*73),yy-ht*.83-q*38,12+q*48,7+q*21,.35*Math.sin(q*15));
      }
     }
    }
    if(E.choir>=0){
     let v=E.choir,alpha=smooth(Math.min(v,49-v)/3);
     let lead=P[2]-46-76*(1-smooth(v/7))+38*smooth((v-43)/6);
     actor(k,2,P[2]+15,555,69+1.1*wave(t,2.4),false,alpha);
     let sing=smooth((v-4)/3)*(1-smooth((v-42)/2));
     rig(k,8,lead,558,65,t*.57,false,alpha*sing);
     shopper(k,0,lead,558,65,1,lead,t,alpha*(1-sing));
     for(let j=0;j<3;j++){let f=mod(t*.39+j*.31,1);stamp(k,fog,P[2]-10+j*24,508-f*18,18*f,14*f,.41*Math.sin(f*Math.PI)*alpha)}
    }
    if(E.family>=0){
      let v=E.family,f=smooth(v/6),out=smooth((v-24)/7),x=1374+249*(1-f+out),stop=f*(1-out);
      let look=smooth((v-4.7)/1.3)*(1-smooth((v-24)/1.3));
      actor(k,0,x,545,72,false,look);
      for(let i=0;i<3;i++)shopper(k,[0,3,2][i],x+(i-1)*26,547,i===1?44:69,out?1:-1,249*(f+out)+i*18,t,1-look);
      if(stop===1)stamp(k,gold,x,503,108,88,.068+.05*wave(t,2.8))
    }
    if(E.child>=0){
     let v=E.child,alpha=smooth(Math.min(v,55-v)/2);
     let build=smooth((v-14)/4),throwing=mod(v,6);
     rig(k,7,167,569,62,v*.5,true,alpha);
     actor(k,6,114,570,38+10*build,false,alpha*(1-build));actor(k,7,114,570,58+4*build,false,alpha*build);
     let stand=smooth((throwing-1.4)/1.4)*(1-smooth((throwing-4.5)/1.4));
     actor(k,4,68,570,36+7*stand,false,alpha*(1-stand));actor(k,5,68,570,48+3*stand,false,alpha*stand);
     let f=(throwing-3.05)/.84;
     if(f>=0&&f<1){stamp(k,ink,78+78*f,569,8,3,.46*alpha);stamp(k,white,78+78*f,531-34*Math.sin(Math.PI*f)+f*4,11,11,alpha)}
    }
    if(E.shop>=0){
     let v=E.shop,door=P[0];actor(k,11,door-21,544,84,false,smooth(Math.min(v,22-v)/2));
     if(v>5&&v<21){
       const turn=sat(v-5)-sat(v-19);
       k.save();k.translate(door,B-61);k.scale(Math.max(.04,Math.abs(Math.cos(turn*Math.PI))),1);
       k.globalAlpha=smooth(Math.min(v-5,21-v)*3);k.fillStyle='#163535';k.fillRect(-22,-8,44,16);k.fillStyle='#fff1c6';k.textAlign='center';k.font='bold 10px serif';k.fillText(turn<.5?'CLOSED':'OPEN',0,4);k.restore()
     }
    }else threshold(k,t,P[0]);
    if(E.lights>=0)rig(k,5,P[2]-62,546,72,t*.37,false,smooth(Math.min(E.lights,28-E.lights)/2));
    for(let lane=0;lane<2;lane++){
     const dir=lane?-1:1,pace=lane?39.6+d*.28:36.4+d*.34;
     const dist=t*pace+9*Math.sin(t*.23+d+lane),y=lane?568:555;
     for(let i=0;i<3;i++){
      let x=mod(157+dist*dir+[0,524,1160][i]+lane*475+51*d,1816)-140;
      const h=(lane?70:65)+[0,2,-2][i];
      if(i===0&&lane===1)shopper(k,3,x+35,y-1,45,dir,dist+8,t);
      if(i===1&&!lane)shopper(k,0,x-43,y-3,h-3,dir,dist+16,t);
      if(i===2)person(k,x,y,h,lane,dir,dist+7);
      else shopper(k,lane?(i?0:2):(i?1:2),x,y,h,dir,dist+i*12,t)
     }
    }
    if(E.sweep>=0){
     const v=E.sweep,f=mod(v*.39,1),x=1489-4*v,alpha=smooth(Math.min(v,24-v)/2);
     rig(k,4,x,574,74,v*.39,true,alpha);
     if(f>.48)for(let j=0;j<7;j++){
       let z=(f-.48)/.52;stamp(k,fog,x-14-(21+j*4)*z,568-(11+j*2)*Math.sin(z*Math.PI),8+6*z,8+3*z,.74*alpha*(1-z))
     }
    }
    if(far.hold&&(far.delivery||far.tree)){
      const v=far.sec-far.arrival,x=far.stopX+far.w*.54,alpha=smooth(Math.min(v,9.2-v)/.85);
      let f=smooth((v-1.45)/4.35),out=smooth((v-6.25)/2.85);
      const load=smooth((v-1)/.6),unload=smooth((v-5.5)/.7);
      actor(k,8,x,572,66,false,alpha*(1-load));
      rig(k,6,x+f*71,570-28*f,71-5*f,1.5*f,false,alpha*load*(1-unload));
      shopper(k,0,x+71*(1-out),542+28*out,65,-1,71*out,t,alpha*unload);
      if(far.tree)actor(k,3,x+51+71*f,572-26*f,43,false,alpha);
      else actor(k,10,x+34,572,33-13*load,false,alpha);
    }
  }

  function frame(k,t,n){
    let E=events(t),near=route(t,0),far=route(t,1);
    high(k,t,n,E);windowLife(k,t,n,E);
    road(k,near);road(k,far);
    let deposit=.2+.65*wave(t-119,477);
    for(let z=0;z<30;z++){let x=rand(z+82)*W;stamp(k,fog,x,575-rand(z)*3,74,7+9*deposit,deposit)}
    flakes(k,t,0);
    stage(k,t,n,E,far);lanterns(k,n);
    vehicle(k,far,t,n);flakes(k,t,1);vehicle(k,near,t,n);flakes(k,t,2)
  }
  return {base,frame,route,events,door:P}
 }
 return prepare
}
const paths=d=>['motion/pair'+d,'motion/family'+d,'common/cast',...(d===5?['1950s/estateDay','1950s/estateNight','1950s/pickupDay','1950s/pickupNight','1950s/coupeDay','1950s/coupeNight',]:[YR(d)+'/coach']),'common/winter','common/stories','common/horse',...['morning','evening','lantern','traffic','promenade','Dawn','Overcast','Gold','Twilight'].map(x=>YR(d)+'/'+x)];
root.MainStreet={build,paths,pin,YR};
})(typeof window==='undefined'?module.exports:window);

;
(function(){
'use strict';
const M=window.MainStreet,stage=document.getElementById('stage'),demo=!!document.querySelector('#review'),opt=new URLSearchParams(location.hash.slice(1));
const by=x=>document.getElementById(x),g=c=>{try{return window.gafScope(c)}catch{return undefined}},now=()=>g('now()')||Date.now();
const season=()=>{const [m,d]=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',month:'numeric',day:'numeric'}).format(new Date(now())).split('/').map(Number);return m===12||m===11&&d>=20||m===1&&d<=6};
function get(k){try{return localStorage.getItem(k)}catch{return null}}
function put(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{}}
const visible=opt.get('street'),key='gaf-street-decade';
if(!demo&&['on','off'].includes(visible))put('gaf-street-off',visible==='on'?null:1);
const eraIx=v=>{let j=Math.floor((parseInt(v)-1900)/10);return j>=0&&j<9?j:-1};
let fixed=eraIx(opt.get('decade')||(demo?'1950':get(key)));
if(!demo&&opt.has('decade'))put(key,fixed<0?null:M.YR(fixed));
let override=visible==='night'?1:visible==='day'?0:demo?1:-1;
const mk=(w,h)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c},prepare=M.build(mk),style=document.createElement('style');
style.textContent='.village{position:absolute;left:0;bottom:0;width:100%;height:100%;pointer-events:none;z-index:4}.video .village,body:not(.gst) .village{display:none}body.gst #stage #hkMen{z-index:5;transform-origin:50% 100%;transform:translate(var(--vx),var(--vy)) scale(var(--vs))}body.gst:not(.video) #stage .plaque,body.gst:not(.video) #stage .gclock,body.gst #stage .street-era{top:auto;bottom:calc(var(--u)*3.25)}body.gst:not(.video) #stage .plaque{transform:translateX(-50%)}body.gst:not(.video) #stage .gclock,body.gst #stage .street-era{transform:none}body.gst:not(.video) #stage .ticker{z-index:7;bottom:calc(var(--u)*.17)}';document.head.appendChild(style);
const still=mk(1536,864),motion=mk(1280,720),base=still.getContext('2d'),layer=motion.getContext('2d');
for(let c of [still,motion]){c.className='village';c.setAttribute('aria-hidden','true');stage.insertBefore(c,by('fz')||null)}
let prefetch=-1,cache=new Map(),loaded=-1,lastLevel='',requested=-1,scene=null,night=0,light='',at=demo?51:null,pause=matchMedia('(prefers-reduced-motion: reduce)').matches,start=now(),offset=demo?51:0,token=0,on=false,lastRender=-1,lastSecond=-1,frames=0,peak=0,paintMs=0,busy=0;
if(demo&&!pause)at=null;

const packs = new Map();
function loadPack(id){
 if(!packs.has(id)){
  const read=path=>fetch(path).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
  const original=read('vi-'+id+'.json?v=2');
  const edition=/^19/.test(id)?Promise.all([original,read('village-'+id+'.json?v=4')]).then(([actors,buildings])=>{
    if(Object.keys(buildings).length!==6)throw Error('Incomplete building lighting');
    return Object.assign(actors,buildings)
  }):original;
  let job=edition.catch(e=>{packs.delete(id);throw e});
  packs.set(id,job);
 }
 return packs.get(id);
}
let playingMusic={};
async function acquire(name){
 let bundle=await loadPack(name.split('/')[0]);if(!bundle[name])throw Error('Missing '+name);

 if(!cache.has(name))cache.set(name,new Promise((yes,no)=>{let im=new Image();im.onload=()=>yes(im);im.onerror=()=>{cache.delete(name);no(new Error('Could not load '+name))};im.src=bundle[name]}));return cache.get(name)
}
function decade(){return fixed<0?Math.floor(now()/3600000)%9:fixed}
function assets(d){return Promise.all(M.paths(d).map(async n=>[n.split('/')[1],await acquire(n)])).then(p=>Object.fromEntries(p))}
function info(){let nm=M.YR(loaded<0?decade():loaded),playlist=(window.MAIN_STREET_MUSIC||{})[nm]||{};return {nm,files:playingMusic.nm===nm?playingMusic.files:null,lens:playlist.lens||null}}
function place(){
 if(!scene)return;
 let m=by('hkMen');if(!m||!parseFloat(m.style.width))return;
 let sx=stage.clientWidth/1536,sy=stage.clientHeight/864,p=scene.door;
 m.style.setProperty('--vx',(sx*p[0]-parseFloat(m.style.left)-parseFloat(m.style.width)/2)+'px');
 m.style.setProperty('--vy',(sy*(532-p[1]+2)-parseFloat(m.style.top)-parseFloat(m.style.height))+'px');
 m.style.setProperty('--vs',String(105*sx/parseFloat(m.style.width)))
}
async function load(d){
 let seq=++token;requested=d;let t=performance.now();
 try{
 let a=await assets(d);if(seq!==token)return;
 let soundtrack=await loadPack(M.YR(d));if(seq!==token)return;
 const files=window.MAIN_STREET_MUSIC[M.YR(d)].files;
 const tracks=files.map(key=>soundtrack[key]);
 if(tracks.some(x=>!x))throw Error('Missing score');
 playingMusic={nm:M.YR(d),files:tracks};
 for(const key of packs.keys())if(key!=='motion'&&key!=='common'&&key!==M.YR(d))packs.delete(key);
 let next=prepare(d,a);loaded=d;scene=next;lastLevel='';lastRender=-1;
 for(let k of cache.keys())if(!M.paths(d).includes(k))cache.delete(k);
 if(demo){by('era').textContent=M.YR(d);by('year').value=d;by('yearName').textContent=M.YR(d);by('lightName').textContent=by('light').value;by('load').hidden=true;by('caption').textContent=descriptions[d];if(by('music').getAttribute('aria-pressed')==='true')syncSound()}
 window.dispatchEvent(new CustomEvent('gaf-decade',{detail:info()}));place();tick();window.villageLoadMs=performance.now()-t;
 }catch(err){requested=-1;if(demo)by('load').textContent=err.message;console.error(err)}
}
let descriptions=['Five-cent photoplays • Brass lamps and horse-drawn sleighs','The Rink • A winter evening at the lunch room','The Gold Rush • A silver airship in the window','A Christmas Carol • Radio sets and the soda fountain','It’s a Wonderful Life • A toy railroad at J.C. Penney','White Christmas • A nickel for the jukebox','Babes in Toyland • The Space Age on Main Street','Scrooge • Stereo sets and amber glass','A Christmas Story • The home computer arrives'];
const audio=demo?new Audio():null;
function syncSound(){
 if(!demo||loaded<0)return;
 const e=info();if(!e.files)return;
 const ms=(now()/1000)%(e.lens[0]+e.lens[1]),i=ms>=e.lens[0]?1:0,url=e.files[i];
 audio.src=(window.MAIN_STREET_PACK||{})[url]||url;audio.volume=.42;audio.currentTime=ms-(i?e.lens[0]:0);
 audio.play().catch(()=>{by('music').textContent='Play carols';by('music').setAttribute('aria-pressed','false')})
}
function seconds(){return at!==null?at:demo?offset+(now()-start)/1000:now()/1000}
function tick(){
 let stamp=now(),sec=Math.floor(stamp/1000);
 if(sec!==lastSecond){
  lastSecond=sec;on=demo||(['day','night','show'].includes(visible)||get('gaf-street-off')!=='1'&&season());
  document.body.classList.toggle('gst',on);
  if(!on)return;
  if(requested!==decade())load(decade());
  if(scene&&fixed<0&&stamp%3600000>3570000&&requested===loaded&&prefetch!==loaded){
    prefetch=loaded;assets((loaded+1)%9).catch(()=>{prefetch=-1});
  }
  place();
  if(demo)by('clock').textContent=new Date(stamp).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:'America/New_York'})+' ET'
 }
 if(!on||!scene||document.hidden||document.body.classList.contains('video'))return;
 let n=override<0?Number(g('EVE')||0):override;
 night=Math.round(Math.max(0,Math.min(1,n))*48)/48;
 let level=night+'/'+light;
 if(lastLevel!==level){base.clearRect(0,0,1536,864);scene.base(base,night,demo,light||(!demo&&g('eveAt(now()+60000)<EVE')?'Sunrise':''));lastLevel=level;lastRender=-1}
 let t=pause&&at===null?51:seconds(),id=Math.floor(t*10);
 if(id===lastRender)return;
 lastRender=id;
 let p=performance.now();layer.setTransform(motion.width/1536,0,0,motion.height/864,0,0);layer.clearRect(0,0,1536,864);scene.frame(layer,id/10,night);
 let cost=performance.now()-p;frames++;paintMs+=cost;peak=Math.max(peak,cost);
 if(cost>72&&motion.width>960)busy++;else busy=Math.max(0,busy-.1);
 if(busy>8){motion.width=960;motion.height=540;busy=0}
}
function setEra(v){fixed=eraIx(v);lastSecond=-1;light='';if(demo){by('light').value='Night';override=1}tick();return M.YR(decade())}
function setLight(v){light='';override=v;lastLevel='';tick()}
function seek(t){if(t===null){start=now();offset=at===null?offset:at;at=null;pause=false}else at=t;lastRender=-1;tick()}
window.gafStreet={scene:()=>scene,era:()=>on?info():null,decade:setEra,night:setLight,at:seek,metrics:()=>({frames,mean:paintMs/frames,peak,loaded,width:motion.width,level:lastLevel,clock:lastRender})};
if(demo){
 audio.onended=syncSound;
 by('music').onclick=()=>{if(audio.paused){by('music').setAttribute('aria-pressed','true');by('music').textContent='Mute';syncSound()}else{audio.pause();by('music').textContent='Play carols';by('music').setAttribute('aria-pressed','false')}};
 for(let i=0;i<9;i++)by('year').add(new Option(M.YR(i),i));
 by('year').onchange=e=>setEra(M.YR(+e.target.value));
 by('light').onchange=e=>{light=e.target.value;by('lightName').textContent=light;override={Dawn:.46,Day:0,Overcast:.25,Gold:.45,Twilight:.8,Night:1}[light];lastLevel='';tick()};
 by('action').onchange=e=>{if(!e.target.value)return;seek(+e.target.value);seek(null);by('hold').textContent='Pause';e.target.value=''};
 by('hold').onclick=()=>{if(at!==null||pause){seek(null);by('hold').textContent='Pause'}else{seek(seconds());by('hold').textContent='Play'}};
 by('hold').textContent=pause?'Play':'Pause';
 by('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen?.();
}
if(opt.has('streetLite')){motion.width=960;motion.height=540}
// Schedule against the shared clock. Dropped frames skip forward without accumulating drift.
function nextFrame(){
 try{tick()}finally{
  let delay=document.hidden?900:!on?500:at!==null||pause?225:Math.max(8,102-((seconds()*1000)%100));
  timer=setTimeout(nextFrame,delay)
 }
}
let timer;
window.addEventListener('resize',place);
document.addEventListener('visibilitychange',()=>{clearTimeout(timer);lastRender=-1;lastSecond=-1;nextFrame()});
nextFrame()
})();

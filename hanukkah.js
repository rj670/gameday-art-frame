/* Hanukkah (Dec 12 2026, Rj: "we should play homage to hannuka somehow").
   During the eight nights of Hanukkah:
   - a silver hanukkiah (the nine-branched Hanukkah menorah; redrawn Dec 12 2026 with burning, flickering candles) stands on the bottom rail of the frame, left of the plaque. Each evening
     one more candle is added and lit: the candles stand from the right, the newest is lit first, and the shamash (the helper candle,
     raised in the middle) is always lit with them. A new night begins at local sunset, as the Jewish day does; on Friday it is lit a
     little before sunset (before Shabbat begins) and on Saturday after nightfall (after Shabbat ends). It stays lit until the holiday
     ends at nightfall after the eighth day, then stays up with all eight lit through New Year's Day. On the silver frame it turns to brass so it still stands out.
   - the plaque takes turns with "HAPPY HANUKKAH" and the night, alongside the Christmas countdown (never over a live game)
   - paintings by Jewish painters join the rotation: Levitan's March (art1102) and Camille Pissarro's three winter scenes already in the set
   Dates (first candle, evening), from hebcal.com: 2026 Dec 4, 2027 Dec 24, 2028 Dec 12, 2029 Dec 1, 2030 Dec 20, 2031 Dec 9, 2032 Nov 27.
   Sunset comes from the page's own sun times for the frame's place (North Carolina unless #lat=..&lon=.. was set).
   Test on a computer: #hanukkah=5 shows the fifth night now (1 to 8), #hanukkah=off hides it on this TV (not kept). #set=hk shows the set. */
(function(){
function hk(){
"use strict";
if(typeof ART==="undefined"||typeof ALL==="undefined"||typeof now!=="function"||typeof sunTimes!=="function")return;
var MIN=6e4;
var FIRST=[[2026,11,4],[2027,11,24],[2028,11,12],[2029,11,1],[2030,11,20],[2031,11,9],[2032,10,27]];
var NAMES=["FIRST","SECOND","THIRD","FOURTH","FIFTH","SIXTH","SEVENTH","EIGHTH"];

/* the paintings */
var NEW=[{n:1102,title:"March",by:"I. Levitan, 1895",set:"hk",snow:.3}];
NEW.forEach(function(a){if(ALL.some(function(b){return b.n===a.n;}))return;a.src="art"+a.n+".jpg";a.alt=a.title+", "+a.by;ALL.push(a);});
var HKN=[1102,29,53,30];

/* the test hash */
var FORCE=0,OFF=false;
function readHash(){var m=String(location.hash||"").match(/hanukkah=(\d|off)/i);OFF=!!(m&&/off/i.test(m[1]));FORCE=m&&!OFF?Math.max(1,Math.min(8,+m[1])):0;}
readHash();

/* when each night is lit, and when the holiday ends; worked out once a minute */
function noon(y,m,d){return new Date(y,m,d,12).getTime();}
function lightAt(y,m,d){var t=noon(y,m,d),s=sunTimes(t).set,w=new Date(t).getDay();return w===5?s-18*MIN:w===6?s+42*MIN:s;}
var cache={at:-1e15,v:null};
function state(t){if(FORCE)return {n:FORCE,night:true,on:true};if(OFF)return {n:0,on:false};
  if(Math.abs(t-cache.at)<MIN&&cache.v)return cache.v;var v={n:0,on:false};
  for(var i=0;i<FIRST.length;i++){var F=FIRST[i],end=sunTimes(noon(F[0],F[1],F[2]+8)).set+42*MIN;if(t>=end||t<noon(F[0],F[1],F[2])-864e5)continue;
    for(var k=7;k>=0;k--){if(t>=lightAt(F[0],F[1],F[2]+k)){var s=sunTimes(t);v={n:k+1,on:true,night:t>=s.set-20*MIN||t<s.rise};break;}}
    break;}
  cache={at:t,v:v};return v;}
/* the hanukkiah alone stays up after Hanukkah through the end of New Year's Day (New York time), all eight and the shamash lit,
   burning down and relighting (Dec 12 2026, Rj: "leave the menorah on through the holiday season. So we'll just have all eight lit
   and have it go down and relight"). The plaque line and the Hanukkah paintings still end with the holiday. */
var mcache={at:-1e15,v:null};
function menState(t){var s=state(t);if(s.on||FORCE||OFF)return s;
  if(Math.abs(t-mcache.at)<MIN&&mcache.v)return mcache.v;var v={n:0,on:false};
  for(var i=0;i<FIRST.length;i++){var F=FIRST[i],hEnd=sunTimes(noon(F[0],F[1],F[2]+8)).set+42*MIN,sEnd=Date.UTC(F[0]+1,0,2,5);   /* Jan 2, 00:00 EST */
    if(t>=hEnd&&t<sEnd){v={n:8,on:true,night:true,season:true};break;}}
  mcache={at:t,v:v};return v;}

/* season: the Hanukkah paintings join whatever set is up (Christmas, New Year's), one after every four paintings */
var S1=seasonOf;seasonOf=function(d){var s=S1(d);if(s!=="nye"&&s.indexOf("hk-")!==0&&state(d.getTime()).on)return "hk-"+s;return s;};
var L1=setList;setList=function(k){k=String(k);if(k.indexOf("hk-")!==0)return L1(k);
  var base=L1(k.slice(3)),hl=[];HKN.forEach(function(n){ALL.forEach(function(a){if(a.n===n)hl.push(a);});});if(!hl.length)return base;
  base=base.filter(function(a){return hl.indexOf(a)<0;});var out=[],j=0;
  base.forEach(function(a,i){out.push(a);if(i%4===3)out.push(hl[(j++)%hl.length]);});return out;};
if(/set=hk\b/i.test(String(location.hash||""))){SET_FORCED="hk-xmas";SEASON="hk-xmas";ART=setList(SEASON);artIx=-1;}

/* plaque: every other turn of the holiday line */
function gameOn(){try{return pick(Date.now()).some(function(g){return g.mode==="in"||g.mode==="now";});}catch(e){return false;}}
var C1=countdown;countdown=function(t){var s=state(now()),base=C1(t);if(!s.on)return base;
  if(!base||Math.floor(now()/30000)%2===0)return "<span>HAPPY HANUKKAH</span>"+DOT+"<span>"+NAMES[s.n-1]+(s.night?" NIGHT":" DAY")+"</span>";
  return base;};

/* ---- the hanukkiah (redrawn Dec 12 2026, Rj: "looks cheap", "the candles aren't flickering", "the candles should go down and then restart") ----
   A cast silver hanukkiah (brass on the silver frame) with four pairs of curved arms, a raised shamash, knopped stem and domed foot,
   shaded like polished metal and drawn once per size. Wax candles (blue and white, the shamash ivory) with melted tops and drips.
   The flames move on smooth random noise, each its own way, with now and then a soft draught that bends them all together;
   a warm glow plays on the metal. The candles burn down slowly, each at its own pace, gutter out with a wisp of smoke, and after a
   short pause new candles go in and are lit again, the shamash first, then the newest candle (the left one) on to the right.
   One cycle is 15 minutes on the shared clock, so both TVs burn alike. With #fx=off or reduced motion the flames hold still.
   Cost: one small canvas (about 11 x 7.6 stage-hundredths); the metal and candles are a still picture repainted only when a candle
   has burned down by a pixel; each effect frame draws the still and, per flame, three small pictures. */
var stageEl=document.getElementById("stage"),fc=document.getElementById("fc"),mc=null,mx=null,GEO=null,shown=false;
function build(){if(mc)return;mc=document.createElement("canvas");mc.id="hkMen";mc.setAttribute("aria-hidden","true");
  var st=document.createElement("style");st.textContent="#hkMen{position:absolute;pointer-events:none;z-index:4;opacity:0;transition:opacity 4s ease}#hkMen.on{opacity:1}body.video #hkMen{display:none}";
  document.head.appendChild(st);stageEl.insertBefore(mc,fc);mx=mc.getContext("2d");place();}
/* size and place: 11 stage-hundredths wide and one frame-rail tall, standing on the bottom rail, its centre 30 hundredths left of the plaque's centre */
function place(){if(!mc)return;var W=stageEl.clientWidth,H=stageEl.clientHeight;if(!(W>0))return;
  var u=Math.min(W,H*16/9)/100,f=u*7.6,w=u*11,h=f,key=W+"x"+H;if(GEO&&GEO.key===key)return;
  var d=Math.min(2,window.devicePixelRatio||1),pw=Math.round(w*d),ph=Math.round(h*d);
  var pad=Math.round(ph*.2);GEO={key:key,w:pw,h:ph,pad:pad};BODY={};still=null;   /* pad: room above for the shamash flame */
  mc.width=pw;mc.height=ph+pad;var s=mc.style;s.width=w+"px";s.height=(h*(ph+pad)/ph)+"px";s.left=(W/2-u*30-w/2)+"px";s.top=(H-f*.05-h*(ph+pad)/ph)+"px";}
window.addEventListener("resize",function(){GEO=null;setTimeout(place,60);});

/* layout in the canvas, as fractions of its width (x) and height (y) */
var ARM=[.075,.165,.255,.345];                        /* arm reach from the stem, innermost first */
function cupX(i){return i<4?.5-ARM[3-i]:.5+ARM[i-4];}   /* i 0..7, left to right as seen */
var CUP_Y=.50,SH_Y=.355,ARC_Y=.535,ARC_RY=.68,CH=.22,CW=.026;
var PAL={silver:{hi:"#ffffff",lt:"#e4e8ee",md:"#a8b0ba",dk:"#5b636d",xd:"#22272d",ol:"rgba(12,14,18,.6)"},
         brass:{hi:"#fff6d6",lt:"#f1d27f",md:"#c49638",dk:"#7a5418",xd:"#352306",ol:"rgba(30,18,4,.6)"}};
var BODY={};
function body(metal){var key=metal+GEO.w;if(BODY[key])return BODY[key];var w=GEO.w,h=GEO.h,c=document.createElement("canvas");c.width=w;c.height=h;var k=c.getContext("2d"),P=PAL[metal];
  k.lineJoin="round";k.lineCap="round";var lw=Math.max(1,w*.004);
  function cyl(x0,x1){var g=k.createLinearGradient(x0*w,0,x1*w,0);g.addColorStop(0,P.dk);g.addColorStop(.16,P.md);g.addColorStop(.36,P.hi);g.addColorStop(.52,P.lt);g.addColorStop(.78,P.md);g.addColorStop(1,P.xd);return g;}
  function ball(x,y,rx,ry){var g=k.createRadialGradient((x-rx*.35)*w,(y-ry*.45)*h,0,x*w,y*h,rx*w*1.1);g.addColorStop(0,P.hi);g.addColorStop(.3,P.lt);g.addColorStop(.7,P.md);g.addColorStop(1,P.dk);
    k.fillStyle=g;k.beginPath();k.ellipse(x*w,y*h,rx*w,ry*h,0,0,6.2832);k.fill();k.strokeStyle=P.ol;k.lineWidth=lw*.8;k.stroke();}
  /* shadow on the rail */
  var sh=k.createRadialGradient(w*.5,h*.965,0,w*.5,h*.965,w*.26);sh.addColorStop(0,"rgba(0,0,0,.55)");sh.addColorStop(1,"rgba(0,0,0,0)");
  k.save();k.translate(0,h*.965);k.scale(1,.18);k.translate(0,-h*.965);k.fillStyle=sh;k.fillRect(0,h*.6,w,h*.8);k.restore();
  /* arms: four nested half-ellipses hanging from the cup line to the stem, each a polished tube with a bead at its lowest point */
  for(var a=3;a>=0;a--){var rx=ARM[a]*w,ry=ARM[a]*w*ARC_RY,cy=ARC_Y*h,t=Math.max(2,w*.017);
    function arc(dy){k.beginPath();k.ellipse(w*.5,cy+dy,rx,ry,0,0,3.1416,false);}
    k.strokeStyle=P.ol;k.lineWidth=t*1.5;arc(0);k.stroke();
    k.strokeStyle=P.dk;k.lineWidth=t*1.15;arc(t*.08);k.stroke();
    k.strokeStyle=P.md;k.lineWidth=t*.85;arc(0);k.stroke();
    k.strokeStyle=P.lt;k.lineWidth=t*.42;arc(-t*.18);k.stroke();
    k.globalAlpha=.85;k.strokeStyle=P.hi;k.lineWidth=t*.16;arc(-t*.3);k.stroke();k.globalAlpha=1;}
  /* stem: a slim baluster from the shamash down to the foot */
  var sx0=.482,sx1=.518;k.fillStyle=cyl(sx0,sx1);k.strokeStyle=P.ol;k.lineWidth=lw;
  k.beginPath();k.moveTo(w*sx0,h*(SH_Y+.05));k.lineTo(w*sx1,h*(SH_Y+.05));k.lineTo(w*(sx1+.004),h*.87);k.lineTo(w*(sx0-.004),h*.87);k.closePath();k.fill();k.stroke();
  /* foot: a domed, stepped base with a beaded plinth */
  k.fillStyle=cyl(.30,.70);k.beginPath();k.moveTo(w*.31,h*.95);k.bezierCurveTo(w*.34,h*.90,w*.43,h*.89,w*.465,h*.845);k.lineTo(w*.535,h*.845);k.bezierCurveTo(w*.57,h*.89,w*.66,h*.90,w*.69,h*.95);k.closePath();k.fill();k.stroke();
  var pg=k.createLinearGradient(0,h*.935,0,h*.975);pg.addColorStop(0,P.lt);pg.addColorStop(.45,P.md);pg.addColorStop(1,P.xd);
  k.fillStyle=pg;k.beginPath();k.ellipse(w*.5,h*.952,w*.205,h*.022,0,0,6.2832);k.fill();k.stroke();
  k.fillStyle=cyl(.29,.71);k.fillRect(w*.295,h*.952,w*.41,h*.016);k.strokeRect(w*.295,h*.952,w*.41,h*.016);
  for(var b=0;b<15;b++){var bx=.315+b*.0264;ball(bx,.946,.0065,.0085);}
  ball(.5,.875,.05,.022);                               /* collar where stem meets foot */
  /* knops on the stem, the lower ones where the arms meet it */
  ball(.5,ARC_Y+ARM[3]*ARC_RY*w/h,.034,.026);ball(.5,ARC_Y+ARM[2]*ARC_RY*w/h,.03,.023);ball(.5,ARC_Y+ARM[1]*ARC_RY*w/h,.027,.021);ball(.5,ARC_Y+ARM[0]*ARC_RY*w/h,.025,.02);
  /* sockets and drip pans: a tulip socket under each pan */
  function cup(x,y,big){var s=big?1.15:1,top=y+.012,bot=(big?y+.07:ARC_Y+.008),rt=.018*s,rb=.008*s;
    k.fillStyle=cyl(x-rt,x+rt);k.strokeStyle=P.ol;k.lineWidth=lw*.8;k.beginPath();k.moveTo(w*(x-rt),h*top);k.bezierCurveTo(w*(x-rt),h*(top+.03),w*(x-rb),h*(bot-.02),w*(x-rb),h*bot);
    k.lineTo(w*(x+rb),h*bot);k.bezierCurveTo(w*(x+rb),h*(bot-.02),w*(x+rt),h*(top+.03),w*(x+rt),h*top);k.closePath();k.fill();k.stroke();
    ball(x,bot,.011*s,.011);
    var g=k.createLinearGradient(0,h*(y-.012),0,h*(y+.014));g.addColorStop(0,P.hi);g.addColorStop(.4,P.lt);g.addColorStop(.7,P.md);g.addColorStop(1,P.dk);
    k.fillStyle=g;k.beginPath();k.ellipse(w*x,h*y,w*.033*s,h*.013,0,0,6.2832);k.fill();k.stroke();
    k.globalAlpha=.7;k.strokeStyle=P.hi;k.lineWidth=lw*.7;k.beginPath();k.ellipse(w*x,h*(y-.003),w*.026*s,h*.007,0,3.4,6.0);k.stroke();k.globalAlpha=1;}
  for(var i=0;i<8;i++)cup(cupX(i),CUP_Y,false);cup(.5,SH_Y,true);
  BODY[key]=c;return c;}

/* candles */
var WAX={b:["#16305f","#3561b5","#8db0ee","#4271c6","#132a55"],w:["#b4ae9f","#e9e4d6","#fffdf6","#e2dccd","#9d9788"],s:["#ae9a69","#e6d4a1","#fff7df","#dfcb93","#93814f"]};
function waxGrad(k,x0,x1,C){var g=k.createLinearGradient(x0,0,x1,0);g.addColorStop(0,C[4]);g.addColorStop(.2,C[0]);g.addColorStop(.42,C[2]);g.addColorStop(.6,C[1]);g.addColorStop(.85,C[3]);g.addColorStop(1,C[4]);return g;}
function candle(k,c){var w=GEO.w,h=GEO.h,cw=w*CW*(c.sh?1.15:1),full=h*CH*(c.sh?1.08:1),ch=full*c.rem,x=w*c.x,y0=h*c.y,top=y0-ch,C=WAX[c.col],rn=c.rnd;
  /* wax pooled on the drip pan, more as it burns */
  var pool=1-c.rem;if(pool>.05){k.fillStyle=C[1];k.globalAlpha=.9;k.beginPath();k.ellipse(x+cw*(rn[3]-.5)*.6,y0-h*.002,cw*(.6+.5*pool),h*(.004+.006*pool),0,0,6.2832);k.fill();k.globalAlpha=1;}
  k.fillStyle=waxGrad(k,x-cw/2,x+cw/2,C);k.fillRect(x-cw/2,top,cw,ch);
  k.strokeStyle="rgba(20,15,10,.28)";k.lineWidth=Math.max(.5,w*.0015);k.strokeRect(x-cw/2,top,cw,ch);
  /* the melted top: a shallow cup, lit through from the flame side */
  k.fillStyle=C[2];k.beginPath();k.ellipse(x,top,cw/2,cw*.2,0,0,6.2832);k.fill();
  k.fillStyle=C[0];k.globalAlpha=.55;k.beginPath();k.ellipse(x,top+cw*.03,cw*.32,cw*.11,0,0,6.2832);k.fill();k.globalAlpha=1;
  /* drips running down the side, longer as it burns */
  for(var d=0;d<2;d++){var dx=x+cw*(d?(.18+.2*rn[1]):(-.38+.2*rn[0])),len=Math.min(ch*.8,(h*.012+h*.07*rn[2+d])*(.25+(1-c.rem)*1.6)),dw=Math.max(1,cw*.2);
    k.strokeStyle=C[1];k.lineWidth=dw;k.lineCap="round";k.beginPath();k.moveTo(dx,top+cw*.05);k.lineTo(dx,top+len);k.stroke();
    k.strokeStyle=C[2];k.globalAlpha=.7;k.lineWidth=dw*.4;k.beginPath();k.moveTo(dx-dw*.15,top+cw*.08);k.lineTo(dx-dw*.15,top+len*.9);k.stroke();k.globalAlpha=1;}
  /* the wick, charred and a little bent */
  k.strokeStyle="#1d150d";k.lineWidth=Math.max(.8,w*.0028);k.lineCap="round";k.beginPath();k.moveTo(x,top);k.quadraticCurveTo(x+cw*.05,top-h*.012,x+cw*.15,top-h*.02);k.stroke();}

/* the flame picture, drawn once: blue at the root, a white-gold heart, gold body, soft orange edge */
function flameSprite(){var W=64,H=160,c=document.createElement("canvas");c.width=W;c.height=H;var k=c.getContext("2d");
  function drop(cx,tip,bot,half){k.beginPath();k.moveTo(cx,tip);k.bezierCurveTo(cx+half*.55,tip+(bot-tip)*.35,cx+half*1.05,bot-(bot-tip)*.28,cx+half*.9,bot-(bot-tip)*.12);
    k.bezierCurveTo(cx+half*.7,bot+2,cx-half*.7,bot+2,cx-half*.9,bot-(bot-tip)*.12);k.bezierCurveTo(cx-half*1.05,bot-(bot-tip)*.28,cx-half*.55,tip+(bot-tip)*.35,cx,tip);k.closePath();}
  var g=k.createRadialGradient(32,122,2,32,104,92);g.addColorStop(0,"rgba(255,251,232,1)");g.addColorStop(.22,"rgba(255,234,160,1)");g.addColorStop(.48,"rgba(255,186,72,.95)");g.addColorStop(.75,"rgba(238,112,28,.55)");g.addColorStop(1,"rgba(200,60,10,0)");
  k.fillStyle=g;drop(32,2,156,27);k.fill();
  var g2=k.createRadialGradient(32,128,1,32,116,40);g2.addColorStop(0,"rgba(255,255,250,.95)");g2.addColorStop(.6,"rgba(255,248,210,.7)");g2.addColorStop(1,"rgba(255,240,190,0)");
  k.fillStyle=g2;drop(32,52,150,15);k.fill();
  k.globalCompositeOperation="source-atop";var gb=k.createLinearGradient(0,124,0,158);gb.addColorStop(0,"rgba(80,130,255,0)");gb.addColorStop(1,"rgba(80,130,255,.6)");k.fillStyle=gb;k.fillRect(0,120,W,40);
  k.fillStyle="rgba(70,35,12,.35)";k.beginPath();k.ellipse(32,146,5,8,0,0,6.2832);k.fill();
  return c;}
var SPG=(function(){var c=document.createElement("canvas");c.width=c.height=64;var k=c.getContext("2d"),g=k.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,"rgba(255,205,120,.9)");g.addColorStop(.35,"rgba(255,170,70,.38)");g.addColorStop(1,"rgba(255,150,50,0)");k.fillStyle=g;k.fillRect(0,0,64,64);return c;})();
var SMK=(function(){var c=document.createElement("canvas");c.width=c.height=32;var k=c.getContext("2d"),g=k.createRadialGradient(16,16,0,16,16,16);
  g.addColorStop(0,"rgba(200,200,205,.55)");g.addColorStop(1,"rgba(200,200,205,0)");k.fillStyle=g;k.fillRect(0,0,32,32);return c;})();
var FL=null;

/* smooth random noise, -1..1 */
function hsh(s,i){var x=Math.sin(i*127.1+s*311.7)*43758.5453;return (x-Math.floor(x))*2-1;}
function vn(s,t){var i=Math.floor(t),f=t-i,u=f*f*(3-2*f);return hsh(s,i)+(hsh(s,i+1)-hsh(s,i))*u;}
function rnd4(seed){var r=[],s=seed;for(var i=0;i<4;i++){s=(s*9301+49297)%233280;r.push(s/233280);}return r;}

/* the burn: a 15-minute cycle on the shared clock. Lit at 1 s (shamash) and from 3 s (one candle every 1.3 s); each burns almost the
   whole cycle down to a stub and gutters out in the last half minute or so, then all relight within 15 s (Dec 12: Rj saw "the menorah
   went out"; the first version let candles go out from about 11 minutes on, so a quarter of the time some stood dark).
   Use the same phase on every display, including during startup. */
var BURN=900;
function burn(n){var T=(typeof fsNow==="function"?fsNow():now())-EPOCH;
  var cyc=Math.floor(T/(BURN*1000)),tc=(T-cyc*BURN*1000)/1000,out=[];
  var list=[{x:.5,y:SH_Y,col:"s",sh:true,at:1,pos:9}];for(var j=0;j<n;j++){var i=8-n+j;list.push({x:cupX(i),y:CUP_Y,col:i%2?"w":"b",sh:false,at:3+1.3*j,pos:i});}
  list.forEach(function(c){var r=rnd4(cyc*97+c.pos*13+7),dur=(BURN-c.at-8)*(c.sh?.995:(.975+.02*r[0]));c.rnd=r;
    var b=Math.max(0,Math.min(1,(tc-c.at)/dur));c.rem=1-.86*b;
    var on=tc>=c.at&&tc<c.at+dur,since=tc-c.at,left=c.at+dur-tc;
    c.lit=on?Math.min(1,since/.9)*Math.min(1,left/2.5):0;c.gutter=on&&left<6?1-left/6:0;c.outFor=on||tc<c.at?-1:tc-(c.at+dur);out.push(c);});
  out.phase=tc;return out;}

function metal(){try{return rmStyle()==="silver"?"brass":"silver";}catch(e){return "silver";}}
var lastMetal="",still=null,lastKey="";
function paintStill(cs){var w=GEO.w,h=GEO.h;if(!still)still=document.createElement("canvas");still.width=w;still.height=h;var k=still.getContext("2d");
  k.clearRect(0,0,w,h);k.drawImage(body(lastMetal),0,0);cs.forEach(function(c){candle(k,c);});}
function calm(){return (typeof FX_OFF!=="undefined"&&FX_OFF)||(typeof window.matchMedia==="function"&&window.matchMedia("(prefers-reduced-motion:reduce)").matches);}
// Two roof attendants share the wick schedule. Draw only around the relight.
// Left attends the shamash and left bank, right attends the right bank.
function roofCrew(k,cs,w,h){
  var time=cs.phase,end=cs[cs.length-1].at+2;
  if(time>BURN-3)time-=BURN;
  if(!document.body.classList.contains("gst"))return;
  function limit(v){return Math.max(0,Math.min(1,v));}
  function line(x,y,X,Y,color,width){
    k.strokeStyle=color;k.lineWidth=width;k.beginPath();k.moveTo(x,y);k.lineTo(X,Y);k.stroke();
  }
  k.fillStyle="#344242";k.fillRect(0,h*.975,w,h*.025);k.fillStyle="#d8b582";k.fillRect(0,h*.965,w,h*.011);
  if(time>end+2||calm())return;
  for(var side=0;side<2;side++){
    var dir=side?-1:1, progress=limit((time+3)/2)-limit((time-end)/2);
    if(progress<=0)continue;
    var x=side?1.05-.13*progress:-.05+.13*progress;
    var reach=0,tx=x+dir*.064,ty=.48;
    for(var j=0;j<cs.length;j++){
      var c=cs[j];if((c.x>.5)!==!!side)continue;
      var a=limit((time-c.at+1.1)/.98)*limit((c.at+1.1-time)/.82);
      if(!a)continue;
      var weight=a/(a+reach);
      tx+=(c.x-tx)*weight;ty+=(c.y-CH*(c.sh?1.08:1)-.02-ty)*weight;
      reach+=a;
    }
    var lift=limit(reach);
    tx=(x+dir*.064)*(1-lift)+tx*lift;ty=.48*(1-lift)+ty*lift;
    var coat=side?"#8d2922":"#163e51", step=progress<1?Math.sin(time*9)*.04:0;
    k.save();k.globalAlpha=limit(progress*2);k.scale(w/200,h/138);k.translate(x*200,133);k.scale(dir,1);
    k.lineCap="round";
    line(-3,-14,-4+step*100,0,"#151927",5);line(3,-14,4-step*100,0,"#151927",5);
    line(-4+step*100,0,-1+step*100,0,"#090f17",4);line(4-step*100,0,7-step*100,0,"#090f17",4);
    k.fillStyle=coat;k.strokeStyle="#101926";k.lineWidth=1;
    k.beginPath();k.moveTo(-5,-37);k.lineTo(5,-37);k.lineTo(8,-11);k.lineTo(-8,-11);k.closePath();k.fill();k.stroke();
    k.fillStyle="#efb687";k.beginPath();k.arc(1,-42,5,0,6.29);k.fill();
    k.fillStyle="#141b26";k.fillRect(-5,-51,10,8);k.fillRect(-7,-45,15,2);
    line(-4,-36,5,-35,"#e6b356",2.5);
    var X=(tx-x)*200*dir,Y=ty*138-133,hand=-28-8*lift;
    line(9,hand+3,X,Y,"#251b16",2.5);line(9,hand+3,X,Y,"#efbd78",1.1);
    line(-3,-31,2,-24,coat,5);line(2,-24,10,hand,coat,5);line(10,hand,12,hand-2,"#352222",4);
    k.drawImage(SPG,X-11,Y-12,22,22);k.drawImage(FL,X-2,Y-8,4,9);
    k.restore();
  }
}

function drawMen(t){var s=menState(now());
  if(!s.on){if(shown){shown=false;mc.classList.remove("on");}return;}
  build();place();if(!GEO)return;
  if(!shown){shown=true;mc.classList.add("on");}
  var cs=burn(s.n),m=metal(),w=GEO.w,h=GEO.h,key=m+w+"|"+cs.map(function(c){return Math.round(c.rem*h*CH*2);}).join(",");
  if(key!==lastKey||!still){lastKey=key;lastMetal=m;paintStill(cs);}
  if(!FL)FL=flameSprite();
  var k=mx,lit=.55+.45*(typeof EVE==="number"?EVE:1),amp=calm()?0:1;k.clearRect(0,0,w,h+GEO.pad);k.save();k.translate(0,GEO.pad);k.drawImage(still,0,0);
  /* a draught now and then bends every flame the same way */
  var gust=amp*Math.max(0,vn(991,t*.11)-.45)*1.8,gdir=vn(992,t*.05)>0?1:-1,glow=0,nl=0;
  k.globalCompositeOperation="lighter";
  cs.forEach(function(c,j){var cw=w*CW*(c.sh?1.15:1),full=h*CH*(c.sh?1.08:1),x=w*c.x,top=h*c.y-full*c.rem,wx=x+cw*.15,wy=top-h*.02;
    if(c.outFor>=0&&c.outFor<5){var e=1-c.outFor/5;k.globalAlpha=.8*e*e;var er=w*.006;k.drawImage(SPG,wx-er,wy-er,er*2,er*2);   /* the wick's ember, then smoke */
      k.globalCompositeOperation="source-over";for(var q=0;q<4;q++){var a=c.outFor*.9+q*.35,sy=wy-a*h*.09,sxp=wx+Math.sin(a*3+q)*w*.008,sr=w*(.006+.006*a);k.globalAlpha=Math.max(0,.45*e*(1-q*.2));k.drawImage(SMK,sxp-sr,sy-sr,sr*2,sr*2);}
      k.globalCompositeOperation="lighter";}
    if(!c.lit)return;
    var sd=j*7.13+3,n1=vn(sd,t*2.3),n2=vn(sd+17,t*5.7),n3=vn(sd+31,t*.9),n4=vn(sd+47,t*12.5),g=c.gutter,fa=amp*(1+gust*1.4+g*1.5);
    var hs=c.lit*(1+fa*(.09*n1+.05*n2+.03*n4))*(1-.35*g*(.5+.5*n2)),ws=1+fa*(-.05*n1+.03*n2),lean=fa*(.09*n3+.035*n2)+gust*gdir*.32,bri=c.lit*(1+fa*.12*n2);
    glow+=bri;nl++;
    var fh=h*.16*hs,fw=cw*1.75*ws,hr=w*(.065+.01*fa*n1);
    k.globalAlpha=Math.min(1,(.3+.08*fa*n2)*lit*bri);k.drawImage(SPG,x+lean*fh*.5-hr,wy-fh*.42-hr,hr*2,hr*2);   /* halo */
    k.globalAlpha=Math.min(1,.55*bri);var tr=cw*1.1;k.drawImage(SPG,x-tr,top-tr*.55,tr*2,tr*1.1);              /* the wax lit from above */
    k.globalAlpha=Math.min(1,.92+.08*fa*n2);k.save();k.setTransform(1,0,-lean,1,wx,wy+h*.006+GEO.pad);k.drawImage(FL,-fw/2,-fh,fw,fh);k.restore();});
  /* the flames' light on the metal */
  if(nl){k.globalAlpha=Math.min(1,.10*lit*glow/Math.max(1,nl)*(1+.15*amp*vn(5,t*3.1)));var gw=w*.95,gh=h*.75;k.drawImage(SPG,w*.5-gw/2,h*.36-gh/2,gw,gh);}
  k.globalAlpha=1;k.globalCompositeOperation="source-over";roofCrew(k,cs,w,h);k.restore();}
/* drawn with the other effects (about 20 times a second); with effects off, every 2 s with the flames held still */
var RO1=room;room=function(dt,tt){RO1(dt,tt);try{drawMen(tt);}catch(e){}};
setInterval(function(){if(calm()){try{drawMen(performance.now()/1000);}catch(e){}}},2000);
window.addEventListener("hashchange",function(){var f=FORCE,o=OFF;readHash();if(f!==FORCE||o!==OFF){cache.at=-1e15;mcache.at=-1e15;lastKey="";try{checkSeason(now());if(artIx<0)showArt(artAt(now()),true);render(true);}catch(e){}}});

/* start */
try{if(!SET_FORCED||SET_FORCED.indexOf("hk-")===0){checkSeason(now());if(artIx<0)showArt(artAt(now()),true);}}catch(e){}
window.gafHk={state:state,men:menState,light:lightAt};   /* for checking on a computer */
}
if(typeof window.gafScope==="function")window.gafScope("("+hk+")()");
})();


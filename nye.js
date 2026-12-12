/* New Year's Eve show (Dec 12 2026, Rj picked all six ideas). Everything runs on the shared clock in Eastern time, so every TV is in step.
   Dec 31, 6 PM to Jan 1, 2 AM (Eastern):
   - the party set: 6 celebration paintings (art1001-1006) plus 8 of the New Year's set; The Annual Girandola (fireworks over Rome) is up from 11:57 PM to 12:12 AM
   - a champagne frame: a pale champagne wash on the gilt, a slow sheen sweeping across it and a few glints, on whichever of the 4 frames is up
   - the plaque counts the hours in its usual turns, then from 11 PM shows only the countdown (never over a live NFL game), and "HAPPY NEW YEAR" after midnight
   - from 11 PM a gold ball waits at the top of the right side of the frame; it slides down over the last minute
   - the last 60 seconds fill the painting with big gilded numbers, then the new year
   - at midnight fireworks burst in the painting's sky for 10 minutes (the same bursts on every TV), and confetti falls and settles on the frame's
     edges the way the frame snow does; it clears when the frame changes
   - the music switches to a big-band Auld Lang Syne at midnight (public domain recording on Wikimedia Commons), then the jazz comes back
   - the frame that is up at 11:40 PM stays until 12:40 AM, so nothing fades or clears at midnight
   Test on a computer: #nye=90 starts the page 90 seconds before midnight (#nye=-30 is 30 s after). #set=nye shows the party set. #nye=off turns the show off on one TV. */
/* index.html keeps its names private, so this runs inside its scope through window.gafScope */
(function(){
function nye(){
"use strict";
if(typeof ART==="undefined"||typeof ALL==="undefined"||typeof now!=="function")return;
var HR=3600e3,MIN=6e4;

/* the paintings: 6 new ones, plus these from the New Year's set */
var NEW=[
  {n:1001,title:"Masked Ball at the Opera",by:"É. Manet, 1873",set:"nye"},
  {n:1002,title:"An Evening at the Pré-Catelan",by:"H. Gervex, 1909",set:"nye",fw:[2,2,26,40]},
  {n:1003,title:"An Evening Party",by:"J. Béraud, 1878",set:"nye"},
  {n:1004,title:"The Wedding Dance",by:"P. Bruegel the Elder, 1566",set:"nye"},
  {n:1005,title:"Too Early",by:"J. Tissot, 1873",set:"nye"},
  {n:1006,title:"The Annual Girandola at the Castel Sant'Angelo, Rome",by:"J. Wright of Derby, 1775-76",set:"nye",fw:[4,3,60,42]}];
var ORDER=[1001,57,1003,63,1002,58,1004,64,1005,59,65,60,66,1006],PIN=1006;
NEW.forEach(function(a){if(ALL.some(function(b){return b.n===a.n;}))return;a.src="art"+a.n+".jpg";a.alt=a.title+", "+a.by;ALL.push(a);});

/* the clock: T() is the show's time; #nye=SECONDS moves it to that many seconds before midnight, for testing */
var OFF=0,OFFLINE=false;
function readHash(){var h=String(location.hash||""),m=h.match(/nye=(-?\d+(?:\.\d+)?|off)/i);OFFLINE=!!(m&&/off/i.test(m[1]));
  OFF=m&&!OFFLINE?Date.UTC(2027,0,1,5)-parseFloat(m[1])*1000-now():0;}
readHash();
function T(){return now()+OFF;}
/* midnight Eastern for the New Year nearest t (December and January are always EST, UTC-5) */
function midOf(t){var d=new Date(t-5*HR),m=d.getUTCMonth(),y=d.getUTCFullYear();return m===11?Date.UTC(y+1,0,1,5):m===0?Date.UTC(y,0,1,5):NaN;}
function inWin(t,a,b){var M=midOf(t);return !OFFLINE&&t>=M+a&&t<M+b;}
function evening(t){return inWin(t,-6*HR,2*HR);}

/* season and painting order */
var S0=seasonOf;seasonOf=function(d){var t=d.getTime()+OFF;if(evening(t))return "nye";return S0(new Date(t));};
var L0=setList;setList=function(k){if(k!=="nye")return L0(k);
  var l=[];ORDER.forEach(function(n){ALL.forEach(function(a){if(a.n===n)l.push(a);});});return l.length?l:L0("ny");};
var A0=artAt;artAt=function(ms){var t=ms+OFF;
  if(SEASON==="nye"&&inWin(t,-3*MIN,12*MIN)){for(var i=0;i<ART.length;i++)if(ART[i].n===PIN)return i;}
  return A0(t);};
if(/set=nye\b/i.test(String(location.hash||""))){SET_FORCED="nye";SEASON="nye";ART=setList("nye");artIx=-1;}

/* the frame rotation and the frame snow read fsNow(): hold the 11:40 PM frame until 12:40 AM */
if(typeof fsNow==="function")fsNow=function(){var t=now()+OFF;return inWin(t,-20*MIN,40*MIN)?midOf(t)-1:t;};

function pad(n){return (n<10?"0":"")+n;}
function yearOf(M){return new Date(M).getUTCFullYear();}

/* plaque */
var C0=countdown;countdown=function(t){var tt=t+OFF;
  if(inWin(tt,-6*HR,-HR)){var s=Math.ceil((midOf(tt)-tt)/MIN);return "<span>NEW YEAR’S EVE</span>"+DOT+"<span>MIDNIGHT IN "+Math.floor(s/60)+":"+pad(s%60)+"</span>";}
  return C0(tt);};
function plaqueNYE(){var t=T();if(!inWin(t,-HR,30*MIN))return "";var M=midOf(t);
  if(t<M){var s=Math.ceil((M-t)/1000);return "<span>NEW YEAR’S EVE</span>"+DOT+'<span class="nyt">'+Math.floor(s/60)+":"+pad(s%60)+"</span>";}
  return "<span>HAPPY NEW YEAR</span>"+DOT+"<span>"+yearOf(M)+"</span>";}
function gameOn(){try{return pick(Date.now()).some(function(g){return g.mode==="in"||g.mode==="now";});}catch(e){return false;}}
var shown="",R0=render;render=function(force){var h=plaqueNYE();
  /* compare with what is on the plaque, since a slow swap the plaque started earlier can land after this */
  if(h&&!gameOn()){if(h!==lastText||plaque.innerHTML!==shown){lastText=h;plaque.classList.remove("swap");plaque.innerHTML=h;shown=plaque.innerHTML;}return;}
  return R0(force);};

/* page parts, made the first time they are needed */
var css=".plaque .nyt{display:inline-block;min-width:3.1em;text-align:left;font-variant-numeric:tabular-nums}"+
  "#nyeBig{position:absolute;inset:0;z-index:2;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity 1.2s ease}"+
  "#nyeBig.on{opacity:1}"+
  "#nyeBig .sc{position:absolute;inset:0;background:radial-gradient(ellipse 42% 52% at 50% 50%,rgba(12,7,0,.5),rgba(12,7,0,0))}"+
  "#nyeBig .n{position:relative;font:700 calc(var(--u)*23)/1.05 var(--display);letter-spacing:.02em;padding:0 .08em;"+
    "background:linear-gradient(to bottom,#fff8dc 0%,#f8df90 28%,#d2a446 50%,#f5d680 68%,#9a7124 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;"+
    "filter:drop-shadow(0 calc(var(--u)*.25) calc(var(--u)*.45) rgba(0,0,0,.85))}"+
  "#nyeBig .n.pop{animation:nyePop .9s ease-out}"+
  "@keyframes nyePop{0%{transform:scale(1.16);opacity:.25}35%{opacity:1}100%{transform:scale(1);opacity:1}}"+
  "#nyeBig .s{position:relative;margin-top:calc(var(--u)*.6);font:700 calc(var(--u)*3)/1 var(--display);letter-spacing:.2em;color:#f7e4a8;text-shadow:0 0 calc(var(--u)*.5) rgba(0,0,0,.95),0 0 calc(var(--u)*.15) rgba(0,0,0,.95)}"+
  "#nyeCh{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0;transition:opacity 6s ease}#nyeCh.on{opacity:1}"+
  "#nyeCh .cs{position:absolute;overflow:hidden;background:rgba(250,236,206,.13)}"+
  "#nyeCh .cb{position:absolute;background:linear-gradient(105deg,rgba(255,248,226,0) 44%,rgba(255,248,226,.46) 50%,rgba(255,248,226,0) 56%);"+
    "animation:nyeSheen 16s linear infinite;will-change:transform}"+
  "@keyframes nyeSheen{0%{transform:translateX(-60%)}45%{transform:translateX(60%)}100%{transform:translateX(60%)}}"+
  "#nyePole,#nyeBall,#nyeGlow{position:absolute;z-index:4;pointer-events:none;opacity:0;transition:opacity 2s ease}"+
  "#nyePole.on,#nyeBall.on{opacity:1}"+
  "#nyePole{background:linear-gradient(to right,#5a4216,#f3dc95 45%,#8d6a26);box-shadow:0 0 2px rgba(0,0,0,.6)}"+
  "#nyeBall{background:no-repeat center/100% 100%;transition:opacity 2s ease,transform 1s linear;will-change:transform}"+
  "#nyeGlow{border-radius:50%;background:radial-gradient(circle,rgba(255,236,170,.75),rgba(255,214,120,.25) 40%,rgba(255,200,90,0) 70%);transition:opacity 1s ease,transform 1s linear;will-change:transform}"+
  "#nyeGlow.on{opacity:.55}#nyeGlow.boom{opacity:1;animation:nyeBoom 3s ease-out}"+
  "@keyframes nyeBoom{0%{opacity:1}100%{opacity:.6}}"+
  "#nyeCf{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:4;transition:opacity 4s ease-in-out}"+
  "body.video #nyeBig,body.video #nyeCh,body.video #nyePole,body.video #nyeBall,body.video #nyeGlow,body.video #nyeCf{display:none}";
var PLQ=null,built=false,big,bigN,bigS,ch,pole,ball,glow,cf,cfx,stageEl=document.getElementById("stage");
function el(tag,id,parent,before){var e=document.createElement(tag);if(id)e.id=id;e.setAttribute("aria-hidden","true");if(before)parent.insertBefore(e,before);else parent.appendChild(e);return e;}
function build(){if(built)return;built=true;
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  var art=document.getElementById("art"),fc=document.getElementById("fc");
  big=el("div","nyeBig",art);el("div","",big).className="sc";bigN=el("div","",big);bigN.className="n";bigS=el("div","",big);bigS.className="s";
  PLQ=document.querySelector(".plaque");ch=el("div","nyeCh",PLQ?PLQ.parentNode:stageEl,PLQ||fc);["t","b","l","r"].forEach(function(k){var s=el("div","",ch);s.className="cs";s._k=k;var b=el("div","",s);b.className="cb";});
  pole=el("div","nyePole",stageEl,fc);glow=el("div","nyeGlow",stageEl,fc);ball=el("div","nyeBall",stageEl,fc);ball.style.backgroundImage="url("+ballSprite()+")";
  cf=el("canvas","nyeCf",stageEl,fc);cfx=cf.getContext("2d");
  if(typeof FX_OFF!=="undefined"&&FX_OFF)cf.style.display="none";
  place();}
/* a faceted gold ball, drawn once */
function ballSprite(){var S=160,r=76,c=document.createElement("canvas");c.width=c.height=S;var k=c.getContext("2d"),cx0=S/2,cy0=S/2;
  k.save();k.beginPath();k.arc(cx0,cy0,r,0,6.2832);k.clip();
  var g=k.createRadialGradient(cx0-.32*r,cy0-.36*r,r*.05,cx0,cy0,r*1.05);g.addColorStop(0,"#fffbe6");g.addColorStop(.3,"#f2cf6c");g.addColorStop(.7,"#a87a26");g.addColorStop(1,"#4a3410");
  k.fillStyle=g;k.fillRect(0,0,S,S);
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  var NL=10,NM=14;
  for(var j=0;j<NL;j++)for(var i=0;i<NM;i++){var f1=-Math.PI/2+Math.PI*j/NL,f2=-Math.PI/2+Math.PI*(j+1)/NL,l1=-Math.PI/2+Math.PI*i/NM,l2=-Math.PI/2+Math.PI*(i+1)/NM;
    function P(f,l){return [cx0+r*Math.cos(f)*Math.sin(l),cy0-r*Math.sin(f)];}
    var a=P(f1,l1),b=P(f1,l2),cc=P(f2,l2),d=P(f2,l1),lit=rnd();
    k.beginPath();k.moveTo(a[0],a[1]);k.lineTo(b[0],b[1]);k.lineTo(cc[0],cc[1]);k.lineTo(d[0],d[1]);k.closePath();
    k.fillStyle=lit>.86?"rgba(255,255,245,.55)":lit>.6?"rgba(255,246,210,.18)":"rgba(60,35,5,"+(lit*.18).toFixed(2)+")";k.fill();
    k.strokeStyle="rgba(70,45,8,.35)";k.lineWidth=.8;k.stroke();}
  var h=k.createRadialGradient(cx0-.38*r,cy0-.42*r,0,cx0-.38*r,cy0-.42*r,r*.45);h.addColorStop(0,"rgba(255,255,255,.85)");h.addColorStop(1,"rgba(255,255,255,0)");
  k.fillStyle=h;k.fillRect(0,0,S,S);k.restore();
  k.beginPath();k.arc(cx0,cy0,r-.5,0,6.2832);k.strokeStyle="rgba(60,40,8,.6)";k.lineWidth=1.2;k.stroke();
  return c.toDataURL();}
/* sizes: the frame is 7.6% of the stage's 16:9 width on every side (as in fit()) */
var GEO=null;
function place(){if(!built)return;var W=stageEl.clientWidth,H=stageEl.clientHeight;if(!(W>0))return;
  var u=Math.min(W,H*16/9)/100,f=u*7.6,d=f*.74,y0=f*2,y1=H-f*2.15-d,key=W+"x"+H;if(GEO&&GEO.key===key)return;
  GEO={key:key,W:W,H:H,f:f,d:d,y0:y0,y1:y1};
  var x=W-f/2;
  pole.style.cssText="left:"+(x-Math.max(1.5,u*.09))+"px;width:"+Math.max(3,u*.18)+"px;top:"+(y0+d/2)+"px;height:"+(y1-y0)+"px";
  ball.style.left=glow.style.left=(x-d/2)+"px";ball.style.top=glow.style.top=y0+"px";ball.style.width=ball.style.height=d+"px";
  glow.style.width=glow.style.height=d*2.2+"px";glow.style.marginLeft=glow.style.marginTop=(-d*.6)+"px";
  var R={t:[0,0,W,f],b:[0,H-f,W,f],l:[0,f,f,H-2*f],r:[W-f,f,f,H-2*f]};
  [].forEach.call(ch.children,function(s){var q=R[s._k];s.style.cssText="left:"+q[0]+"px;top:"+q[1]+"px;width:"+q[2]+"px;height:"+q[3]+"px";
    var b=s.firstChild;b.style.left=(-q[0])+"px";b.style.top=(-q[1])+"px";b.style.width=W+"px";b.style.height=H+"px";});
  ballY=-1;}
window.addEventListener("resize",function(){GEO=null;setTimeout(place,50);});

/* every second */
var lastBig="",ballY=-1,chOn=false,ballOn=false,sheenSync=0;
function setCls(e,c,on){if(e.classList.contains(c)!==on)e.classList.toggle(c,on);}
function sec(){var t=T(),M=midOf(t);
  if(SEASON==="nye"||evening(t)){try{checkSeason(now());var i=artAt(now());if(artIx<0||(SEASON==="nye"&&i!==artIx))showArt(i);}catch(e){}}
  if(evening(t))build();
  if(built){place();
    /* champagne frame */
    /* it sits just under the plaque and over the frame; a frame change puts its new layer right under the plaque, so step back in front of it */
    var on=evening(t),moved=false;if(PLQ&&ch.nextElementSibling!==PLQ){PLQ.parentNode.insertBefore(ch,PLQ);moved=true;}
    if(on!==chOn){chOn=on;setCls(ch,"on",on);moved=true;}
    if(on&&moved){var dl=-((now()%16000)/1000)+"s";[].forEach.call(ch.querySelectorAll(".cb"),function(b){b.style.animationDelay=dl;});}
    /* ball: waits at the top from 11 PM, slides down over the last minute, rests at the bottom until 12:30 */
    var bOn=inWin(t,-HR,30*MIN);if(bOn!==ballOn){ballOn=bOn;setCls(ball,"on",bOn);setCls(pole,"on",bOn);setCls(glow,"on",bOn);}
    if(bOn&&GEO){var p=Math.max(0,Math.min(1,(t+1000-(M-MIN))/MIN)),y=Math.round(p*(GEO.y1-GEO.y0));
      if(y!==ballY){ballY=y;ball.style.transform=glow.style.transform="translateY("+y+"px)";}
      setCls(glow,"boom",t>=M&&t<M+3500);}
    /* big gilded numbers in the last minute, then the new year */
    var txt="",sub="";
    if(inWin(t,-MIN,0)){txt=String(Math.ceil((M-t)/1000));}
    else if(inWin(t,0,MIN)){txt=String(yearOf(M));sub="HAPPY NEW YEAR";}
    setCls(big,"on",!!txt);
    if(txt&&txt!==lastBig){lastBig=txt;bigN.textContent=txt;bigS.textContent=sub;bigN.classList.remove("pop");void bigN.offsetWidth;bigN.classList.add("pop");}
    if(!txt)lastBig="";}
  if(inWin(t,-HR,30*MIN))render(true);
  music(t);}
function tick(){sec();var ms=1000-(T()%1000);setTimeout(tick,ms<40?ms+1000:ms+5);}
window.addEventListener("hashchange",function(){readHash();GEO=null;sec();});

/* ---- fireworks over the painting's sky (on the effects canvas), the same bursts on every TV ---- */
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var q=Math.imul(s^s>>>15,1|s);q=q+Math.imul(q^q>>>7,61|q)^q;return ((q^q>>>14)>>>0)/4294967296;};}
var FW_COL=["#ffd36b","#ff5a4f","#7dff95","#74bcff","#fff4e0","#d99aff","#ffab52"],FW_SLOT=200,FW_END=10*MIN;
function fwRate(sec){return sec<45?.5:sec<120?.22:sec<FW_END/1000?.09:0;}
function bursts(t,M,out){var a=Math.max(0,Math.floor((t-M-3400)/FW_SLOT)),b=Math.floor((t-M+950)/FW_SLOT);
  for(var k=a;k<=b;k++){var ts=k*FW_SLOT;if(ts>FW_END)break;var r=rng(k*977+31),many=k===0?3:(r()<fwRate(ts/1000)?1:0);
    for(var j=0;j<many;j++){var q=rng(k*977+31+j*7919);q();var tb=M+ts+q()*150;
      out.push({tb:tb,x:q(),y:q(),c:(q()*FW_COL.length)|0,c2:(q()*FW_COL.length)|0,ty:(q()*4)|0,n:46+((q()*30)|0),sp:.22+.1*q(),seed:k*31+j});}}}
var FWB=[],BK={};
function fireworks(t){var M=midOf(t);if(!(t>=M-1000&&t<M+FW_END+4000))return;
  var W=cv.width,H=cv.height;if(!W)return;var sky=(fx&&fx.fw)||[8,4,92,40],sx0=sky[0]/100*W,sx1=sky[2]/100*W,sy0=sky[1]/100*H,sy1=sky[3]/100*H;
  FWB.length=0;bursts(t,M,FWB);var keys=[];BK={};
  function seg(ci,lv,x0,y0,x1,y1){var key=ci*4+lv,b=BK[key];if(!b){b=BK[key]=[];keys.push(key);}b.push(x0,y0,x1,y1);}
  cx.globalCompositeOperation="lighter";
  for(var i=0;i<FWB.length;i++){var B=FWB[i],a=(t-B.tb)/1000,bx=sx0+(sx1-sx0)*B.x,by=sy0+(sy1-sy0)*(.15+.6*B.y);
    if(a<0){if(a<-.9)continue;var u=1+a/.9,e=1-(1-u)*(1-u),y0=Math.min(H*.98,sy1+H*.18),ry=y0+(by-y0)*e;   /* the rocket going up */
      seg(6,0,bx,ry+H*.03,bx,ry);continue;}
    var willow=B.ty===2,L=willow?3.3:2.5;if(a>L)continue;
    if(a<.3){var fr=W*.12*(1+a);cx.globalAlpha=.45*(1-a/.3);cx.drawImage(SP.t,bx-fr,by-fr,fr*2,fr*2);}
    var K=2.4,G=(willow?.055:.028)*W,v=B.sp*W,f1=(1-Math.exp(-K*a))/K,a0=Math.max(0,a-.09),f0=(1-Math.exp(-K*a0))/K,
      al=Math.pow(1-a/L,1.5),lv=al>.66?0:al>.33?1:al>.1?2:3,r=rng(B.seed);if(lv===3)continue;
    for(var p=0;p<B.n;p++){var th=6.2832*p/B.n+r()*.25,s=B.ty===1?1:.72+.28*r(),ci=B.ty===3&&p%2?B.c2:B.c;
      if(a>L*.55&&((p*7+((a*18)|0))%3===0))continue;   /* crackle as it fades */
      var c=Math.cos(th)*s*v,d=Math.sin(th)*s*v;seg(ci,lv,bx+c*f0,by+d*f0+G*a0*a0,bx+c*f1,by+d*f1+G*a*a);}}
  cx.lineWidth=Math.max(1,W/300);
  for(var q=0;q<keys.length;q++){var key=keys[q],b=BK[key],ci=(key/4)|0,lv=key%4;cx.globalAlpha=lv===0?.95:lv===1?.6:.3;cx.strokeStyle=FW_COL[ci];cx.beginPath();
    for(var z=0;z<b.length;z+=4){cx.moveTo(b[z],b[z+1]);cx.lineTo(b[z+2],b[z+3]);}cx.stroke();}
  cx.globalAlpha=1;cx.globalCompositeOperation="source-over";}
var D0=draw;draw=function(dt,t){D0(dt,t);try{fireworks(T());}catch(e){}};

/* ---- confetti in front of the frame (on the frame-snow canvas), settling on the frame's edges; and the champagne glints ---- */
var CF_COL=["#f4cd55","#e8473c","#f4f1ea","#4aa6f0","#9b59c6","#3fca7a","#f19ac2"],CF=[],CFS=[],cfDirty=false,cfLast=0,cfClr=false,cfAcc=0;
function cfRate(t,M){var s=(t-M)/1000;return s<0?0:s<90?40:s<600?5:0;}
function cfNew(){var c=(Math.random()*CF_COL.length)|0,w=.0055+.0035*Math.random();
  var f={x:Math.random()*1.04-.02,y:-.03-.05*Math.random(),vy:.045+.04*Math.random(),sw:Math.random()*6.28,sa:.02+.02*Math.random(),
    r:Math.random()*6.28,spin:(Math.random()-.5)*9,w:w,h:w*(.45+.25*Math.random()),c:c,s:null};cfPick(f);return f;}
function cfPick(f){f.s=null;if(!RM||!RM.S)return;var col=Math.min(RM.NC-1,Math.max(0,(f.x*RM.NC)|0)),q=Math.random();
  var list=RM.S.filter(function(s){return !isNaN(s.y[col])&&s.y[col]>f.y;}).sort(function(a,b){return a.y[col]-b.y[col];});
  for(var i=0;i<list.length;i++){var c=Math.min(.7,list[i].c+.1);if(q<c){f.s=list[i];return;}q=(q-c)/(1-c);}}
function quad(k,x,y,w,h,r){var c=Math.cos(r),s=Math.sin(r),ax=c*w/2,ay=s*w/2,bx=-s*h/2,by=c*h/2;
  k.moveTo(x-ax-bx,y-ay-by);k.lineTo(x+ax-bx,y+ay-by);k.lineTo(x+ax+bx,y+ay+by);k.lineTo(x-ax+bx,y-ay+by);k.closePath();}
function cfSize(){var d=window.devicePixelRatio||1,w=Math.min(cf.clientWidth*d,1280)|0,h=(w*cf.clientHeight/Math.max(1,cf.clientWidth))|0;
  if(w>0&&(cf.width!==w||cf.height!==h)){cf.width=w;cf.height=h;return true;}return false;}
function cfCoat(){var W=cf.width,H=cf.height;cfx.clearRect(0,0,W,H);cfDirty=false;
  for(var ci=0;ci<CF_COL.length;ci++){cfx.beginPath();var any=false;
    for(var i=0;i<CFS.length;i++){var p=CFS[i];if(p.c!==ci)continue;any=true;quad(cfx,p.x*W,p.y*H,p.w*W,Math.max(1,p.h*W*Math.abs(Math.cos(p.r*1.3))+.6),p.r);}
    if(any){cfx.fillStyle=CF_COL[ci];cfx.globalAlpha=.95;cfx.fill();}}
  cfx.globalAlpha=1;}
function confetti(dt,tt){var t=T(),M=midOf(t);if(!built)return;
  if(cfSize())cfDirty=true;
  /* the frame changed (or the snow edges are being rebuilt): what had settled fades out with the old frame */
  if(RM.clr&&CFS.length&&!cfClr){cfClr=true;cf.style.opacity=0;setTimeout(function(){CFS.length=0;CF.forEach(function(f){f.s=null;});cfCoat();cf.style.opacity=1;cfClr=false;},4200);}
  if(!evening(t)&&CFS.length&&!cfClr){CFS.length=0;cfCoat();}
  cfAcc+=cfRate(t,M)*dt;while(cfAcc>=1&&CF.length<240){cfAcc-=1;CF.push(cfNew());}if(cfAcc>=1)cfAcc=0;
  if(CF.length){var x=RM.x,W=RM.cv.width,H=RM.cv.height,hw=W/H,b=[];for(var ci=0;ci<CF_COL.length;ci++)b.push([]);
    for(var i=CF.length-1;i>=0;i--){var f=CF[i];f.y+=f.vy*dt;f.x+=Math.sin(tt*2.1+f.sw)*f.sa*dt;f.r+=f.spin*dt;
      var col=Math.min(RM.NC-1,Math.max(0,(f.x*RM.NC)|0));
      if(f.s&&!RM.clr&&!cfClr){var sy=f.s.y[col];if(isNaN(sy))f.s=null;else{f.s._cf=f.s._cf||new Float32Array(RM.NC);var top=sy-f.s._cf[col];
        if(f.y>=top){if(CFS.length<700){CFS.push({x:f.x,y:top-.002,w:f.w,h:f.h,r:f.r,c:f.c});cfDirty=true;
            for(var dc=-1;dc<=1;dc++){var cc=col+dc;if(cc>=0&&cc<RM.NC)f.s._cf[cc]=Math.min(.014,f.s._cf[cc]+(dc?.0004:.0009));}}
          CF.splice(i,1);continue;}}}
      if(f.y>1.05){CF.splice(i,1);continue;}
      b[f.c].push(f);}
    for(var ci=0;ci<b.length;ci++){if(!b[ci].length)continue;x.beginPath();
      for(var j=0;j<b[ci].length;j++){var f=b[ci][j];quad(x,f.x*W,f.y*H,f.w*W*1.6,Math.max(.8,f.h*W*1.6*Math.abs(Math.cos(f.r*1.3))),f.r);}
      x.globalAlpha=.95;x.fillStyle=CF_COL[ci];x.fill();}
    x.globalAlpha=1;}
  if(cfDirty&&tt-cfLast>.7){cfLast=tt;cfCoat();}}
/* champagne glints: a few small sparks that brighten and fade on the rails */
var GL=null;
function glints(tt){var t=T();if(!evening(t)||!GEO)return;var x=RM.x,W=RM.cv.width,H=RM.cv.height,sx=W/GEO.W,f=GEO.f*sx;
  if(!GL||GL.W!==W){GL={W:W,p:[]};var r=rng(2027);for(var i=0;i<16;i++){var side=(r()*4)|0,a=r(),q=.2+.6*r();
    GL.p.push(side===0?[a*W,q*f]:side===1?[a*W,H-q*f]:side===2?[q*f,f+a*(H-2*f)]:[W-q*f,f+a*(H-2*f)]);GL.p[i].push(r()*9,2.2+r()*2);}}
  x.globalCompositeOperation="lighter";
  for(var i=0;i<GL.p.length;i++){var g=GL.p[i],ph=((tt+g[2])%g[3])/g[3],k=Math.pow(Math.max(0,Math.sin(ph*Math.PI)),8);if(k<.02)continue;
    var rr=f*.13*(.6+.4*k);x.globalAlpha=.8*k;x.drawImage(SP.t,g[0]-rr,g[1]-rr,rr*2,rr*2);}
  x.globalAlpha=1;x.globalCompositeOperation="source-over";}
var RO0=room;room=function(dt,tt){RO0(dt,tt);if(!built)return;try{glints(tt);confetti(dt,tt);}catch(e){}};

/* ---- Auld Lang Syne at midnight ---- */
/* "Auld Lang Syne New Year's Eve" by the Les Deux Love Orchestra, big band, public domain (Wikimedia Commons), 129.8 s.
   It is about 3.6 times louder than the quiet carols, so it plays at 0.3 of the music level. */
var ALS_F="Auld_Lang_Syne_New_Year's_Eve.ogg",ALS_URL=WM+"transcoded/a/ae/"+encodeURIComponent(ALS_F)+"/"+encodeURIComponent(ALS_F)+".mp3",ALS_LEN=129.7,ALS_GAIN=.3;
var alsSeek=-1,alsFail=false,ytHush=false,alsSoon=null;
function alsPos(){var t=soundNow()+OFF,M=midOf(t),p=(t-M)/1000;return !OFFLINE&&p>=0&&p<ALS_LEN-.4?p:-1;}
function isALS(){return String(audio.src||"").indexOf("Auld_Lang_Syne")>=0;}
function alsOK(){return started&&!manual&&!held&&!alsFail&&!(typeof asleep!=="undefined"&&asleep);}   /* not while the TV is off (Dec 12) */
function playALS(p){setRate(1);seekTo=-1;audio.volume=Math.min(1,BASE_VOL*ALS_GAIN);
  if(!isALS()){alsSeek=p;audio.src=ALS_URL;}else{try{audio.currentTime=p;}catch(e){}}
  var pr=audio.play();if(pr&&pr.catch)pr.catch(function(){});return pr;}
audio.addEventListener("loadedmetadata",function(){if(isALS()&&alsSeek>=0){var p=alsPos();if(p>=0){try{audio.currentTime=p;}catch(e){}}alsSeek=-1;}});
/* back to the jazz: the player still thinks the song it had before midnight is loaded, so make it load the right one again */
function toJazz(){if(isALS())trackIx=-1;return PS0();}
audio.addEventListener("error",function(){if(isALS()){alsFail=true;setTimeout(function(){if(started&&!ytOn&&!(typeof asleep!=="undefined"&&asleep))toJazz();},2600);}});
var PS0=playSynced;playSynced=function(){var p=alsPos();if(p>=0&&!alsFail&&!ytOn){manual=false;held=false;return playALS(p);}if(isALS())return toJazz();return PS0.apply(this,arguments);};
var RS0=resync;resync=function(force){if(typeof asleep!=="undefined"&&asleep)return;var p=alsPos();
  if(p>=0&&alsOK()&&(!ytOn||ytHush)){if(!isALS()||audio.paused)return playALS(p);
    if(audio.readyState>=2&&Math.abs(p-audio.currentTime)>1.5){try{audio.currentTime=p;}catch(e){}}return;}
  if(isALS()&&p<0&&!ytOn){if(!manual&&!held)return toJazz();}
  return RS0(force);};
if(typeof ytVol==="function"){var YV0=ytVol;ytVol=function(){if(ytHush){try{ytPlayer.setVolume(0);}catch(e){}return;}return YV0.apply(this,arguments);};}
function music(t){if(!started)return;var p=alsPos();
  /* start on the stroke of midnight, not up to 5 s late */
  if(p<0&&!alsSoon){var M=midOf(soundNow()+OFF),w=M-(soundNow()+OFF);if(w>0&&w<1200)alsSoon=setTimeout(function(){alsSoon=null;resync(true);},w+15);}
  if(ytOn){   /* George Winston or a YouTube pick: hush it and play Auld Lang Syne over it, then bring it back */
    if(p>=0&&alsOK()&&!ytHush){ytHush=true;try{ytPlayer.setVolume(0);}catch(e){}playALS(p);}
    else if((p<0||!alsOK())&&ytHush){ytHush=false;if(isALS())audio.pause();try{YV0();}catch(e){}}}}

/* start */
try{if(!SET_FORCED||SET_FORCED==="nye"){checkSeason(now());if(artIx<0)showArt(artAt(now()),true);}}catch(e){}
tick();
window.gafNye={T:T,mid:midOf,on:evening};   /* for checking on a computer */
}
if(typeof window.gafScope==="function")window.gafScope("("+nye+")()");
})();

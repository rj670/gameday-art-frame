/* Round, turning wheels, plus snow on the street and plows that clear it (Rj, Dec 19 2026: "These wheels don't turn
   at all. We need snow and plows.", "The snow should be accumulating ... in the street for the plow to plow",
   "The hubcaps are weird looking").
   Wheels: each car's hubcap picture was drawn into an oval box and the whole oval was rotated, so it tipped and
   wobbled as it turned. Now the picture turns inside a round box that is then squashed back to the oval, so the hub
   keeps its exact painted shape and position while it spins, in the direction the car is driving.
   Snow: each lane collects snow in four stages over about five minutes. A plow (the decade's plow truck from the
   earlier painted street; a horse-drawn wagon plow for the 1900s and 1910s) then drives the lane at traffic speed,
   in a gap between the cars, and leaves bare road behind its blade. Everything runs from the shared clock, so every
   TV shows the same snow and the same plow at the same moment. TV (DOM) mode only. */
(function(){
'use strict';
if(typeof domMode==='undefined'||!domMode||typeof domDraw!=='function'||typeof domBuild!=='function')return;
var A='street-snow/',AV='?v=2',SW=1672,PAD=680,LOOP=SW+PAD*2;
var ds=document.getElementById('dom-stage'),da=document.getElementById('dom-actors');if(!ds||!da)return;
var css=document.createElement('style');
css.textContent='#street-snow{position:absolute;left:0;top:0;width:1672px;height:941px;z-index:1;pointer-events:none}'+
 '#street-snow .band,#street-snow .win{position:absolute;overflow:hidden}'+
 '#street-snow .tex{position:absolute;top:0;width:1672px;height:100%;background-repeat:no-repeat;background-size:1672px 100%}'+
 '#dom-stage .plow .body,#dom-stage .plow .horse,#dom-stage .plow .hub>div{position:absolute;background-repeat:no-repeat}'+
 '#dom-stage .plow .hub{position:absolute;border-radius:50%;overflow:hidden}'+
 '#dom-stage .plow .trace{position:absolute;height:2px;background:#362119;transform-origin:0 50%}'+
 '#dom-stage .plow .puff{position:absolute;background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACIElEQVR42s2XIWgCURjHLWKQWzA8TDJkwSQiYhGTWC6IZU0ssiKIYBMswjiwW4QlYUmwGgbCNbPBICwYF4wWw25/4RdEHE63cXfwK4/v+3//9917796FPM8L+cm1CWFhiZgwIg6GMYuYPzcQpci9SIm0yIocZBlLEWPI+bWBCGIPIiMKoiRsURFVqDBWIiZDjkHjJgOHdiaYWZECj6IunkRTtKDJWJ0Ym5w0Gta1Bu5EkvaWEW2ItuiKvnDEABzGusQ0yCmjkUTzRwYsEvLMpMYsexQbihcxFq8wZmxITI+cGhp5NK1LBiK0LEfioaUd8Yz4odBUzMRcuDBnbErMkJwOGjaaidM1cWrA8N7KuO/Q3pGYiDexEEuxFu+wZmxBzIQcB40ammlqnDUQZeUWeX8tZjFiZi5FNmIrdmIPO8Y2xLjkjNBooVmkRvScAcP2sVlEPVo5QXAlPij43bMnZkXOBI0emjY1zKmBMAdIAadtFtOYli4R/vQuP5/ELskdo9VGu0Ct8LEBi1OsxKLp4nzKe91cmPm5TmzInaLVRbtELevYQIwFYnOg9NlWM2ay9a5/tuTO0OqjbVMrdmzAcJ5XONUcWjdnhe9uMLAjd46Wg3aFWubYQJx9WmXFDjhgXLbZ/gYDe3JdtAZoV6kVD5QB31+B74vQ923o+0Hk+1EciI+R75/jQFxIfL+SBeJSGohreSB+TALxaxaYn9N/4wu0RXoEjbq98QAAAABJRU5ErkJggg==) center/100% 100% no-repeat}'+
 '#street-snow .win.ahead-r{-webkit-mask-image:linear-gradient(to right,transparent,#000 70px);mask-image:linear-gradient(to right,transparent,#000 70px)}'+
 '#street-snow .win.ahead-l{-webkit-mask-image:linear-gradient(to left,transparent,#000 70px);mask-image:linear-gradient(to left,transparent,#000 70px)}'+
 '#dom-stage .plow .pile{position:absolute;background:url(data:image/png;base64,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) center/100% 100% no-repeat}' /* pictures, not CSS colors: the TV browser darkens light CSS colors */+
 '#dom-stage .plow .beacon{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(255,196,64,.95),rgba(255,170,40,0) 70%)}';
document.head.appendChild(css);
var preload={};function url(n){return A+n+'.webp'+AV}
function warm(n){if(!preload[n]){var im=new Image();im.src=url(n);preload[n]=im}return preload[n]}

/* ---------- wheels ---------- */
function squareWheels(){for(var i=0;i<domCars.length;i++){var a=domCars[i];for(var j=0;j<a.wheels.length;j++){var w=a.wheels[j];if(w.sq)continue;var s=w.wh.style,
 wd=parseFloat(s.width),ht=parseFloat(s.height),cx=parseFloat(s.left)+wd/2,cy=parseFloat(s.top)+ht/2;
 s.left=(cx-wd/2)+'px';s.top=(cy-wd/2)+'px';s.height=wd+'px';w.k=ht/wd;w.sq=1;w.last=''}}}
function turnWheels(t){for(var i=0;i<domCars.length;i++){var a=domCars[i],q=a.q;for(var j=0;j<a.wheels.length;j++){var w=a.wheels[j];
 // spin as a tyre about 1.8 hubcaps wide would roll, turning the way the car is driving on screen
 var ang=(q.flip?-1:1)*t*q.v/(w.r*1.8),tf='scaleY('+w.k.toFixed(4)+') rotate('+(ang%(Math.PI*2)).toFixed(3)+'rad)';
 w.wh.style.transform=tf}}}

/* ---------- snow ---------- */
var snow=document.createElement('div');snow.id='street-snow';
var dn=document.getElementById('dom-night');ds.insertBefore(snow,dn.nextSibling);
var BANDS={far:{y0:698,h:138},near:{y0:782,h:146}};
function tex(parent,name,h){var d=document.createElement('div');d.className='tex';d.style.backgroundImage='url("'+url(name)+'")';d.style.left='0px';parent.appendChild(d);return d}
function win(parent,h){var d=document.createElement('div');d.className='win';d.style.top='0px';d.style.height=h+'px';d.style.left='0px';d.style.width=SW+'px';parent.appendChild(d);return d}
var lanesUI={};['far','near'].forEach(function(k){warm('snow-'+k+'-full');for(var i=1;i<=4;i++)warm('snow-'+k+'-'+i)});
['far','near'].forEach(function(k){var b=BANDS[k],band=document.createElement('div');band.className='band';band.style.left='0px';band.style.top=b.y0+'px';band.style.width=SW+'px';band.style.height=b.h+'px';snow.appendChild(band);
 var old=win(band,b.h),fresh=win(band,b.h),ui={band:band,old:old,fresh:fresh,oldTex:tex(old,'snow-'+k+'-full',b.h),lv:[],st:{}};
 for(var i=1;i<=4;i++)ui.lv.push(tex(fresh,'snow-'+k+'-'+i,b.h));lanesUI[k]=ui});
function set(ui,key,el,prop,val){if(ui.st[key]!==val){ui.st[key]=val;el.style[prop]=val}}
function clip(ui,key,w,x0,x1){x0=Math.max(-90,Math.min(SW+90,x0));x1=Math.max(-90,Math.min(SW+90,x1));
 if(x1-x0<1){set(ui,key+'d',w,'display','none');return}set(ui,key+'d',w,'display','block');
 var l=Math.round(x0)+'px';set(ui,key+'l',w,'left',l);set(ui,key+'w',w,'width',Math.round(x1-x0)+'px');
 for(var i=0;i<w.children.length;i++){var c=w.children[i];if(c._l!==l){c._l=l;c.style.left=(-Math.round(x0))+'px'}}}

/* ---------- plows ---------- */
var P1900={img:'plow-1905',sw:350,sh:172,horse:1,hubs:[[46,133.5,39.5],[174,142.5,31]],lamp:[111,51]};
var PLOWS={1905:P1900,1915:P1900,
 1925:{img:'plow-1925',sw:190,sh:90,hubs:[[32,72.5,18],[130,72.5,18]],lamp:[96,3]},
 1935:{img:'plow-1935',sw:191,sh:83,hubs:[[32.5,66,15.8],[122.5,65.5,15.8]],lamp:[81,3]},
 1945:{img:'plow-1945',mirrorText:1,sw:171,sh:90,hubs:[[25,73,15.6],[107.5,73,15.6]],lamp:[72.5,3]},
 1955:{img:'plow-1955',sw:350,sh:174,hubs:[[70,142.5,26.5],[221,143,26.5]],lamp:[156,7]},
 1965:{img:'plow-1965',sw:350,sh:172,hubs:[[72.5,142,27.5],[231,142,27.5]],lamp:[167,6]},
 1975:{img:'plow-1975',sw:350,sh:178,hubs:[[67.5,144.5,30],[224,144.5,30]],lamp:[169,8]},
 1985:{img:'plow-1985',sw:350,sh:166,hubs:[[69,136,28],[227.5,136,28]],lamp:[157,8]},
 1995:{img:'plow-1995',sw:350,sh:128,hubs:[[66.0, 100.5, 24.0], [238.5, 99.5, 26.0]],lamp:[160.8, 4.5]},
 2005:{img:'plow-2005',sw:350,sh:115,hubs:[[49.5, 87.0, 20.5], [236.5, 86.5, 25.0]],lamp:[157.9, 3.7]}};
var mod=function(n,m){return ((n%m)+m)%m};
var lanes=[],builtFor=null;
function div(cls,parent){var d=document.createElement('div');d.className=cls;parent.appendChild(d);return d}
function px(d,x,y,w,h){d.style.left=x+'px';d.style.top=y+'px';d.style.width=w+'px';d.style.height=h+'px'}
function makeLanes(y){
 var cs=carList(y),groups={};cs.forEach(function(c){var k=c.y<800?'far':'near'; /* by lane, since both lanes can run the same way */(groups[k]=groups[k]||[]).push(c)});
 var gs=Object.keys(groups).map(function(k){var g=groups[k],ys=g.map(function(c){return c.y});return {cars:g,v:g[0].v,y:ys.reduce(function(a,b){return a+b},0)/ys.length,wRef:Math.max.apply(null,g.map(function(c){return c.w}))}});
 gs.sort(function(a,b){return a.y-b.y});
 return gs.map(function(g,i){
  var near=i===gs.length-1,spec=PLOWS[y],dir=g.v>0?1:-1;
  var w=spec.horse?g.wRef*(y===1905?.62:.62):g.wRef*(near?.86:.95);
  var sc=w/spec.sw,h=spec.sh*sc,hs=w/205*(spec.horse?1.3:1),hh=103*hs,hw=hh*206/146,hx=w+hw/2+14*hs;
  var ahead=spec.horse?(hx+hw/2-w):0; // how far the rig reaches past the blade
  // Put the plow in the middle of the widest gap between this lane's cars, so it travels with traffic and never meets a car.
  var ph=g.cars.map(function(c){return mod(c.x+PAD,LOOP)}).sort(function(a,b){return a-b}),best=-1,mid=0;
  for(var j=0;j<ph.length;j++){var a=ph[j],b=j+1<ph.length?ph[j+1]:ph[0]+LOOP,gap=b-a;if(gap>best){best=gap;mid=a+gap/2}}
  var x0=mod(mid-dir*ahead/2,LOOP)-PAD,pass=LOOP/Math.abs(g.v),every=Math.max(1,Math.round(330/pass));
  return {band:near?'near':'far',v:g.v,dir:dir,y:g.y,w:w,h:h,sc:sc,spec:spec,x0:x0,pass:pass,every:every,off:near?0:Math.floor(every/2),
   hs:hs,hh:hh,hw:hw,hx:hx,ahead:ahead,el:null}});
}
function buildPlow(L){
 var s=L.spec,b=div('actor plow',da);px(b,0,0,L.w,L.h);b.style.zIndex=String(Math.floor(L.y));b.style.display='none';
 var sh=div('shadow',b);px(sh,L.w*.04,L.h-12,L.w*.92+(s.horse?L.hx+L.hw*.4-L.w:0),26);
 var bodyImg=s.img+(s.mirrorText&&L.dir<0?'-l':'');warm(bodyImg);
 var body=div('body',b);px(body,0,0,L.w,L.h);body.style.backgroundImage='url("'+url(bodyImg)+'")'; // -l: door lettering pre-mirrored so it reads right when the truck faces left
body.style.backgroundSize=L.w+'px '+L.h+'px';
 L.hubs=s.hubs.map(function(q){var r=q[2]*L.sc,hb=div('hub',b),inner=div('',hb);px(hb,q[0]*L.sc-r,q[1]*L.sc-r,r*2,r*2);
  px(inner,-(q[0]*L.sc-r),-(q[1]*L.sc-r),L.w,L.h);inner.style.backgroundImage=body.style.backgroundImage;inner.style.backgroundSize=L.w+'px '+L.h+'px';return {el:hb,r:r}});
 if(s.horse){
  var hx0=L.hx-L.hw/2,tx=L.w*.75,ty=L.h-L.h*.61,ex=L.hx+49*L.hs,ey=L.h-L.hh*.69,tr=div('trace',b);
  px(tr,tx,ty,Math.hypot(ex-tx,ey-ty),2);tr.style.transform='rotate('+Math.atan2(ey-ty,ex-tx)+'rad)';
  L.horse=div('horse',b);px(L.horse,hx0,L.h-L.hh*146/144,L.hw,L.hh*146/144);L.horse.style.backgroundImage='url("'+url('horse')+'")';L.horse.style.backgroundSize=(L.hw*6)+'px 100%';
 }
 L.beacon=div('beacon',b);var bs=(s.horse?44:36)*L.w/420;px(L.beacon,s.lamp[0]*L.sc-bs/2,s.lamp[1]*L.sc-bs/2,bs,bs);
 L.pile=div('pile',b);px(L.pile,L.w*.9,L.h-L.w*.075,L.w*.24,L.w*.085);
 L.puffs=[];for(var i=0;i<7;i++)L.puffs.push(div('puff',b));
 L.body=body;L.el=b;L.st={};
}
function build(){
 if(!ready||!year||!PLOWS[year])return;
 lanes.forEach(function(L){if(L.el&&L.el.parentNode)L.el.parentNode.removeChild(L.el)});lanes=makeLanes(year);lanes.forEach(buildPlow);builtFor=year;
 if(PLOWS[year].horse)warm('horse');
}
function depth(age,cycle){var t=(age-8)/(cycle*.92-8);t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function drawLane(L,t,n){
 var ui=lanesUI[L.band],cycle=L.pass*L.every,u=L.x0+PAD+L.v*t,k=Math.floor(u/LOOP),active,start;
 if(L.dir>0){active=mod(k-L.off,L.every)===0;var ka=k-mod(k-L.off,L.every);start=(ka*LOOP-L.x0-PAD)/L.v}
 else{active=mod(k-L.off,L.every)===0;var kb=k+mod(L.off-k,L.every);start=((kb+1)*LOOP-L.x0-PAD)/L.v}
 var age=t-start,d=depth(age,cycle),X=u-k*LOOP-PAD,blade=X+L.dir*L.w/2;
 // fresh snow since the last plow, in four stacked stages
 for(var i=0;i<4;i++){var o=Math.max(0,Math.min(1,d*4-i)),q=Math.round(o*50)/50;set(ui,'o'+i,ui.lv[i],'opacity',String(q));set(ui,'v'+i,ui.lv[i],'visibility',q>0?'visible':'hidden')}
 if(active){ // the blade splits the lane: old deep snow ahead, bare road behind
  var ac='win '+(L.dir>0?'ahead-r':'ahead-l');if(ui.old.className!==ac)ui.old.className=ac;
  if(L.dir>0){clip(ui,'f',ui.fresh,0,blade);clip(ui,'o',ui.old,blade,SW)}else{clip(ui,'f',ui.fresh,blade,SW);clip(ui,'o',ui.old,0,blade)}
 }else{clip(ui,'f',ui.fresh,0,SW);clip(ui,'o',ui.old,0,0)}
 var nq=Math.round(n*25)/25,nf='brightness('+(.95-.33*nq).toFixed(2)+') sepia('+(.4*nq).toFixed(2)+') hue-rotate('+(-45*nq).toFixed(0)+'deg) saturate('+(1+.4*nq).toFixed(2)+')';set(ui,'flt',ui.band,'filter',nf);
 // the plow itself
 var e=L.el;if(!e)return;var vis=active&&X>-L.w-L.ahead-40&&X<SW+L.w+L.ahead+40;
 if(!vis){if(L.st.vis!==0){L.st.vis=0;e.style.display='none'}return}
 if(L.st.vis!==1){L.st.vis=1;e.style.display='block'}
 e.style.transform='translate('+(X-L.w/2).toFixed(1)+'px,'+(L.y-L.h).toFixed(1)+'px) scaleX('+L.dir+')';
 var f='brightness('+(1-.42*n).toFixed(2)+')';var fq='brightness('+(.95-.33*Math.round(n*25)/25).toFixed(2)+') sepia('+(.4*Math.round(n*25)/25).toFixed(2)+') hue-rotate('+(-45*Math.round(n*25)/25).toFixed(0)+'deg)';if(L.st.f!==f){L.st.f=f;L.pile.style.filter=fq;L.body.style.filter=f;L.hubs.forEach(function(h){h.el.style.filter=f});if(L.horse)L.horse.style.filter=f}
 var dist=Math.abs(L.v)*t;
 for(var j=0;j<L.hubs.length;j++){var hb=L.hubs[j];hb.el.style.transform='rotate('+((dist/hb.r)%(Math.PI*2)).toFixed(3)+'rad)'}
 if(L.horse){var fr=Math.floor(dist/(17*L.hs))%6;L.horse.style.backgroundPosition=(fr*20)+'% 0'}
 var pulse=.5+.5*Math.sin(t*6.3);L.beacon.style.opacity=String(((.25+.75*n)*(L.spec.horse?.55+.15*pulse:pulse)).toFixed(2));
 for(var p=0;p<L.puffs.length;p++){var ph=mod(t*1.3+p/L.puffs.length,1),sz=(8+ph*30)*Math.max(.6,L.w/420),pf=L.puffs[p];
  px(pf,L.w-6+ph*38*L.w/420-sz/2,L.h-6-Math.sin(ph*Math.PI)*(16+p*4)*L.w/420-sz/2,sz,sz);pf.style.opacity=String((.85*(1-ph)*(1-.35*n)).toFixed(2))}
}
var baseBuild=domBuild,baseDraw=domDraw;
domBuild=function(){baseBuild.apply(this,arguments);try{squareWheels();build()}catch(e){console.error('street snow build',e)}};
domDraw=function(t,n){baseDraw(t,n);try{if(builtFor!==year||!lanes.length||!lanes[0].el||!lanes[0].el.parentNode){squareWheels();build()}turnWheels(t);for(var i=0;i<lanes.length;i++)drawLane(lanes[i],t,n)}catch(e){console.error('street snow draw',e)}};
window.streetSnow={lanes:function(){return lanes},ui:lanesUI};
})();

/* Main Street as an old stop-motion Christmas special, with an original handmade-looking set and cast.
   The whole street moves in steps, eight new poses a second, each one held, the way puppets were shot one frame at a time.
   All positions come from the shared clock, so every TV shows the same moment. */
var clockFix=0,frames=0;
(function(){
'use strict';
var A=window.__puppetArt,M=window.__puppetMeta,Q=new URLSearchParams(location.search),HOST=Q.has('embed')&&window.parent!==window?window.parent:null,RATE=8,SW=1672,cue=Q.get('cue')||'auto',held=null,shift=+(Q.get('t')||0);
var ds=document.getElementById('dom-stage'),mod=function(n,m){return((n%m)+m)%m};
function rnd(a,b){var h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function div(p,z){var d=document.createElement('div');if(z!=null)d.style.zIndex=z;p.appendChild(d);return d}
function box(d,x,y,w,h){d.style.left=x+'px';d.style.top=y+'px';d.style.width=w+'px';d.style.height=h+'px'}
function pic(d,name,w,h){d.className='pic';d.style.backgroundImage='url("'+A[name]+'")';d.style.backgroundSize=w+'px '+h+'px'}
var nights=[];
function pair(p,name,x,y,w,h,sheetW){var a=div(p),b=div(p);box(a,x,y,w,h);box(b,x,y,w,h);a.style.left=b.style.left=x+'px';a.style.top=b.style.top=y+'px';pic(a,name,sheetW||w,h);pic(b,name+'-n',sheetW||w,h);nights.push(b);return[a,b]}
function set(e,k,v){if(e['_'+k]!==v){e['_'+k]=v;e.style[k]=v}}
function both(p,k,v){set(p[0],k,v);set(p[1],k,v)}

/* the set */
['set-day','set-night'].forEach(function(n,i){var im=new Image();im.className='plate';im.src=A[n];im.style.zIndex=0;ds.appendChild(im);if(i)nights.push(im)});
/* cotton snow on the road: tufts are laid down in five goes, then the plow clears it */
var road=div(ds,1);box(road,0,M.road.y,SW,M.road.h);road.style.overflow='hidden';
var layers=[1,2,3,4,5].map(function(i){return pair(road,'road'+i,0,0,SW,M.road.h)});

/* cast */
function actor(z){var d=div(ds,z);return d}
function puppet(name,scale,y,z){var m=M[name],w=m.w*scale,h=m.h*scale,b=actor(z);box(b,0,0,w,h);
 var sh=div(b);box(sh,w*.02,h-m.foot*scale-9,w*.96,17);pic(sh,'shadow',w*.96,17);
 var body=div(b);box(body,0,0,w,h);body.style.transformOrigin='50% 97%';
 return{b:b,body:body,p:pair(body,name,0,0,w,h,w*m.n),w:w,h:h,n:m.n,y:y,foot:m.foot*scale,seed:name.length*31+name.charCodeAt(1)}}
function pose(a,k,x,frame,dir,hop,tilt){
 var vis=x>-a.w&&x<SW+a.w;set(a.b,'display',vis?'block':'none');if(!vis)return;
 var j=rnd(k,a.seed)-.5,j2=rnd(k,a.seed+7)-.5;
 set(a.b,'transform','translate('+(x-a.w/2+j*1.3).toFixed(1)+'px,'+(a.y-a.h+a.foot).toFixed(1)+'px)');
 set(a.body,'transform','translateY('+(-(hop||0)+j2*.9).toFixed(1)+'px) scaleX('+dir+') rotate('+((tilt||0)+j2*1.5).toFixed(2)+'deg)');
 both(a.p,'backgroundPosition',(-mod(frame,a.n)*a.w).toFixed(2)+'px 0')}
/* the family and their dog: they stroll in, yellow throws a snowball, red ducks, it hits navy, who jumps and laughs;
   later they all stop and wave and the dog begs. After dark they are dimmed with one filter instead of a second set of
   pictures, to spare the TV's memory. */
var FS=1.06,FY=746,SOFT=[];
function member(name,back,z,late){var m=M[name],w=m.w*FS,h=m.h*FS,b=actor(z);box(b,0,0,w,h);var sh=div(b),sw=(name==='pup'?104:96)*FS;box(sh,m.ax*FS-sw/2,m.ay*FS-11,sw,17);pic(sh,'shadow',sw,17);
 var body=div(b);box(body,0,0,w,h);body.style.transformOrigin=(m.ax/m.w*100).toFixed(1)+'% 97%';pic(body,name,w*m.n,h);SOFT.push(body);
 return{b:b,body:body,m:m,w:w,back:back,late:late,seed:name.length*31+name.charCodeAt(1)}}
var GAP=165*M.ball.s*FS,FAM=[member('pup',0,46,0),member('navy',GAP,43,3),member('red',GAP*323/165,44,8),member('yellow',GAP*483/165,45,11)];
function scene(name){var m=M[name],w=m.w*FS,h=m.h*FS,b=actor(45);box(b,0,0,w,h);
 [0,165,323,483].forEach(function(q,i){var sw=(i?96:104)*FS,sh=div(b);box(sh,m.ax*FS-q*m.s*FS-sw/2,m.ay*FS-11,sw,17);pic(sh,'shadow',sw,17)});
 var parts=m.rows.map(function(r,i){var d=div(b);box(d,0,0,w,h);pic(d,name+i,w*m.c,h*r);SOFT.push(d);return d});return{b:b,m:m,w:w,h:h,parts:parts}}
var BALL=scene('ball'),WAVE=scene('wave');
function show(a,k,x,f,dir){var m=a.m,q=Math.floor(f/m.per),i=f%m.per;set(a.b,'display','block');set(a.b,'transformOrigin',(m.ax*FS).toFixed(1)+'px 0');
 set(a.b,'transform','translate('+(x-m.ax*FS+(rnd(k,5)-.5)*1.2).toFixed(1)+'px,'+(FY-m.ay*FS+(rnd(k,6)-.5)*.8).toFixed(1)+'px) scaleX('+dir+')');
 a.parts.forEach(function(d,j){set(d,'visibility',j===q?'visible':'hidden')});set(a.parts[q],'backgroundPosition',(-(i%m.c)*a.w).toFixed(2)+'px '+(-Math.floor(i/m.c)*a.h).toFixed(2)+'px')}
/* there and back over frames a..b, for laughing and waving on */
function sway(u,a,b){var n=b-a,v=mod(u,2*n);return a+(v<n?v:2*n-v)}
/* Santa joins them for the walk back, last in line, and waves and laughs with them at the stop */
function solo(name,z){var m=M[name],w=m.w*FS,h=m.h*FS,b=actor(z),sh,d;box(b,0,0,w,h);sh=div(b);box(sh,m.ax*FS-78,m.ay*FS-12,156,20);pic(sh,'shadow',156,20);d=div(b);box(d,0,0,w,h);d.style.transformOrigin=(m.ax/m.w*100).toFixed(1)+'% 97%';pic(d,name,w*m.c,h*m.rows);SOFT.push(d);return{b:b,d:d,sh:sh,m:m,w:w,h:h}}
var SANTA=solo('santa',44),HELLO=solo('hello',44),SBACK=GAP*483/165+172;
function putSolo(a,k,x,f,dir){var m=a.m,on=x>-a.w&&x<SW+a.w;set(a.b,'display',on?'block':'none');if(!on)return;
 set(a.b,'transform','translate('+(x-m.ax*FS+(rnd(k,11)-.5)*1.2).toFixed(1)+'px,'+(FY-m.ay*FS).toFixed(1)+'px)');set(a.d,'transform','translateY('+((rnd(k,12)-.5)*.9).toFixed(1)+'px) scaleX('+dir+') rotate('+((rnd(k,13)-.5)*1.2).toFixed(2)+'deg)');
 set(a.d,'backgroundPosition',(-(f%m.c)*a.w).toFixed(2)+'px '+(-Math.floor(f/m.c)*a.h).toFixed(2)+'px')}
function helloAt(u,n){var e=n-u;return u<2?u:u<6?2+u%2:u<18?u-2:e<=2?e-1:e<=5?2+u%2:e===6?4:e===7?5:sway(u-18+16,16,23)}
/* Santa's own team, our own puppets: a very big sleepy one in front with fairy lights caught in the antlers, who never
   notices them; a short cheerful one who carries the parcels and hops; and a lanky one in earmuffs who looks at everything.
   Their pictures face left, the way they walk. */
function deer(name,back,slow,sw){var a=solo(name+'-walk',44),b=solo(name+'-rest',44),o={walk:a,rest:b,back:SBACK+back,slow:slow,seed:sw};
 [a,b].forEach(function(q){var sh=q.sh;box(sh,q.m.ax*FS-sw/2,q.m.ay*FS-13,sw,20);sh.style.backgroundSize=sw+'px 20px';
  if(q.m.b){q.g=[];for(var i=0;i<15;i++){var g=['red','gold','green','blue'].map(function(c){var d=div(q.d);box(d,-15,-15,30,30);pic(d,'glow-'+c,30,30);d.style.display='none';return d});q.g.push(g)}}});return o}
var TEAM=[deer('big',236,.5,215),deer('stout',462,1,150),deer('lanky',664,.7,160)];
function putDeer(a,o,k,x,f){var m=a.m,on=x>-a.w&&x<SW+a.w;set(a.b,'display',on?'block':'none');if(!on)return;
 set(a.b,'transform','translate('+(x-m.ax*FS+(rnd(k,o.seed)-.5)*1.2).toFixed(1)+'px,'+(FY-m.ay*FS).toFixed(1)+'px)');set(a.d,'transform','translateY('+((rnd(k,o.seed+1)-.5)*.9).toFixed(1)+'px) rotate('+((rnd(k,o.seed+2)-.5)*.9).toFixed(2)+'deg)');
 set(a.d,'backgroundPosition',(-(f%m.c)*a.w).toFixed(2)+'px '+(-Math.floor(f/m.c)*a.h).toFixed(2)+'px');
 if(a.g){var B=m.b[f],blink=(k>>2)&1;a.g.forEach(function(g,i){var q=B[i];g.forEach(function(d,c){var lit=q&&q[0]===c&&((c===0||c===3)?blink:!blink);set(d,'display',lit?'block':'none');if(lit)set(d,'transform','translate('+(q[1]*FS).toFixed(0)+'px,'+(q[2]*FS).toFixed(0)+'px)')})})}}
/* at the stop: a long slow yawn, happy little hops, and a good look round */
var REST=[function(u,n){return u<12?u>>3:u<32?1+(u-12>>1):u<36?11:n-u<=3?0:sway((u-36)>>2,12,15)},function(u,n){return u<6||n-u<=2?0:1+(u-6)%15},function(u,n){return n-u<=2?0:sway(u>>1,0,15)}];
function team(k,act,u,n,x){TEAM.forEach(function(o,i){var w=act==='walk';if(!act){set(o.walk.b,'display','none');set(o.rest.b,'display','none');return}
 set((w?o.rest:o.walk).b,'display','none');putDeer(w?o.walk:o.rest,o,k,x+o.back,w?Math.floor(mod(k*o.slow,o.walk.m.n)):REST[i](u,n))})}
var FSTEP=9,STOP=590,LEG=[[73,'walk',-67,1],[104,'ball',STOP,1],[78,'walk',STOP,1],[72,'wave',1292,1],[92,'walk',1292,1],[12,''],[157,'walk',1743,-1],[84,'wave',330,-1],[185,'walk',330,-1],[8,'']],FC=LEG.reduce(function(a,b){return a+b[0]},0);
/* the snowball itself once it leaves the mitten, where it bursts, and the cotton that is shaken off */
function tuft(s,z){var d=div(ds,z),p=pair(d,'flakes',0,0,s,s,s*M.flakes);box(d,0,0,s,s);d.style.display='none';return{d:d,p:p,s:s}}
var flying=div(ds,47),drop=[],ARC={15:[170,581],16:[177,583],17:[179,585],18:[290,540],19:[349,503],20:[407,516],21:[440,566]};box(flying,0,0,34,34);pic(flying,'ball9',34,34);SOFT.push(flying);
for(var i=0;i<24;i++){var ds2=tuft(12+rnd(i,51)*19,i%4?47:42);both(ds2.p,'backgroundPosition',(-(i%6)*ds2.s)+'px 0');ds2.burst=i<15;ds2.x=430+rnd(i,52)*75;ds2.y=560+rnd(i,53)*60;ds2.t=ds2.burst?21:25+Math.floor(rnd(i,54)*4);ds2.a=rnd(i,55)*6.28;ds2.r=6+rnd(i,56)*11;drop.push(ds2)}
function snowball(f){var c=ARC[f];set(flying,'display',c?'block':'none');if(c)set(flying,'transform','translate('+(c[0]-17)+'px,'+(c[1]-17)+'px) rotate('+f*70+'deg)'+(f===21?' scale(.8)':''));
 drop.forEach(function(q,i){var u=f-q.t,on=f>=0&&u>=0,x,y;
  if(on&&q.burst){u++;x=458+Math.cos(q.a)*u*q.r-u*3;y=574+Math.sin(q.a)*u*q.r*.8-u*6+u*u*2.6}else if(on){x=q.x+(q.x-467)*u*.12;y=q.y+u*5+u*u*3.4}
  if(on&&y>738){on=u<16;y=738}set(q.d,'display',on?'block':'none');if(on)set(q.d,'transform','translate('+(x-q.s/2).toFixed(0)+'px,'+(y-q.s/2).toFixed(0)+'px) rotate('+(i*50+Math.min(u,8)*20)%360+'deg)')})}
function family(k){
 var u=mod(k,FC),i=0;while(u>=LEG[i][0]){u-=LEG[i][0];i++}
 var L=LEG[i],act=L[1],dir=L[3],x=L[2]+(act==='walk'?dir*u*FSTEP:0);
 FAM.forEach(function(a,j){var px=x-dir*a.back,vis=act==='walk'&&px>-a.w&&px<SW+a.w;set(a.b,'display',vis?'block':'none');if(!vis)return;
  var m=a.m,j1=rnd(k,a.seed)-.5,j2=rnd(k,a.seed+7)-.5;set(a.b,'transform','translate('+(px-m.ax*FS+j1*1.3).toFixed(1)+'px,'+(FY-m.ay*FS).toFixed(1)+'px)');
  set(a.body,'transform','translateY('+(j2*.9).toFixed(1)+'px) scaleX('+dir+') rotate('+(j2*1.4).toFixed(2)+'deg)');set(a.body,'backgroundPosition',(-mod(k+a.late,m.n)*a.w).toFixed(2)+'px 0')});
 if(act==='ball')show(BALL,k,x,u<40?u:sway(u-39,33,39),dir);else set(BALL.b,'display','none');
 if(act==='wave')show(WAVE,k,x,u<32?u:sway(u-31+5,26,31),dir);else set(WAVE.b,'display','none');
 if(act==='walk'&&dir<0)putSolo(SANTA,k,x+SBACK,mod(k,SANTA.m.n),dir);else set(SANTA.b,'display','none');
 if(act==='wave'&&dir<0)putSolo(HELLO,k,x+SBACK,helloAt(u,L[0]),dir);else set(HELLO.b,'display','none');
 team(k,dir<0?act:'',u,L[0],x);snowball(act==='ball'?u:-1)}
/* the other townspeople: one of each, never two alike on the street */
var FOLK=[[puppet('gent',.96,738,38),7,1,3100,300],[puppet('lady',.96,734,34),7.2,-1,2900,1500],[puppet('boy',.96,748,48),8,1,3700,2050],[puppet('mail',.96,740,40),7.4,-1,3300,2500]];
function folk(k){FOLK.forEach(function(q){var L=q[3],d=mod(k*q[1]+q[4],L)-160;pose(q[0],k,q[2]>0?d:SW-d,k,q[2],0,0)})}

/* toy cars, one lane, all heading left (driver on the street side, the American way) */
var CSTEP=12,LOOP=2904,EVERY=5,laps=LOOP/CSTEP;
function toy(name,width,z){var m=M[name],s=width/m.w,h=m.h*s,b=actor(z);box(b,0,0,width,h);var sh=div(b);box(sh,-6,m.base*s-15,width+12,26);pic(sh,'shadow',width+12,26);
 var body=div(b);box(body,0,0,width,h);body.style.transformOrigin='50% 90%';pair(body,name,0,0,width,h);
 var wh=m.wheels.map(function(q,j){var R=q[2]*s,d=div(b);box(d,q[0]*s-R,q[1]*s-R,R*2,R*2);pair(d,name+'-w'+j,0,0,R*2,R*2);return{d:d,r:R}});
 if(name==='sedan'){var c=M.wreath,o=div(b);box(o,0,0,width,h);pair(o,'wreath',c.x*s,c.y*s,c.w*s,c.h*s)}
 return{b:b,body:body,wh:wh,w:width,h:h,s:s,base:m.base*s,name:name}}
var wagon=toy('wagon',322,60),sedan=toy('sedan',326,60),plow=toy('plow',338,60),ROADY=842;
var pile=div(plow.b);box(pile,-54,plow.base-98,148,167);var pilep=pair(pile,'pile',0,0,148,167,148*4);
var beacon=div(plow.b);box(beacon,398*plow.s-34,18*plow.s-34,68,68);pic(beacon,'glow-gold',68,68);
function drive(c,k,x){var vis=x>-c.w-120&&x<SW+80;set(c.b,'display',vis?'block':'none');if(!vis)return;
 var j=rnd(k,c.w)-.5,up=[0,1.6,.4,1.1][mod(k,4)];
 set(c.b,'transform','translate('+(x+j).toFixed(1)+'px,'+(ROADY-c.base).toFixed(1)+'px)');
 set(c.body,'transform','translateY('+(-up).toFixed(1)+'px) rotate('+((rnd(k,c.w+3)-.5)*.7).toFixed(2)+'deg)');
 c.wh.forEach(function(w){set(w.d,'transform','rotate('+(-(k*CSTEP/w.r)%(Math.PI*2)).toFixed(3)+'rad)')})}
function traffic(k){
 function at(off){return SW+60-(mod(k*CSTEP+off,LOOP))}
 drive(wagon,k,at(1040));drive(sedan,k,at(2010));
 var run=k*CSTEP,lap=Math.floor(run/LOOP),turn=mod(lap,EVERY)===0,x=turn?at(0):-9999;drive(plow,k,x);
 if(turn){both(pilep,'backgroundPosition',(-mod(k>>1,4)*148)+'px 0');set(beacon,'opacity',[.9,.5,.15,.5][mod(k>>1,4)])}
 /* snow on the road */
 var blade=x+38*plow.s,since=mod(k,laps*EVERY)-(SW+60)/CSTEP,pass=turn&&blade>-20;
 var d=pass?5:Math.max(0,since)/(laps*EVERY-SW/CSTEP-20)*5.4;
 set(road,'width',pass?Math.max(0,Math.min(SW,Math.round(blade)))+'px':SW+'px');
 for(var i=0;i<5;i++){var on=pass?(i===4?1:0):Math.max(0,Math.min(1,Math.floor((d-i)*5)/5));both(layers[i],'visibility',on>0?'visible':'hidden');set(layers[i][0],'opacity',on);layers[i][1]._f=on}}

/* cotton tufts and a few paper snowflakes, dropped a little further each frame */
var flakes=[];for(var i=0;i<84;i++){var paper=i%9===0,s=paper?20+rnd(i,5)*10:11+Math.pow(rnd(i,5),2)*21,f=div(ds,s>17||i%3?70:20);box(f,0,0,s,s);var fp=pair(f,'flakes',0,0,s,s,s*M.flakes);both(fp,'backgroundPosition',(-(paper?6+i%2:i%6)*s)+'px 0');flakes.push({f:f,s:s,x:rnd(i,1)*SW,y:rnd(i,2)*980,v:(paper?5:4)+s*.24,q:rnd(i,3)*6.28})}
function snowfall(k){for(var i=0;i<flakes.length;i++){var a=flakes[i],y=mod(a.y+k*a.v,990)-30,x=mod(a.x+Math.sin(k*.17+a.q)*16+k*.9,SW+40)-20;set(a.f,'transform','translate('+x.toFixed(0)+'px,'+y.toFixed(0)+'px) rotate('+Math.round(mod(k*(i%2?7:-6)+i*40,360))+'deg)')}}

/* bulbs on the tree and under the marquee */
var BULB=[[616,411,1],[661,398,0],[684,487,3],[601,505,3],[581,446,3],[598,565,2],[655,533,2],[703,602,2],[640,549,0],[598,586,1],[679,621,1],[613,684,1],[560,583,0],[697,697,0],[616,625,0],[654,664,1],[548,640,2],[572,515,1]],TINT=['gold','red','green','blue'],lamps=[];
BULB.forEach(function(q){var d=div(ds,3);box(d,q[0]-15,q[1]-55,30,30);pic(d,'glow-'+TINT[q[2]],30,30);lamps.push(d)});
var star=div(ds,3);box(star,585,248,82,82);pic(star,'glow-gold',82,82);
var chase=[];for(i=0;i<13;i++){var cx=704+i*16.6,cy=482+Math.sin(i/12*Math.PI)*9,c=div(ds,3);box(c,cx-13,cy-13,26,26);pic(c,'glow-gold',26,26);chase.push(c)}
function bulbs(k,n){lamps.forEach(function(d,i){set(d,'opacity',(mod((k>>2)+i*5,7)<4?.35+.6*n:.05+.12*n).toFixed(2))});set(star,'opacity',(.25+.45*n+.12*rnd(k>>1,9)).toFixed(2));
 chase.forEach(function(d,i){set(d,'opacity',(mod(i-(k>>1),3)===0?.55+.45*n:.08).toFixed(2))})}

/* studio lamps that breathe a little from frame to frame, through a slightly dark-cornered lens */
var lens=div(ds,90);box(lens,0,0,SW,941);pic(lens,'vignette',SW,941);
var dim=div(ds,89);box(dim,0,0,SW,941);dim.style.background='#1a0d06';
function lampsBreathe(k){var r=rnd(k,77);set(dim,'opacity',(r>.93?.075:r*.035).toFixed(3));set(lens,'opacity',(.86+.14*rnd(k,78)).toFixed(2))}

var smooth=function(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
var part=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'numeric',hourCycle:'h23'}),tm=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit',second:'2-digit',hour12:true});
function lighting(t){if(cue==='day')return 0;if(cue==='night')return 1;var a=part.formatToParts(new Date(t)),g=function(n){return+a.find(function(x){return x.type===n}).value},h=g('hour')+g('minute')/60;return Math.max(0,Math.min(1,1-smooth((h-6.5)/1.4)+smooth((h-16.25)/1.6)))}
var lastN=-1;
function night(n){n=Math.round(n*50)/50;for(var i=0;i<nights.length;i++){var e=nights[i],v=e._f==null?n:n*e._f;set(e,'opacity',v)}var fl=n>0?'brightness('+(1-.38*n).toFixed(3)+') saturate('+(1-.12*n).toFixed(3)+')':'none';for(i=0;i<SOFT.length;i++)set(SOFT[i],'filter',fl);lastN=n}
function shoot(k,n){family(k);folk(k);traffic(k);snowfall(k);bulbs(k,n);lampsBreathe(k);night(n);frames++}
var last=-1,over=false,clockEl=document.getElementById('clock'),mean=0,peak=0;
function tick(){if(over)return;requestAnimationFrame(tick);step()}
function step(){var t=HOST?HOST.sharedNow():Date.now()+clockFix,k=held==null?Math.floor((t/1000%86400+shift)*RATE):held;if(k===last)return;last=k;
 var a=performance.now();shoot(k,HOST?HOST.lighting(t):lighting(t));var d=performance.now()-a;mean+=(d-mean)/frames;peak=Math.max(peak,d);var s=tm.format(new Date(t));if(clockEl.textContent!==s)clockEl.textContent=s}
/* shared clock, the same way the street reads it */
function sync(){if(!/^https?:$/.test(location.protocol))return;var r=[],prev=null,n=0;(function ask(){var a=Date.now(),q=new XMLHttpRequest();q.open('HEAD',location.pathname+'?clock='+a,true);q.onload=function(){var b=Date.now(),d=Date.parse(q.getResponseHeader('Date')||'');n++;if(d>0){if(prev&&d>prev.d&&d-prev.d<=1000)r.push(d-(prev.b+a)/2);prev={b:b,d:d}}if(r.length>=3||n>=60){if(r.length){r.sort(function(x,y){return x-y});var o=r[(r.length-1)>>1];if(Math.abs(o)<3600000)clockFix=o}return}setTimeout(ask,90)};q.onerror=function(){};q.send()})()}
if(!HOST&&!Q.has('nosync')){sync();setInterval(sync,30*60000)}
Promise.all(Object.keys(A).map(function(n){return new Promise(function(ok){var im=new Image();im.onload=im.onerror=ok;im.src=A[n]})})).then(function(){document.getElementById('status').style.display='none';window.puppetStreet.ready=true;requestAnimationFrame(tick)});
window.puppetStreet={ready:false,now:function(){last=-1;step()},stop:function(){over=true},at:function(k){held=k;last=-1},cue:function(c){cue=c;last=-1},familyCycle:FC,rate:RATE,metrics:function(){return{frames:frames,meanMs:mean,peakMs:peak}}};
})();

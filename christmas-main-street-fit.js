/* TV fit fix (Rj, Dec 19 2026: "You see how it's too zoomed in?"). On the TVs the street showed about 1.8x too close:
   Pin HQ cut to "IQ", W. T. Grant cut off, the theater sign cut at the top. The page sized the street from
   window.innerWidth/innerHeight, which TV Bro can report differently from the screen it actually draws.
   This measures the real screen with a full-screen probe element and fits the whole 1672x941 street to it,
   then checks again every 2 seconds in case the TV browser settles its size late. */
(function(){
var W=1672,H=941,ds=document.getElementById('dom-stage');if(!ds)return;
var pr=document.createElement('div');pr.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;visibility:hidden;pointer-events:none';
document.body.appendChild(pr);
function fit(){if(!document.body.classList.contains('tv-dom'))return;var r=pr.getBoundingClientRect();if(!(r.width>0&&r.height>0))return;
  var k=Math.max(r.width/W,r.height/H),t='translate(-50%,-50%) scale('+k.toFixed(5)+')';
  ds.style.left=(r.width/2)+'px';ds.style.top=(r.height/2)+'px';ds.style.position='fixed';
  if(ds.style.transform!==t)ds.style.transform=t;}
window.addEventListener('resize',function(){setTimeout(fit,0);});
if(window.visualViewport)visualViewport.addEventListener('resize',function(){setTimeout(fit,0);});
var dg=null;if(/fitdiag/.test(location.hash)){dg=document.createElement('div');dg.style.cssText='position:fixed;left:10px;top:10px;z-index:99999;background:#000c;color:#ff0;font:20px monospace;padding:8px;white-space:pre';document.body.appendChild(dg);}
function diag(){if(!dg)return;var r=pr.getBoundingClientRect(),d=document.documentElement;dg.textContent='inner '+innerWidth+'x'+innerHeight+'\nprobe '+Math.round(r.width)+'x'+Math.round(r.height)+'\nclient '+d.clientWidth+'x'+d.clientHeight+'\nscreen '+screen.width+'x'+screen.height+' dpr '+devicePixelRatio+'\nvv '+(window.visualViewport?Math.round(visualViewport.width)+'x'+Math.round(visualViewport.height)+' s'+visualViewport.scale:'-')+'\n'+ds.style.transform;}
setInterval(function(){fit();diag();},2000);setTimeout(fit,0);setTimeout(fit,500);
})();
/* Sales ticker (Rj, Dec 19 2026: "I need the ticker"): the same GoPinPro numbers crawl as the old frame (ticker.js),
   along the bottom edge; the decade plaque moves to the top (Rj, Dec 14: plaques on top, "The ticket stays at the bottom").
   ticker.js needs a #stage box and the --u / --f sizes the old frame had; the TV's saved board key works unchanged. */
(function(){
if(document.getElementById('stage'))return;
var css=document.createElement('style');
css.textContent=':root{--u:min(1vw,1.7778vh);--f:0px}'+
  '#stage{position:fixed;left:0;top:0;right:0;bottom:0;z-index:50;pointer-events:none}'+
  '#stage .ticker{bottom:0;left:0;right:0;--u:min(2vw,3.5556vh);background:linear-gradient(to bottom,rgba(34,25,16,.9),rgba(22,16,10,.94))}'+ /* Rj, Dec 25 2026: "Put ticker in front": near-solid strip so walkers don't show through the words */ /* Rj, Dec 25 2026: "The ticker needs to be bigger": 2x */
  '#plaque .ticker{display:none!important}'+
  '#plaque{top:0!important;bottom:auto!important;background:linear-gradient(rgba(10,13,18,.87),transparent)!important}';
document.head.appendChild(css);
var st=document.createElement('div');st.id='stage';document.body.appendChild(st);
})();
/* Fewer repeat walkers (Rj, Dec 19 2026: "There's too many of the same guy walking", "Way too many of the same guy").
   Most decades have only three walker drawings (man, man in navy, family) used ten times over. Keep each
   drawing once, plus a second family, so the street never shows the same man twice at once. */
(function(){
try{
  var y;for(y in ERAS){var seen={},keep=[];ERAS[y].people.forEach(function(q){var n=seen[q.k]||0,max=q.k==='family'?2:1;if(n<max){keep.push(q);seen[q.k]=n+1;}});ERAS[y].people=keep;}
  if(ready&&year&&people.length>ERAS[year].people.length){people=ERAS[year].people;if(domMode)domBuild();}
}catch(e){}
})();
/* Hubcaps (Rj, Dec 19 2026: "The hubcaps are weird looking", then "These wheels don't turn at all"): the spinning hubcaps
   are back on, now kept round and turning the right way; see christmas-main-street-snow.js. */
;(function(){try{if(typeof facts==='function'){facts=function(){const e=ERAS[year];return ['Now playing at the '+e.name+': '+e.film,'Christmas gifts, bright windows and winter snow','Main Street in the '+decadeLabel(year)]}}}catch(e){}})();

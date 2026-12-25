/* The 1960s hour as a handmade stop-motion puppet set.
   While the street is on its 1960s, christmas-main-street-puppets.html runs in a frame laid exactly over the painted street, inside
   #dom-stage, so the TV fit, the music, the top line and the sales ticker all carry on untouched. The painted 1960s loads first and
   stays as the understudy: it shows until the puppets are ready, and comes back if they ever fail to load. The frame, with all its
   pictures, is thrown away as soon as the hour is over.
   The New Year's Eve show (Dec 31, 6 PM to 2 AM Eastern) is fitted to the painted rooftops, so the painted 1960s plays that night.
   &puppets=off in the address turns the puppets off. &year=1965 shows them right away. */
(function(){
'use strict';
if(typeof domMode==='undefined'||!domMode||/[?&]puppets=off/.test(location.search))return;
var ds=document.getElementById('dom-stage'),HR=3600e3,fr=null,on=false,born=0,sleepUntil=0;if(!ds)return;
var css=document.createElement('style');css.textContent='#puppet-frame{position:absolute;left:0;top:0;width:1672px;height:941px;border:0;z-index:2000;visibility:hidden;background:transparent;pointer-events:none}'+
 '#dom-stage.puppets>#puppet-frame{visibility:visible}#dom-stage.puppets>*:not(#puppet-frame){display:none!important}';document.head.appendChild(css);
function party(){var d=new Date(sharedNow()-5*HR),m=d.getUTCMonth(),n=d.getUTCDate(),h=d.getUTCHours()+d.getUTCMinutes()/60;return m===11&&n===31&&h>=17.95||m===0&&n===1&&h<2.1}
function drop(){on=false;ds.classList.remove('puppets');if(!fr)return;try{fr.contentWindow.puppetStreet&&fr.contentWindow.puppetStreet.stop()}catch(e){}fr.src='about:blank';if(fr.parentNode)fr.parentNode.removeChild(fr);fr=null}
function check(){try{
 var want=ready&&year===1965&&targetYear(sharedNow())===1965&&!party();
 if(!want){if(fr)drop();return}
 if(!fr){if(Date.now()<sleepUntil)return;fr=document.createElement('iframe');fr.id='puppet-frame';fr.setAttribute('scrolling','no');fr.setAttribute('aria-hidden','true');fr.src='christmas-main-street-puppets.html?embed&v=1';born=Date.now();ds.appendChild(fr);return}
 if(!on){var p=null;try{p=fr.contentWindow.puppetStreet}catch(e){}
  if(p&&p.ready){p.now();on=true;ds.classList.add('puppets')}
  else if(Date.now()-born>90000){drop();sleepUntil=Date.now()+10*60000}}
}catch(e){console.error('puppets',e);drop();sleepUntil=Date.now()+10*60000}}
/* the painted street rests while the puppets are on; the frame count goes on, because the music listens to it */
var draw0=domDraw;domDraw=function(t,n){if(on){frames++;return}draw0(t,n)};
setInterval(check,500);
window.puppetHost={state:function(){return{frame:!!fr,on:on,party:party()}}};
})();

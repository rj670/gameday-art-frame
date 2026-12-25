/* Light Christmas jazz for Christmas on Main Street (Rj, Dec 19 2026: "Put the light jazz on it").
   The same 22 slow carols, in the same shared order and on the same shared clock as the old frame, so every TV plays
   the same song at the same moment. Playing sound also keeps the TVs from going to sleep after 10 idle minutes.
   If the browser blocks sound until a key press, the first OK, click or key starts it. */
(function(){
var WM="https://upload.wikimedia.org/wikipedia/commons/",IC="https://incompetech.com/music/royalty-free/mp3-royaltyfree/";
function wm(dir,name){return WM+dir+"/"+encodeURIComponent(name.replace(/ /g,"_"));}
function ic(name){return IC+encodeURIComponent(name);}
function wt(dir,name){var f=encodeURIComponent(name.replace(/ /g,"_"));return WM+"transcoded/"+dir+"/"+f+"/"+f+".mp3";}
var SONGS=[["jazz2.mp3",161.176,.76],["jazz3.mp3",247.51,1.06],
  [wm("6/6c","Away in a Manger - Airmen of Note - United States Air Force Band.mp3"),340.035,1],
  [wm("3/3a","O Come, O Come Emmanuel - Diplomats - United States Air Force Band.mp3"),279.724,.26],
  [ic("Silent Night.mp3"),131.147,1.13],
  [ic("Oh Holy Night.mp3"),242.155,1.06],
  [ic("Bethlehem.mp3"),106.453,.64],
  [ic("Angels We Have Heard (piano).mp3"),244.062,.97],
  [ic("Angels We Have Heard.mp3"),145.506,.42],
  [ic("It Came Upon a Midnight Clear.mp3"),265.587,1.48],
  [ic("Jingle Bells Calm.mp3"),142.054,2.14],
  [ic("Jesu.mp3"),193.28,.54],
  [ic("Adeste Fideles Waltz.mp3"),139.827,1.53],
  [ic("Dance Of The Sugar Plum Fairies.mp3"),106.279,1.05],
  [wm("2/21","Audionautix-com-ccby-awayinamanger.mp3"),188.036,.65],
  [wt("f/f8","Wooden Christmas Music Box Mark Robotham 2021.opus"),224.734,1.24],
  [wt("8/83","Greensleeves for solo piano.wav"),129.451,.56],
  [wt("c/c5","Cicha noc - instrumental.wav"),214.559,.54],
  [wt("8/82","Jezus malusieńki - instrumental.flac"),241.075,.62],
  [wt("e/e6","Wśród nocnej ciszy - instrumental.flac"),153.86,.51],
  [wt("b/be","Anioł pasterzom mówił - instrumental.wav"),193.799,.79],
  [wt("7/76","Gore gwiazda Jezusowi - instrumental.wav"),230.548,.42]];
/* The playing order: sixteen shuffled passes through all the songs (about 11 hours), worked out the same way on every TV,
   so both play the same song at the same moment. A song never plays twice in a row, also where one pass meets the next
   and where the 11 hours start over. */
var CAROLS=[],CAROL_LEN=[],CAROL_GAIN=[];
(function(){var seed=20261201;
  function rnd(){seed=(seed+0x6D2B79F5)|0;var t=Math.imul(seed^(seed>>>15),1|seed);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;}
  var n=SONGS.length,P=16,first=-1,last=-1;
  /* two versions of the same carol (Angels We Have Heard on High; Away in a Manger; Silent Night / Cicha noc) never play one after the other */
  function ang(k){if(k<0)return "";var f=decodeURIComponent(SONGS[k][0]);return /Angels/.test(f)?"angels":/Away.in.a.Manger|awayinamanger/i.test(f)?"away":/Silent Night|Cicha.noc/i.test(f)?"silent":"";}
  function same(a,b){var x=ang(a);return x!==""&&x===ang(b);}
  function twin(o,prev){if(same(prev,o[0]))return true;for(var k=1;k<o.length;k++)if(same(o[k-1],o[k]))return true;return false;}
  for(var p=0;p<P;p++){var o=[],i;for(i=0;i<n;i++)o.push(i);
    for(var g=0;g<100;g++){for(i=n-1;i>0;i--){var k=Math.floor(rnd()*(i+1)),t=o[i];o[i]=o[k];o[k]=t;}
      if(o[0]!==last&&(p<P-1||o[n-1]!==first)&&!twin(o,last))break;}
    if(p===0)first=o[0];last=o[n-1];
    for(i=0;i<n;i++){CAROLS.push(SONGS[o[i]][0]);CAROL_LEN.push(SONGS[o[i]][1]);CAROL_GAIN.push(SONGS[o[i]][2]||1);}}})();

var EPOCH=Date.UTC(2026,11,1),BASE_VOL=.4;
function now(){var f=0;try{if(typeof clockFix==="number")f=clockFix;}catch(e){}return Date.now()+f;}
function spot(ms){var tot=0,i;for(i=0;i<CAROL_LEN.length;i++)tot+=CAROL_LEN[i];var p=((ms-EPOCH)/1000)%tot;
  for(i=0;i<CAROL_LEN.length;i++){if(p<CAROL_LEN[i])return{i:i,at:p};p-=CAROL_LEN[i];}return{i:0,at:0};}
var audio=new Audio(),ix=-1,seekTo=-1,lastSeek=0,bad={},filler=-1,lastT=-1,lastMove=Date.now(),cur="";audio.preload="auto";
window.gafMusic=audio;window.gafMusicSync=function(){ix=-1;filler=-1;playSynced();};
function setRate(r){if(Math.abs(audio.playbackRate-r)<.002)return;try{audio.preservesPitch=true;}catch(e){}try{audio.playbackRate=r;}catch(e){}}
/* Stay out of the way of other apps (Rj, Dec 25: the basement TV kept pausing on Netflix). The music plays only while the
   street is really on the screen. If something else pauses it, it stays quiet until the street is shown again or someone taps.
   A TV browser may not say that it is covered, so a street that has stopped drawing for 4 seconds counts as covered too. */
var yielded=false,covered=false,own=false,seenFrames=-1,idle=0;
function ok(){return !document.hidden&&!covered&&!yielded;}
window.gafMusicOK=ok;
function hush(){if(!audio.paused){own=true;audio.pause();}}
function shown(){yielded=false;covered=false;idle=0;if(ok()&&audio.paused)playSynced();}
audio.addEventListener("pause",function(){if(own){own=false;return;}if(audio.ended||!audio.paused)return;yielded=true;});
audio.addEventListener("playing",function(){own=false;yielded=false;});
function drawn(){try{return typeof frames==="number"?frames:-1;}catch(e){return -1;}}
setInterval(function(){var f=drawn();if(f<0)return;
  if(f!==seenFrames){seenFrames=f;idle=0;if(covered&&!document.hidden)shown();}
  else if(++idle>=2&&!covered){covered=true;hush();}},2000);
function go(){if(!ok())return;lastMove=Date.now(); /* a pause is not a stall */
  var p=audio.play();if(p&&p.catch)p.catch(function(){});}
/* A song that stalls or fails on this TV is skipped for the rest of its slot: the next song plays from its start
   until the shared clock reaches the next song, then the TVs line up again (Rj, Dec 20: music went silent on one song). */
function playFiller(i,from){var k=(from+1)%CAROLS.length,g=0;while(bad[CAROLS[k]]&&g++<CAROLS.length)k=(k+1)%CAROLS.length;
  filler=i;ix=k;cur=CAROLS[k];seekTo=-1;setRate(1);audio.volume=Math.min(1,BASE_VOL*(CAROL_GAIN[k]||1));audio.src=CAROLS[k];lastMove=Date.now();lastT=-1;go();}
function playSynced(){if(!ok()||window.gafMusicHold)return; /* Auld Lang Syne has the player at New Year (christmas-main-street-nye.js) */
  var x=spot(now());
  if(bad[CAROLS[x.i]]){if(filler===x.i&&!audio.paused)return;playFiller(x.i,x.i);return;}
  filler=-1;
  if(x.i===ix&&audio.readyState>0){try{audio.currentTime=x.at;}catch(e){}go();return;}
  ix=x.i;cur=CAROLS[ix];seekTo=x.at;setRate(1);audio.volume=Math.min(1,BASE_VOL*(CAROL_GAIN[ix]||1));audio.src=CAROLS[ix];lastMove=Date.now();lastT=-1;go();}
audio.addEventListener("loadedmetadata",function(){if(seekTo>=0){var x=spot(now());if(x.i===ix){try{audio.currentTime=x.at;}catch(e){}}seekTo=-1;}});
audio.addEventListener("ended",function(){if(filler>=0&&spot(now()).i===filler){playFiller(filler,ix);return;}playSynced();});
audio.addEventListener("error",function(){if(window.gafMusicHold)return;if(cur)bad[cur]=1;setTimeout(playSynced,1000);});
audio.addEventListener("timeupdate",function(){if(audio.currentTime!==lastT){lastT=audio.currentTime;lastMove=Date.now();}});
function resync(){if(!ok()||window.gafMusicHold)return;var t0=Date.now();
  /* stuck: not moving for 15 s while it should be playing */
  if(!audio.paused&&t0-lastMove>15000){if(cur)bad[cur]=1;lastMove=t0;playSynced();return;}
  if(audio.paused){playSynced();return;}
  var x=spot(now());
  if(filler>=0){if(x.i!==filler)playSynced();return;}
  if(audio.readyState<2)return;
  if(x.i!==ix){playSynced();return;}
  var d=x.at-audio.currentTime,t=Date.now();
  if(Math.abs(d)>3&&t-lastSeek>60000){lastSeek=t;setRate(1);try{audio.currentTime=x.at+.05;}catch(e){}return;}
  if(Math.abs(d)<.08){setRate(1);return;}setRate(1+Math.max(-.03,Math.min(.03,d/12)));}
setInterval(resync,5000);
function unlock(){yielded=false;if(audio.paused)playSynced();}
["click","keydown","touchstart"].forEach(function(e){window.addEventListener(e,unlock,true);});
document.addEventListener("visibilitychange",function(){if(document.hidden)hush();else shown();});
window.addEventListener("focus",shown);window.addEventListener("pageshow",shown);
setTimeout(playSynced,1500);
})();

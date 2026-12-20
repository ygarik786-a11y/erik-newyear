(function(){
if(window.__erikSanta)return;window.__erikSanta=1;
var css=document.createElement('style');
css.textContent=`
#santaBtn{display:block;margin:14px auto 4px;border:3px solid #ffd54f;border-radius:999px;padding:13px 24px;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(135deg,#d92323,#ff6f00);box-shadow:0 8px 24px rgba(0,0,0,.45),0 0 22px rgba(255,213,79,.45);cursor:pointer;position:relative;z-index:30}
#santaBtn:active{transform:scale(.96)}
#santaSky{position:fixed;left:0;top:44px;width:100%;height:300px;pointer-events:none;z-index:999;overflow:hidden}
#santaFly{position:absolute;left:0;top:42px;width:580px;max-width:97vw;animation:santaAcross 19s linear forwards;filter:drop-shadow(0 12px 16px rgba(0,0,0,.55))}
@keyframes santaAcross{0%{transform:translateX(104vw) translateY(16px)}25%{transform:translateX(62vw) translateY(-10px)}50%{transform:translateX(30vw) translateY(12px)}75%{transform:translateX(2vw) translateY(-8px)}100%{transform:translateX(-112%) translateY(10px)}}
#santaBob{animation:santaBob 1.25s ease-in-out infinite}
@keyframes santaBob{0%,100%{transform:translateY(0) rotate(-.7deg)}50%{transform:translateY(-9px) rotate(.9deg)}}
.santaArm{transform-origin:486px 104px;animation:santaWave .65s ease-in-out infinite alternate}
@keyframes santaWave{from{transform:rotate(-16deg)}to{transform:rotate(24deg)}}
.deerLeg{transform-origin:center;animation:deerGallop .5s ease-in-out infinite alternate}
.deerLeg2{animation-delay:.25s}
@keyframes deerGallop{from{transform:rotate(-15deg)}to{transform:rotate(16deg)}}
.santaBeard{transform-origin:492px 96px;animation:beardSway 1.1s ease-in-out infinite alternate}
@keyframes beardSway{from{transform:rotate(-2deg)}to{transform:rotate(4deg)}}
#santaMoon{position:absolute;right:6%;top:6px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#fffde7,#ffe082 55%,#ffca28);box-shadow:0 0 60px 28px rgba(255,224,130,.45);opacity:.95}
.santaCloud{position:absolute;height:34px;border-radius:999px;background:rgba(255,255,255,.16);filter:blur(2px);animation:cloudMove 9s linear infinite alternate}
@keyframes cloudMove{from{transform:translateX(-18px)}to{transform:translateX(26px)}}
#santaBubble{position:absolute;right:92px;top:-44px;background:#fff;color:#b71c1c;font-weight:900;font-size:19px;padding:10px 14px;border-radius:18px;box-shadow:0 6px 18px rgba(0,0,0,.35);animation:bubblePop .5s ease both;white-space:nowrap}
#santaBubble:after{content:"";position:absolute;left:34px;bottom:-10px;border:6px solid transparent;border-top-color:#fff;border-left-color:#fff}
@keyframes bubblePop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
.fallGift{position:fixed;top:-60px;width:27px;height:27px;border-radius:6px;z-index:998;pointer-events:none;box-shadow:0 6px 14px rgba(0,0,0,.35);animation:giftFall linear forwards}
.fallGift:before{content:"";position:absolute;left:11px;top:0;width:5px;height:100%;background:rgba(255,255,255,.9)}
.fallGift:after{content:"";position:absolute;left:0;top:11px;width:100%;height:5px;background:rgba(255,255,255,.9)}
@keyframes giftFall{to{transform:translateY(112vh) rotate(340deg)}}
.spark{position:fixed;width:7px;height:7px;border-radius:50%;background:#ffe082;box-shadow:0 0 12px 4px rgba(255,213,79,.85);z-index:997;pointer-events:none;animation:sparkFall 2.8s ease-out forwards}
@keyframes sparkFall{to{transform:translate(70px,150px) scale(.15);opacity:0}}
@media(max-width:640px){#santaSky{top:88px;height:270px}#santaFly{width:440px;top:74px}#santaMoon{position:absolute;right:6%;top:6px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#fffde7,#ffe082 55%,#ffca28);box-shadow:0 0 60px 28px rgba(255,224,130,.45);opacity:.95}
.santaCloud{position:absolute;height:34px;border-radius:999px;background:rgba(255,255,255,.16);filter:blur(2px);animation:cloudMove 9s linear infinite alternate}
@keyframes cloudMove{from{transform:translateX(-18px)}to{transform:translateX(26px)}}
#santaBubble{font-size:15px;right:8px}}
`;
document.head.appendChild(css);
var btn=document.createElement('button');btn.id='santaBtn';btn.type='button';btn.textContent='🎅 Дед Мороз летит! Нажми';
var nav=document.querySelector('.topnav');
if(nav&&nav.parentNode)nav.parentNode.insertBefore(btn,nav.nextSibling);else document.body.insertBefore(btn,document.body.firstChild);
var sky=document.createElement('div');sky.id='santaSky';document.body.appendChild(sky);

function deer(x,y,s,o,lead){
 return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">
 <path class="deerLeg" d="M66 84 L38 122 L20 118" stroke="#11151d" stroke-width="13" fill="none" stroke-linecap="round"/>
 <path class="deerLeg deerLeg2" d="M86 86 L96 126 L114 120" stroke="#171c26" stroke-width="13" fill="none" stroke-linecap="round"/>
 <path class="deerLeg deerLeg2" d="M126 84 L104 120 L86 116" stroke="#11151d" stroke-width="10" fill="none" stroke-linecap="round"/>
 <path class="deerLeg" d="M142 80 L164 112 L182 106" stroke="#171c26" stroke-width="10" fill="none" stroke-linecap="round"/>
 <path d="M52 64 Q86 40 138 54 Q158 68 142 88 Q92 104 58 86 Q40 76 52 64Z" fill="#232936" stroke="#ffd54f" stroke-width="2"/>
 <path d="M62 78 Q102 94 140 72 Q130 92 92 92 Q66 90 62 78Z" fill="#3d465c"/>
 <path d="M146 58 Q170 48 174 30 Q158 34 148 48Z" fill="#171c26"/>
 <path d="M64 64 Q44 44 30 26 L52 14 Q72 36 84 58Z" fill="#232936"/>
 <ellipse cx="30" cy="24" rx="27" ry="16" fill="#2a3142" transform="rotate(-16 30 24)"/>
 <path d="M8 30 Q-6 36 0 46 Q14 48 22 38Z" fill="#1a1f2a"/>
 <circle cx="2" cy="40" r="${lead?7:5}" fill="${lead?'#ff1744':'#2b1a0e'}"/>
 <circle cx="30" cy="20" r="4.5" fill="#160d06"/>
 <path d="M46 14 Q62 2 70 -12 Q54 -8 44 4Z" fill="#171c26"/>
 <path d="M38 10 Q30 -24 2 -40 M32 -8 Q14 -10 2 -24 M50 8 Q58 -26 84 -40 M54 -10 Q72 -16 80 -30" stroke="#0c0f16" stroke-width="8" fill="none" stroke-linecap="round"/>
 <path d="M56 38 Q70 54 62 76" stroke="#c62828" stroke-width="9" fill="none"/>
 <circle cx="64" cy="58" r="6" fill="#ffd54f"/>
 </g>`;
}
var svg=`
<svg viewBox="0 0 640 250" width="100%" aria-label="Дед Мороз в санях с упряжкой оленей">
<defs>
<radialGradient id="moonGlow"><stop offset="0%" stop-color="#fff8e1" stop-opacity=".95"/><stop offset="35%" stop-color="#ffe082" stop-opacity=".45"/><stop offset="100%" stop-color="#ffe082" stop-opacity="0"/></radialGradient>
<linearGradient id="sleighRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e53935"/><stop offset="55%" stop-color="#b71c1c"/><stop offset="100%" stop-color="#6d0d0d"/></linearGradient>
<linearGradient id="coatRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef5350"/><stop offset="100%" stop-color="#8e1414"/></linearGradient>
</defs>
<circle cx="520" cy="92" r="118" fill="url(#moonGlow)"/>
<g id="santaBob">
<path d="M150 92 Q300 66 452 108 M170 116 Q310 104 448 126 M120 70 Q290 42 458 92" stroke="#ffd54f" stroke-width="3" fill="none" opacity=".85"/>
${deer(0,18,.52,.68,false)}
${deer(96,34,.58,.8,false)}
${deer(8,78,.64,.92,false)}
${deer(118,92,.72,1,true)}
${deer(224,58,.62,.9,false)}
<!-- sleigh -->
<g>
<path d="M408 176 Q500 214 606 168 L588 118 L430 118 Q404 142 408 176Z" fill="url(#sleighRed)"/>
<path d="M408 176 Q500 214 606 168 L598 146 Q506 188 420 152Z" fill="#5f0b0b"/>
<path d="M430 118 Q510 132 588 118" stroke="#ffd54f" stroke-width="7" fill="none"/>
<path d="M398 214 Q510 238 622 202" stroke="#ffd54f" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M622 202 Q652 194 640 162 Q632 142 612 150" stroke="#ffd54f" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M446 196 L434 220 M574 188 L590 214" stroke="#ffd54f" stroke-width="8" stroke-linecap="round"/>
<circle cx="462" cy="152" r="8" fill="#ffd54f"/><circle cx="512" cy="164" r="8" fill="#fff59d"/><circle cx="562" cy="150" r="8" fill="#ffd54f"/>
<path d="M438 140 Q500 158 574 138" stroke="#ffecb3" stroke-width="4" fill="none" opacity=".8"/>
</g>
<!-- sack -->
<g>
<path d="M540 120 Q528 58 578 48 Q622 58 606 120Z" fill="#2e7d32"/>
<path d="M556 58 Q576 34 596 58" stroke="#1b5e20" stroke-width="10" fill="none" stroke-linecap="round"/>
<rect x="560" y="22" width="38" height="38" rx="6" fill="#fdd835"/>
<path d="M579 22 V60 M560 41 H598" stroke="#d92323" stroke-width="7"/>
<rect x="522" y="44" width="32" height="32" rx="6" fill="#1e88e5"/>
<path d="M538 44 V76 M522 60 H554" stroke="#fff" stroke-width="6"/>
</g>
<!-- Santa side profile facing left -->
<g>
<path d="M452 122 Q446 74 492 62 Q532 74 526 122Z" fill="url(#coatRed)"/>
<path d="M458 122 Q490 134 522 122 L518 140 Q490 150 462 140Z" fill="#fff"/>
<rect x="472" y="104" width="42" height="14" rx="7" fill="#3e2723"/>
<rect x="486" y="104" width="16" height="14" rx="3" fill="#ffd54f"/>
<path d="M466 128 L438 150 L452 162 L482 140Z" fill="#8e1414"/>
<path d="M438 150 L420 146 L424 164 L452 162Z" fill="#263238"/>
<circle cx="490" cy="52" r="29" fill="#ffd9bd"/>
<path class="santaBeard" d="M466 58 Q490 132 522 62 Q528 112 496 126 Q462 108 466 58Z" fill="#ffffff"/>
<path d="M470 70 Q452 86 458 104 Q476 92 480 74Z" fill="#f5f5f5"/>
<circle cx="478" cy="50" r="4.5" fill="#222"/>
<circle cx="462" cy="62" r="8" fill="#f2a18a"/>
<path d="M466 76 Q478 86 490 76" stroke="#b33" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="472" cy="66" r="8" fill="#ffb3b3" opacity=".85"/>
<path d="M460 42 Q468 -2 522 6 Q546 12 538 40 L460 42Z" fill="#d92323"/>
<path d="M522 8 Q552 18 548 46" stroke="#d92323" stroke-width="17" fill="none" stroke-linecap="round"/>
<rect x="456" y="34" width="84" height="18" rx="9" fill="#fff"/>
<circle cx="550" cy="50" r="14" fill="#fff"/>
<g class="santaArm"><path d="M514 82 Q548 62 556 30" stroke="#d92323" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="558" cy="27" r="12" fill="#ffd9bd"/></g>
<path d="M462 86 Q438 100 432 122" stroke="#b71c1c" stroke-width="17" fill="none" stroke-linecap="round"/>
<circle cx="431" cy="124" r="10" fill="#ffd9bd"/>
</g>
<!-- lantern -->
<g><circle cx="420" cy="132" r="26" fill="url(#moonGlow)"/><rect x="410" y="118" width="20" height="28" rx="5" fill="#ffecb3" stroke="#ffd54f" stroke-width="4"/><path d="M414 118 Q420 106 426 118" stroke="#ffd54f" stroke-width="4" fill="none"/></g>
</g>
</svg>`;
var flying=false,sparkTimer=null;
function gifts(){
 var colors=['#e53935','#43a047','#1e88e5','#fdd835','#8e24aa','#fb8c00'];
 for(var i=0;i<22;i++){
  var g=document.createElement('div');g.className='fallGift';
  g.style.left=(Math.random()*96)+'vw';
  g.style.background=colors[i%colors.length];
  g.style.animationDuration=(2.6+Math.random()*2.4)+'s';
  g.style.animationDelay=(Math.random()*3.4)+'s';
  document.body.appendChild(g);
  (function(el){setTimeout(function(){el.remove()},9000)})(g);
 }
}
function sparks(){
 var flyEl=document.getElementById('santaFly');if(!flyEl)return;
 var r=flyEl.getBoundingClientRect();
 for(var i=0;i<5;i++){
  var s=document.createElement('div');s.className='spark';
  s.style.left=(r.right-70-Math.random()*130)+'px';
  s.style.top=(r.top+70+Math.random()*90)+'px';
  document.body.appendChild(s);
  (function(el){setTimeout(function(){el.remove()},2900)})(s);
 }
}
function bells(){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;var ctx=new C();var notes=[[659,.22],[659,.22],[659,.44],[659,.22],[659,.22],[659,.44],[659,.22],[784,.22],[523,.22],[587,.22],[659,.66],[698,.22],[698,.22],[698,.22],[698,.22],[698,.22],[659,.22],[659,.22],[659,.22],[659,.22],[587,.22],[587,.22],[659,.22],[587,.44],[784,.44]];var t=ctx.currentTime+.05;notes.forEach(function(n){var o=ctx.createOscillator(),g=ctx.createGain(),o2=ctx.createOscillator(),g2=ctx.createGain();o.type='triangle';o.frequency.value=n[0];o2.type='sine';o2.frequency.value=n[0]*2;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+n[1]*.95);g2.gain.setValueAtTime(.05,t);g2.gain.exponentialRampToValueAtTime(.001,t+n[1]*.7);o.connect(g);g.connect(ctx.destination);o2.connect(g2);g2.connect(ctx.destination);o.start(t);o.stop(t+n[1]);o2.start(t);o2.stop(t+n[1]*.75);t+=n[1]});setTimeout(function(){try{ctx.close()}catch(e){}},9000)}catch(e){}}
function speak(){
 bells();
 setTimeout(function(){try{
  var u=new SpeechSynthesisUtterance('Ho ho ho! Merry Christmas and Happy New Year!');
  u.lang='en-US';u.rate=.88;u.pitch=.62;u.volume=1;
  var vs=speechSynthesis.getVoices();
  var v=vs.find(function(x){return x.lang&&x.lang.toLowerCase().indexOf('en')===0&&/david|daniel|christopher|male|guy/i.test(x.name)})||vs.find(function(x){return x.lang&&x.lang.toLowerCase().indexOf('en')===0});
  if(v)u.voice=v;
  speechSynthesis.cancel();speechSynthesis.speak(u);
 }catch(e){}},2600);
}
function fly(withVoice){
 if(flying)return;flying=true;
 sky.innerHTML='<div id="santaMoon"></div><div class="santaCloud" style="left:4%;top:34px;width:190px"></div><div class="santaCloud" style="left:52%;top:96px;width:230px"></div><div id="santaFly">'+svg+'<div id="santaBubble">Ho-ho-ho! Happy New Year!</div></div>';
 gifts();sparks();sparkTimer=setInterval(sparks,420);
 if(withVoice)speak();
 setTimeout(function(){sky.innerHTML='';flying=false;clearInterval(sparkTimer)},19500);
}
btn.addEventListener('click',function(){fly(true)});
setTimeout(function(){fly(false)},700);
setInterval(function(){fly(false)},32000);
})();

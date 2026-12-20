(function(){
if(window.__erikSanta)return;window.__erikSanta=1;
var css=document.createElement('style');
css.textContent=`
#santaBtn{display:block;margin:14px auto 4px;border:3px solid #ffd54f;border-radius:999px;padding:13px 24px;font-size:19px;font-weight:900;color:#fff;background:linear-gradient(135deg,#d92323,#ff6f00);box-shadow:0 8px 24px rgba(0,0,0,.45),0 0 22px rgba(255,213,79,.45);cursor:pointer;position:relative;z-index:30}
#santaBtn:active{transform:scale(.96)}
#santaSky{position:fixed;left:0;top:54px;width:100%;height:270px;pointer-events:none;z-index:999;overflow:hidden}
#santaFly{position:absolute;left:0;top:46px;width:410px;max-width:92vw;animation:santaAcross 18s linear forwards;filter:drop-shadow(0 10px 14px rgba(0,0,0,.45))}
@keyframes santaAcross{0%{transform:translateX(-72%) translateY(18px)}25%{transform:translateX(8vw) translateY(-8px)}50%{transform:translateX(38vw) translateY(14px)}75%{transform:translateX(68vw) translateY(-6px)}100%{transform:translateX(105vw) translateY(10px)}}
#santaBob{animation:santaBob 1.15s ease-in-out infinite}
@keyframes santaBob{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-9px) rotate(1.2deg)}}
.santaArm{transform-origin:238px 82px;animation:santaWave .65s ease-in-out infinite alternate}
@keyframes santaWave{from{transform:rotate(-14deg)}to{transform:rotate(24deg)}}
.deerLeg{transform-origin:center;animation:deerGallop .55s ease-in-out infinite alternate}
.deerLeg2{animation-delay:.27s}
@keyframes deerGallop{from{transform:rotate(-13deg)}to{transform:rotate(15deg)}}
.santaBeard{transform-origin:255px 78px;animation:beardSway 1.1s ease-in-out infinite alternate}
@keyframes beardSway{from{transform:rotate(-2deg)}to{transform:rotate(3deg)}}
#santaBubble{position:absolute;right:64px;top:-42px;background:#fff;color:#b71c1c;font-weight:900;font-size:19px;padding:10px 14px;border-radius:18px;box-shadow:0 6px 18px rgba(0,0,0,.35);animation:bubblePop .5s ease both;white-space:nowrap}
#santaBubble:after{content:"";position:absolute;left:28px;bottom:-10px;border:6px solid transparent;border-top-color:#fff;border-left-color:#fff}
@keyframes bubblePop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
.fallGift{position:fixed;top:-60px;width:27px;height:27px;border-radius:6px;z-index:998;pointer-events:none;box-shadow:0 6px 14px rgba(0,0,0,.35);animation:giftFall linear forwards}
.fallGift:before{content:"";position:absolute;left:11px;top:0;width:6px;height:100%;background:rgba(255,255,255,.9)}
.fallGift:after{content:"";position:absolute;left:0;top:11px;width:100%;height:6px;background:rgba(255,255,255,.9)}
@keyframes giftFall{to{transform:translateY(112vh) rotate(340deg)}}
@media(max-width:640px){#santaSky{top:96px;height:235px}#santaFly{width:340px}#santaBubble{font-size:15px;right:2px}}
`;
document.head.appendChild(css);
var btn=document.createElement('button');btn.id='santaBtn';btn.type='button';btn.textContent='🎅 Дед Мороз летит! Нажми';
var nav=document.querySelector('.topnav');
if(nav&&nav.parentNode)nav.parentNode.insertBefore(btn,nav.nextSibling);else document.body.insertBefore(btn,document.body.firstChild);
var sky=document.createElement('div');sky.id='santaSky';document.body.appendChild(sky);
var svg=`
<svg viewBox="0 0 430 210" width="100%" aria-label="Дед Мороз в санях с оленем">
<g id="santaBob">
<!-- reins -->
<path d="M118 92 Q190 72 258 88" stroke="#ffd54f" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M120 104 Q190 96 252 104" stroke="#ffecb3" stroke-width="3" fill="none" stroke-linecap="round"/>
<!-- reindeer -->
<g>
<path class="deerLeg" d="M62 128 L42 168 L30 166" stroke="#7b4a2b" stroke-width="11" fill="none" stroke-linecap="round"/>
<path class="deerLeg deerLeg2" d="M92 130 L104 170 L118 166" stroke="#8d5a33" stroke-width="11" fill="none" stroke-linecap="round"/>
<ellipse cx="82" cy="112" rx="52" ry="30" fill="#9c6638"/>
<ellipse cx="88" cy="120" rx="34" ry="18" fill="#c08a52"/>
<path d="M118 96 Q140 62 166 58 L178 78 Q150 92 132 116 Z" fill="#9c6638"/>
<ellipse cx="176" cy="66" rx="28" ry="20" fill="#a96f3d" transform="rotate(-12 176 66)"/>
<circle cx="200" cy="72" r="9" fill="#e53935"/>
<circle cx="182" cy="58" r="5" fill="#20140c"/>
<path d="M158 48 Q138 18 112 14 M146 34 Q128 34 116 22 M164 44 Q160 14 178 2 M166 28 Q182 24 190 10" stroke="#6d4325" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M34 104 Q12 92 16 72 Q36 78 42 96Z" fill="#7b4a2b"/>
<path d="M122 92 Q132 108 124 126" stroke="#d92323" stroke-width="10" fill="none"/>
<circle cx="128" cy="112" r="7" fill="#ffd54f"/>
</g>
<!-- sleigh -->
<g>
<path d="M196 150 Q250 178 340 150 L322 112 L214 112 Q196 128 196 150Z" fill="#c62828"/>
<path d="M196 150 Q250 178 340 150 L334 134 Q262 158 204 136Z" fill="#8e1414"/>
<path d="M188 178 Q270 198 356 172" stroke="#ffd54f" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M356 172 Q386 166 378 140" stroke="#ffd54f" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M222 170 L214 188 M318 164 L330 184" stroke="#ffd54f" stroke-width="7" stroke-linecap="round"/>
<circle cx="240" cy="132" r="7" fill="#ffd54f"/><circle cx="282" cy="140" r="7" fill="#fff59d"/><circle cx="322" cy="130" r="7" fill="#ffd54f"/>
</g>
<!-- sack and gifts -->
<g>
<path d="M300 112 Q292 62 336 54 Q374 62 360 112Z" fill="#2e7d32"/>
<path d="M312 62 Q330 42 348 62" stroke="#1b5e20" stroke-width="9" fill="none" stroke-linecap="round"/>
<rect x="316" y="34" width="34" height="34" rx="5" fill="#fdd835"/>
<path d="M333 34 V68 M316 51 H350" stroke="#d92323" stroke-width="6"/>
<rect x="282" y="52" width="28" height="28" rx="5" fill="#1e88e5"/>
<path d="M296 52 V80 M282 66 H310" stroke="#fff" stroke-width="5"/>
</g>
<!-- Santa -->
<g>
<path d="M226 116 Q220 72 258 62 Q292 72 288 116Z" fill="#d92323"/>
<rect x="240" y="96" width="38" height="13" rx="6" fill="#3e2723"/>
<rect x="252" y="96" width="15" height="13" rx="3" fill="#ffd54f"/>
<circle cx="258" cy="52" r="27" fill="#ffd9bd"/>
<path class="santaBeard" d="M232 58 Q258 122 286 58 Q282 104 258 112 Q234 104 232 58Z" fill="#ffffff"/>
<circle cx="247" cy="50" r="4" fill="#222"/><circle cx="269" cy="50" r="4" fill="#222"/>
<circle cx="258" cy="61" r="7" fill="#f2a18a"/>
<path d="M246 74 Q258 84 270 74" stroke="#b33" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="236" cy="64" r="7" fill="#ffb3b3" opacity=".85"/><circle cx="280" cy="64" r="7" fill="#ffb3b3" opacity=".85"/>
<path d="M230 42 Q238 4 286 10 Q306 14 300 38 L230 42Z" fill="#d92323"/>
<rect x="226" y="34" width="78" height="17" rx="8" fill="#fff"/>
<circle cx="304" cy="28" r="13" fill="#fff"/>
<g class="santaArm"><path d="M282 78 Q316 58 326 30" stroke="#d92323" stroke-width="17" fill="none" stroke-linecap="round"/><circle cx="328" cy="27" r="11" fill="#ffd9bd"/></g>
<path d="M234 82 Q214 96 210 116" stroke="#d92323" stroke-width="16" fill="none" stroke-linecap="round"/>
</g>
</g>
</svg>`;
var flying=false;
function gifts(){
 var colors=['#e53935','#43a047','#1e88e5','#fdd835','#8e24aa','#fb8c00'];
 for(var i=0;i<20;i++){
  var g=document.createElement('div');g.className='fallGift';
  g.style.left=(Math.random()*96)+'vw';
  g.style.background=colors[i%colors.length];
  g.style.animationDuration=(2.6+Math.random()*2.4)+'s';
  g.style.animationDelay=(Math.random()*3.2)+'s';
  document.body.appendChild(g);
  (function(el){setTimeout(function(){el.remove()},8500)})(g);
 }
}
function speak(){
 try{
  var u=new SpeechSynthesisUtterance('Хо-хо-хо! С Новым годом!');
  u.lang='ru-RU';u.rate=.86;u.pitch=.5;u.volume=1;
  var vs=speechSynthesis.getVoices();
  var v=vs.find(function(x){return x.lang&&x.lang.toLowerCase().indexOf('ru')===0});
  if(v)u.voice=v;
  speechSynthesis.cancel();speechSynthesis.speak(u);
 }catch(e){}
}
function fly(withVoice){
 if(flying)return;flying=true;
 sky.innerHTML='<div id="santaFly">'+svg+'<div id="santaBubble">Хо-хо-хо! С Новым годом!</div></div>';
 gifts();
 if(withVoice)speak();
 setTimeout(function(){sky.innerHTML='';flying=false},18500);
}
btn.addEventListener('click',function(){fly(true)});
setTimeout(function(){fly(false)},700);
setInterval(function(){fly(false)},30000);
})();

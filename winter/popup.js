(function(){
var C=window.__ywp;if(!C)return;
var G='https://cdn.jsdelivr.net/gh/CroSSer23/yatra-assets@dbbc471/',KEY='ywp_popup_v1',DELAY=1400;
var Q='?utm_source='+location.hostname.split('.')[0]+'&utm_medium=referral&utm_campaign=winter&utm_content=popup';
function home(){var p=(location.pathname||'').replace(/\/+$/,'')||'/';return p==='/'||p==='/home'}
function seen(){try{return sessionStorage.getItem(KEY)==='1'}catch(e){return false}}
function mark(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
function open(){
if(document.getElementById('ywp-ov'))return;
var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Gotu&family=Mulish:wght@300;400;600;800&display=swap';document.head.appendChild(f);
var H="'Gotu',Georgia,serif",B="'Avenir','Mulish',system-ui,sans-serif",K=C.k,P='#ywp ';
var css='#ywp-ov{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(24,24,26,.58);opacity:0;transition:opacity .45s;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);overflow:auto}#ywp-ov.on{opacity:1}'
+'#ywp,#ywp *{box-sizing:border-box}'
+'#ywp{position:relative;width:min(1000px,94vw,calc((100vh - 40px)*1.6));aspect-ratio:16/10;container-type:inline-size;font:300 15px/1.6 '+B+';color:'+K.ink+'}'
+P+'.x{position:absolute;top:0;right:0;z-index:9;width:3.6cqw;height:3.6cqw;min-width:34px;min-height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.6);background:rgba(0,0,0,.15);color:#fff;font:300 20px/1 '+B+';cursor:pointer;padding:0}'+P+'.x:hover{background:rgba(0,0,0,.35)}'
+P+'.pc{position:absolute;left:4%;top:12%;width:34%;aspect-ratio:4/5;background:#fff;padding:1cqw 1cqw 4cqw;rotate:-6deg;z-index:1;box-shadow:0 2.4cqw 5cqw rgba(0,0,0,.4),0 .4cqw 1cqw rgba(0,0,0,.25)}'
+P+'.pc i{display:block;width:100%;height:100%;background:url('+G+'winter/'+C.img+') center/cover}'
+P+'.pc p{position:absolute;left:1.3cqw;right:1.3cqw;bottom:1.1cqw;margin:0;font:400 1.3cqw/1.2 '+H+';color:#3B3A3B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
+P+'.bk{position:absolute;right:3%;top:8%;width:58%;height:84%;background:'+K.paper+';rotate:1.5deg;box-shadow:0 2.4cqw 5cqw rgba(0,0,0,.4);padding:3.6cqw 4.4cqw;display:flex;flex-direction:column;justify-content:center}'
+P+'.bk:before{content:"";position:absolute;inset:2cqw;border:1px solid '+K.line+';pointer-events:none}'
+P+'.stamp{position:absolute;right:2.8cqw;top:2.8cqw;width:5.8cqw;height:5.8cqw;border:1px solid '+K.acc+';border-radius:50%;display:grid;place-items:center;background:'+K.paper+'}'
+P+'.stamp img{width:2.4cqw;filter:brightness(0);opacity:.75}'
+P+'.stamp em{font:400 .95cqw/1 '+H+';font-style:normal;color:'+K.acc+';letter-spacing:.08em;white-space:nowrap}'
+P+'.pm{position:absolute;right:9.4cqw;top:3.8cqw;width:11cqw;height:3.4cqw;border-top:1px solid '+K.acc+';border-bottom:1px solid '+K.acc+';opacity:.45;font:400 .8cqw/3.4cqw '+H+';color:'+K.acc+';text-align:center;letter-spacing:.2em;text-transform:uppercase;rotate:-8deg;white-space:nowrap;overflow:hidden}'
+P+'.tx{position:relative;padding-right:5cqw}'
+P+'.eb{font:600 1.05cqw/1 '+B+';letter-spacing:.26em;text-transform:uppercase;color:'+K.soft+';margin:0 0 1.4cqw}'+P+'.eb b{color:'+K.acc+';font-weight:600}'
+P+'.ttl{font:400 3cqw/1.12 '+H+';margin:0 0 1.1cqw;color:'+K.ink+';letter-spacing:.01em}'
+P+'.sub{margin:0 0 1.6cqw;font-size:1.35cqw;line-height:1.6;color:'+K.sub+'}'
+P+'.inc{list-style:none;margin:0 0 1.6cqw;padding:0;border-top:1px solid '+K.line+'}'+P+'.inc li{display:flex;justify-content:space-between;gap:10px;padding:.6cqw 0;border-bottom:1px solid '+K.line+';font-size:1.25cqw}'+P+'.inc li span{color:'+K.soft+';font-size:1.1cqw;white-space:nowrap}'
+P+'.chips{display:flex;gap:.8cqw;margin:0 0 1.4cqw}'
+P+'.chip{flex:1;border:1px solid '+K.line+';background:transparent;color:'+K.ink+';padding:1.05cqw .4cqw .9cqw;font:400 1.4cqw/1 '+H+';border-radius:2px;cursor:pointer;transition:all .2s}'
+P+'.chip small{display:block;margin-top:.5cqw;font:400 .95cqw/1 '+B+';opacity:.75}'
+P+'.chip:hover{border-color:'+K.ink+'}'+P+'.chip.sel{background:'+K.ink+';color:#fff;border-color:'+K.ink+'}'
+P+'.cta{display:block;text-align:center;padding:1.45cqw;background:'+K.ink+';color:#fff;font:600 1.1cqw/1 '+B+';letter-spacing:.22em;text-transform:uppercase;text-decoration:none;border-radius:2px;transition:opacity .2s}'+P+'.cta:hover{opacity:.88}'
+P+'.fine{font-size:1.05cqw;color:'+K.soft+';margin:1.1cqw 0 0;text-align:center}'
+'#ywp-ov.on .pc{animation:ywpd .9s cubic-bezier(.2,.8,.2,1) both;--r0:-20deg}#ywp-ov.on .bk{animation:ywpd .9s .18s cubic-bezier(.2,.8,.2,1) both;--r0:10deg}#ywp-ov.on .stamp{animation:ywpp .6s .7s cubic-bezier(.3,1.6,.5,1) both}'
+'@keyframes ywpd{from{opacity:0;transform:translateY(-6cqw) rotate(var(--r0))}}@keyframes ywpp{from{opacity:0;transform:scale(.3) rotate(-40deg)}}'
+'@media (max-width:720px){#ywp{width:min(420px,100%);aspect-ratio:auto;container-type:normal;padding-top:44px}'
+P+'.x{width:34px;height:34px}'
+P+'.pc{position:relative;left:auto;top:auto;width:52%;margin:0 0 0 6%;padding:8px 8px 10px;rotate:-5deg}'+P+'.pc p{display:none}'
+P+'.bk{position:relative;right:auto;top:auto;width:100%;height:auto;margin-top:-44px;rotate:1deg;padding:30px 24px 22px}'+P+'.bk:before{inset:10px}'
+P+'.stamp{right:20px;top:18px;width:52px;height:52px}'+P+'.stamp img{width:22px}'+P+'.stamp em{font-size:9px}'+P+'.pm{display:none}'
+P+'.tx{padding-right:0;padding-top:52px}'+P+'.eb{font-size:10px;margin-bottom:10px}'+P+'.ttl{font-size:23px;margin-bottom:12px}'+P+'.sub{display:none}'
+P+'.inc{margin-bottom:14px}'+P+'.inc li{font-size:13px;padding:6px 0}'+P+'.inc li span{font-size:11.5px}'
+P+'.chips{gap:6px;margin-bottom:12px}'+P+'.chip{font-size:14px;padding:10px 2px 8px}'+P+'.chip small{font-size:10.5px;margin-top:4px}'
+P+'.cta{font-size:11.5px;padding:15px}'+P+'.fine{font-size:11.5px;margin-top:10px}'
+'#ywp-ov.on .pc,#ywp-ov.on .bk{--r0:0deg}}'
+'@media (prefers-reduced-motion:reduce){#ywp-ov.on .pc,#ywp-ov.on .bk,#ywp-ov.on .stamp{animation:none}}';
var st=document.createElement('style');st.id='ywp-css';st.textContent=css;document.head.appendChild(st);
var cur=C.cur,inc='<ul class="inc">'+C.inc.map(function(i){return '<li>'+i[0]+'<span>'+i[1]+'</span></li>'}).join('')+'</ul>';
var chips=C.opts?'<div class="chips">'+C.opts.map(function(o,i){return '<button type="button" class="chip'+(i?'':' sel')+'" data-p="'+o[1]+'">'+o[0]+(C.optPrice?'<small>'+cur+o[1]+'</small>':'')+'</button>'}).join('')+'</div>':inc;
var ov=document.createElement('div');ov.id='ywp-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',C.name);
ov.innerHTML='<div id="ywp"><button class="x" type="button" aria-label="Close">×</button>'
+'<div class="pc"><i></i><p>'+C.quote+'</p></div>'
+'<div class="bk"><div class="stamp">'+(C.stamp?'<em>'+C.stamp+'</em>':'<img src="'+G+'gift/monogram.png" alt="">')+'</div><div class="pm">'+C.short+'</div>'
+'<div class="tx"><p class="eb">'+C.eb+' · <b>'+C.dates+'</b></p><h3 class="ttl">'+C.name+'</h3><p class="sub">'+C.sub+'</p>'+chips
+'<a class="cta" href="'+C.url+Q+'">Book · '+cur+C.price+'</a><p class="fine">'+C.fine+'</p></div></div></div>';
document.body.appendChild(ov);
function close(){ov.classList.remove('on');mark();document.removeEventListener('keydown',esc);setTimeout(function(){ov.remove();st.remove()},500)}
function esc(e){if(e.key==='Escape')close()}
ov.addEventListener('click',function(e){var t=e.target,c=t.closest('.chip');
if(c){[].forEach.call(ov.querySelectorAll('.chip'),function(x){x.classList.toggle('sel',x===c)});ov.querySelector('.cta').textContent='Book · '+cur+c.dataset.p;return}
if(t===ov||t.id==='ywp'||t.closest('.x'))return close();
if(t.closest('a'))mark()});
document.addEventListener('keydown',esc);
requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('on')})});}
function go(){if(!home()||seen())return;setTimeout(open,DELAY)}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();

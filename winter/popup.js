(function(){
var C=window.__ywp;if(!C)return;var G='https://cdn.jsdelivr.net/gh/CroSSer23/yatra-assets@dbbc471/',KEY='ywp_popup_v1',DELAY=1400;
var Q='?utm_source='+location.hostname.split('.')[0]+'&utm_medium=referral&utm_campaign=winter&utm_content=popup';
function home(){var p=(location.pathname||'').replace(/\/+$/,'')||'/';return p==='/'||p==='/home'}
function seen(){try{return sessionStorage.getItem(KEY)==='1'}catch(e){return false}}
function mark(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
function open(){
if(document.getElementById('ywp-ov'))return;
var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Gotu&family=Mulish:wght@300;400;600;800&display=swap';document.head.appendChild(f);
var H="'Gotu',Georgia,serif",B="'Avenir','Mulish',system-ui,sans-serif",K=C.k;
var css='#ywp-ov{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(38,51,63,.45);opacity:0;transition:opacity .45s;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}#ywp-ov.on{opacity:1}'
+'#ywp,#ywp *{box-sizing:border-box}'
+'#ywp{position:relative;display:grid;grid-template-columns:1.05fr .95fr;gap:40px;align-items:center;width:100%;max-width:1000px;max-height:calc(100vh - 32px);overflow:auto;background:'+K.paper+';color:'+K.ink+';border-radius:4px;padding:46px 44px;box-shadow:0 30px 70px rgba(59,58,59,.16);font:300 15px/1.6 '+B+';transform:translateY(18px);transition:transform .5s cubic-bezier(.2,.8,.2,1)}#ywp-ov.on #ywp{transform:none}'
+'#ywp .x{position:absolute;top:14px;right:16px;z-index:3;font:300 22px/1 '+B+';color:'+K.ink+';opacity:.6;cursor:pointer;border:0;background:none;padding:4px}#ywp .x:hover{opacity:1}'
+'#ywp .eb{font:600 11px/1 '+B+';letter-spacing:.24em;text-transform:uppercase;color:'+K.soft+';margin:0 0 14px}#ywp .eb b{color:'+K.acc+';font-weight:600}'
+'#ywp .ttl{font:400 30px/1.2 '+H+';margin:0 0 10px;letter-spacing:.01em;color:'+K.ink+'}'
+'#ywp .sub{margin:0 0 16px;color:'+K.sub+'}'
+'#ywp .inc{list-style:none;margin:0 0 18px;padding:0;border-top:1px solid '+K.line+'}#ywp .inc li{padding:7px 0;border-bottom:1px solid '+K.line+';font-size:13.5px;display:flex;justify-content:space-between;gap:10px}#ywp .inc li span{color:'+K.soft+';font-size:12px;white-space:nowrap}'
+'#ywp .chips{display:grid;grid-template-columns:repeat('+(C.opts?C.opts.length:1)+',1fr);gap:8px;margin:0 0 14px}'
+'#ywp .chip{border:1px solid '+K.line+';background:transparent;padding:11px 4px 9px;font:400 15px/1 '+H+';color:'+K.ink+';cursor:pointer;border-radius:2px;transition:all .2s}'
+'#ywp .chip small{display:block;margin-top:5px;font:400 10.5px/1 '+B+';letter-spacing:.04em;opacity:.7}'
+'#ywp .chip:hover{border-color:'+K.ink+'}#ywp .chip.sel{background:'+K.ink+';border-color:'+K.ink+';color:#fff}'
+'#ywp .cta{display:block;width:100%;text-align:center;padding:15px 18px;background:'+K.ink+';color:#fff;font:600 12px/1 '+B+';letter-spacing:.2em;text-transform:uppercase;text-decoration:none;border-radius:2px;transition:opacity .2s}#ywp .cta:hover{opacity:.88}'
+'#ywp .fine{font-size:12px;color:'+K.soft+';margin:12px 0 0;text-align:center}'
+'#ywp .stage{position:relative;max-width:400px;margin:0 auto;aspect-ratio:400/330}'
+'#ywp .post{position:absolute;left:8%;top:0;width:64%;aspect-ratio:4/5;background:#fff;padding:12px 12px 44px;transform:rotate(-2.5deg);box-shadow:0 22px 40px rgba(59,58,59,.22),0 4px 10px rgba(59,58,59,.1)}'
+'#ywp .post i{display:block;width:100%;height:100%;background:url('+G+'winter/'+C.img+') center/cover}'
+'#ywp .post p{position:absolute;left:14px;right:44%;bottom:10px;margin:0;font:400 13px/1.2 '+H+';color:'+K.ink+'}'
+'#ywp .tag{position:absolute;right:0;bottom:-2%;width:40%;background:'+K.paper+';padding:16px 16px 14px;transform:rotate(3deg);box-shadow:0 14px 30px rgba(59,58,59,.2);border-top:3px solid '+K.acc+'}'
+'#ywp .tag img{width:84px;max-width:100%;display:block;margin:0 0 10px}'
+'#ywp .tag b{display:block;font:400 26px/1 '+H+';margin:0 0 6px;font-weight:400}'
+'#ywp .tag span{display:block;font:600 8.5px/1.5 '+B+';letter-spacing:.2em;text-transform:uppercase;color:'+K.soft+'}'
+'#ywp .stamp{position:absolute;left:62%;top:-4%;width:58px;height:58px;border:1px solid '+K.acc+';border-radius:50%;display:grid;place-items:center;background:'+K.paper+';transform:rotate(8deg)}'
+'#ywp .stamp img{width:24px;filter:brightness(0);opacity:.75}'
+'#ywp .stamp em{font:400 9px/1 '+H+';font-style:normal;color:'+K.acc+';letter-spacing:.08em;white-space:nowrap}'
+'@media (max-width:820px){#ywp{grid-template-columns:1fr;padding:34px 20px 26px;gap:22px}#ywp .stage{max-width:320px}}'
+'@media (max-width:480px){#ywp .ttl{font-size:24px}#ywp .sub{display:none}#ywp{padding-top:44px}#ywp .tag{padding:12px 12px 10px}#ywp .tag b{font-size:22px}#ywp .tag img{width:68px}#ywp .post{padding-bottom:26px}#ywp .post p,#ywp .tag .d{display:none}}';
var st=document.createElement('style');st.id='ywp-css';st.textContent=css;document.head.appendChild(st);
var cur=C.cur,list='<ul class="inc">'+C.inc.map(function(i){return '<li>'+i[0]+'<span>'+i[1]+'</span></li>'}).join('')+'</ul>';
var chips=C.opts?'<div class="chips">'+C.opts.map(function(o,i){return '<button type="button" class="chip'+(i?'':' sel')+'" data-p="'+o[1]+'">'+o[0]+(C.optPrice?'<small>'+cur+o[1]+'</small>':'')+'</button>'}).join('')+'</div>':list;
var ov=document.createElement('div');ov.id='ywp-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',C.name);
ov.innerHTML='<div id="ywp"><button class="x" type="button" aria-label="Close">×</button>'
+'<div><div class="stage"><div class="post"><i></i><p>'+C.quote+'</p></div>'
+'<div class="stamp">'+(C.stamp?'<em>'+C.stamp+'</em>':'<img src="'+G+'gift/monogram.png" alt="">')+'</div>'
+'<div class="tag"><img src="'+C.wm+'" alt=""><b>'+cur+C.price+'</b><span>'+C.short+'<em class="d" style="font-style:normal"> · '+C.dates+'</em></span></div></div></div>'
+'<div><p class="eb">'+C.eb+' · <b>'+C.dates+'</b></p><h3 class="ttl">'+C.name+'</h3><p class="sub">'+C.sub+'</p>'+chips
+'<a class="cta" href="'+C.url+Q+'">Book · '+cur+C.price+'</a><p class="fine">'+C.fine+'</p></div></div>';
document.body.appendChild(ov);
function close(){ov.classList.remove('on');mark();document.removeEventListener('keydown',esc);setTimeout(function(){ov.remove();st.remove()},500)}
function esc(e){if(e.key==='Escape')close()}
ov.addEventListener('click',function(e){var t=e.target,c=t.closest('.chip');
if(c){[].forEach.call(ov.querySelectorAll('.chip'),function(x){x.classList.toggle('sel',x===c)});ov.querySelector('.cta').textContent='Book · '+cur+c.dataset.p;return}
if(t===ov||t.closest('.x'))return close();
if(t.closest('a'))mark()});
document.addEventListener('keydown',esc);
requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('on')})});}
function go(){if(!home()||seen())return;setTimeout(open,DELAY)}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();

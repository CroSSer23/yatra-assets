/* YATRA gift card reminders: A strip, B floating card, C item-page card, D homepage section.
   Config: window.__ygr (set by the GTM tag before this script). */
(function(){
var C=window.__ygr;if(!C||window.__ygrOn)return;window.__ygrOn=1;
var G='https://cdn.jsdelivr.net/gh/CroSSer23/yatra-assets@defc731/gift/',K=C.k,cur=C.cur,SS=sessionStorage;
var H="'Gotu',Georgia,serif",B="'Avenir','Mulish',system-ui,sans-serif";
function ss(k,v){try{if(v===undefined)return SS.getItem(k);SS.setItem(k,v)}catch(e){}}
function u(url,c){return url+(url.indexOf('?')<0?'?':'&')+'utm_source='+location.hostname.split('.')[0]+'&utm_medium=referral&utm_campaign=giftcards&utm_content='+c}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
function path(){return (location.pathname||'/').replace(/\/+$/,'')||'/'}
function home(){var p=path();return p==='/'||p==='/home'}
function shopPath(){return /^\/(basket|checkout|orders?|payment|account|login|register|voucher)/i.test(path())}
function xmas(){var n=new Date(),d=Math.ceil((new Date(n.getFullYear(),11,25)-n)/864e5);return d>1&&d<=40?d+' days until Christmas':d===1?'Christmas is tomorrow':''}
function card(cls){return '<div class="ygc '+cls+'"><img src="'+C.wm+'" alt=""><small>GIFT CARD</small></div>'}
var f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Gotu&family=Mulish:wght@300;400;600&display=swap';document.head.appendChild(f);
var st=document.createElement('style');st.id='ygr-css';st.textContent=
'.ygc,.ygc *,#ygr-a *,#ygr-b *,#ygr-c *,.ygr-d *{box-sizing:border-box}'
+'.ygc{position:relative;aspect-ratio:1.586;border-radius:5px;background:'+K.paper+';box-shadow:0 8px 20px rgba(0,0,0,.08),0 1px 3px rgba(0,0,0,.06);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}'
+'.ygc img{position:relative;width:56%!important;height:auto!important;object-fit:contain}.ygc small{position:relative;font:600 .55em/1 '+B+';letter-spacing:.3em;margin-top:.7em;color:'+K.soft+'}'
+'.ygc.tx{background:url('+G+'shadow.webp) center/cover}'
+'.ygc.st:before{content:"";position:absolute;inset:-12% 62% -12% -6%;background:url('+G+'stroke.webp) center/contain no-repeat;opacity:.9}'
+'.ygc.dk{background:'+K.dark+'}.ygc.dk img{filter:brightness(0) invert(1)}.ygc.dk small{color:rgba(255,255,255,.7)}'
+(C.plain?'.ygc.tx{background:'+K.alt+'}.ygc.st:before{display:none}':'')
/* A strip */
+'#ygr-a{position:relative;z-index:41;background:'+K.dark+';color:#fff;font:400 13px/1.3 '+B+';letter-spacing:.03em;display:flex;align-items:center;justify-content:center;gap:16px;padding:11px 48px;text-align:center}'
+'#ygr-a .h{font:400 15px/1 '+H+'}#ygr-a .o{opacity:.5}#ygr-a a{color:#fff;font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-size:11px;border-bottom:1px solid rgba(255,255,255,.5);padding-bottom:3px;text-decoration:none;white-space:nowrap}'
+'#ygr-a button{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;color:#fff;opacity:.6;font:300 20px/1 '+B+';cursor:pointer;padding:6px}'
+'@media(max-width:760px){#ygr-a{gap:10px;padding:10px 40px 10px 14px;font-size:12px}#ygr-a .m,#ygr-a .o.m2{display:none}#ygr-a .h{font-size:13px}}'
/* B floating card + pill */
+'#ygr-b{position:fixed;z-index:2147482000;right:24px;bottom:24px;width:318px;max-width:calc(100vw - 32px);background:'+K.paper+';color:'+K.ink+';box-shadow:0 24px 60px rgba(0,0,0,.28);padding:118px 24px 22px;border-radius:3px;font:300 15px/1.55 '+B+';opacity:0;transform:translateY(24px);transition:opacity .5s,transform .5s cubic-bezier(.2,.8,.2,1)}#ygr-b.on{opacity:1;transform:none}'
+'#ygr-b .ygc{position:absolute;left:34px;right:34px;top:-58px;rotate:-5deg;font-size:14px}'
+'#ygr-b .x{position:absolute;right:8px;top:6px;background:none;border:0;font:300 20px/1 '+B+';color:'+K.ink+';opacity:.55;cursor:pointer;padding:6px}'
+'#ygr-b .eb{font:600 10.5px/1 '+B+';letter-spacing:.26em;text-transform:uppercase;color:'+K.soft+';margin:0 0 10px}#ygr-b .eb b{color:'+K.acc+';font-weight:600}'
+'#ygr-b .t{font:400 22px/1.2 '+H+';margin:0 0 8px}#ygr-b p.s{margin:0 0 16px;font-size:13.5px;color:'+K.sub+'}'
+'.ygr-btn{display:block;text-align:center;background:'+K.ink+';color:#fff!important;font:600 11px/1 '+B+';letter-spacing:.2em;text-transform:uppercase;padding:15px 22px;border-radius:2px;text-decoration:none!important}.ygr-btn:hover{opacity:.88}'
+'#ygr-p{position:fixed;z-index:2147482000;right:20px;bottom:20px;display:flex;align-items:center;gap:10px;background:'+K.paper+';color:'+K.ink+';padding:7px 16px 7px 7px;border-radius:40px;box-shadow:0 10px 26px rgba(0,0,0,.22);font:600 11px/1 '+B+';letter-spacing:.18em;text-transform:uppercase;text-decoration:none}'
+'#ygr-p .ygc{width:46px;border-radius:3px;font-size:0}#ygr-p .ygc img{width:72%}'
+'@media(max-width:600px){#ygr-b{left:12px;right:12px;bottom:12px;width:auto;max-width:none;padding:14px 40px 14px 14px;display:grid;grid-template-columns:86px 1fr;column-gap:14px;align-items:center}'
+'#ygr-b .ygc{position:static;grid-row:1/3;width:86px;rotate:-4deg;font-size:5px}#ygr-b .eb,#ygr-b p.s{display:none}#ygr-b .t{font-size:17px;margin:0 0 8px}#ygr-b .ygr-btn{padding:10px 12px;font-size:10px}}'
/* C item card (replaces old Buy a Gift button) */
+'#gtm-buy-as-gift{display:none!important}'
+'#ygr-c{margin-top:20px;border:1px solid #e3e1de;border-radius:6px;background:#fff;padding:18px;display:flex;gap:16px;align-items:center;color:'+K.ink+';text-decoration:none!important;transition:border-color .2s}#ygr-c:hover{border-color:'+K.ink+'}'
+'#ygr-c .ygc{width:112px;flex:none;rotate:-4deg;font-size:9px}'
+'#ygr-c .t{font:400 16px/1.25 '+H+';margin:0 0 4px}#ygr-c .s{font:400 12.5px/1.45 '+B+';color:#6b6a6a;margin:0 0 8px}'
+'#ygr-c .l{font:600 10.5px/1 '+B+';letter-spacing:.18em;text-transform:uppercase;border-bottom:1px solid '+K.ink+';padding-bottom:3px}'
/* D homepage section */
+'.ygr-d{max-width:80rem;margin:0 auto;padding:60px 20px}'
+'.ygr-d .in{background:color-mix(in srgb,'+K.paper+' 40%,#fff);border-radius:4px;display:grid;grid-template-columns:1fr 1fr;align-items:center;min-height:440px;overflow:hidden;color:'+K.ink+'}'
+'.ygr-d .cards{position:relative;height:100%;min-height:440px}.ygr-d .ygc{position:absolute;width:290px;font-size:14px}'
+'.ygr-d .c1{left:12%;top:16%;rotate:-10deg}.ygr-d .c2{left:22%;top:27%;rotate:-2deg}.ygr-d .c3{left:32%;top:41%;rotate:6deg}'
+'.ygr-d .tx{padding:40px 64px 40px 16px}.ygr-d h2{font:400 32px/1.18 '+H+';margin:0 0 14px;color:'+K.ink+'}.ygr-d p.ds{font:300 15px/1.6 '+B+';color:'+K.sub+';margin:0 0 20px}'
+'.ygr-d h2 .yw{font:300 .92em/1 '+B+';letter-spacing:.1em}'+'.ygr-d ul{list-style:none;margin:0 0 24px;padding:0;border-top:1px solid '+K.line+'}.ygr-d li{display:flex;gap:16px;align-items:baseline;padding:12px 0;border-bottom:1px solid '+K.line+';font:300 14px/1.45 '+B+';color:'+K.sub+'}'
+'.ygr-d li b{flex:none;width:170px;font:400 16px/1.2 '+H+';color:'+K.ink+'}'
+'.ygr-d .ygr-btn{display:inline-block;min-width:240px}'
+'@media(max-width:900px){.ygr-d{padding:40px 14px}.ygr-d .in{grid-template-columns:1fr}.ygr-d .cards{min-height:260px}.ygr-d .ygc{width:200px;font-size:10px}.ygr-d .c1{left:calc(50% - 160px);top:12%}.ygr-d .c2{left:calc(50% - 110px);top:22%}.ygr-d .c3{left:calc(50% - 60px);top:34%}.ygr-d .tx{padding:8px 22px 30px;text-align:center}.ygr-d h2{font-size:25px}.ygr-d li{flex-direction:column;gap:2px;text-align:left}.ygr-d li b{width:auto}.ygr-d .ygr-btn{display:block}}';
document.head.appendChild(st);

/* A: strip above the header, every page except checkout */
function stripA(){
 if(ss('ygr_a')||shopPath()||document.getElementById('ygr-a'))return;
 var x=xmas(),h=document.querySelector('header');if(!h)return;
 var a=el('<div id="ygr-a" role="region" aria-label="Gift cards">'+(x?'<span class="h">'+x+'</span><span class="o">&middot;</span>':'')
  +'<span class="m">'+C.stripTxt+'</span><span class="o m2">&middot;</span><a href="'+u(C.shop,'strip')+'">Give a gift card</a><button type="button" aria-label="Close">&times;</button></div>');
 a.querySelector('button').onclick=function(){ss('ygr_a','1');a.remove()};
 h.parentNode.insertBefore(a,h);
}
/* B: floating card once the visitor is browsing (2nd page / route change, or 30 s on site); once shown it stays on every page until closed */
var pv=+(ss('ygr_pv')||0)+1;ss('ygr_pv',pv);var lastPath=path();
function pill(){
 if(document.getElementById('ygr-p')||shopPath())return;
 var p=el('<a id="ygr-p" href="'+u(C.shop,'pill')+'">'+card('dk')+'<span>Gift cards</span></a>');
 p.onclick=function(){ss('ygr_b','done')};document.body.appendChild(p);
}
/* phones: wait until the cookie banner is gone, the card would sit on top of it */
function cookieUp(){var c=document.getElementById('cookie-policy');if(!c||innerWidth>600)return false;var r=c.getBoundingClientRect();return r.height>0&&r.top<innerHeight&&r.bottom>0}
function floatB(){
 var s=ss('ygr_b');if(s==='done'||shopPath())return;
 if(cookieUp())return setTimeout(floatB,1500);
 if(s==='min'||/\/items\//.test(path()))return pill(); /* item pages: small pill, full card would cover the booking calendar */
 if(document.getElementById('ygr-b'))return;
 if(document.getElementById('ywp-ov'))return setTimeout(floatB,3000);
 var x=xmas();
 var b=el('<div id="ygr-b" role="complementary" aria-label="Gift cards">'+card(C.plain?'tx':'st')+'<button class="x" type="button" aria-label="Close">&times;</button>'
  +'<p class="eb">'+(x?'Christmas &middot; <b>'+x.replace(' until Christmas',' to go').replace('Christmas is tomorrow','tomorrow')+'</b>':'Gift cards')+'</p>'
  +'<div class="t">Give them an unhurried afternoon</div><p class="s">'+C.floatTxt+'</p>'
  +'<a class="ygr-btn" href="'+u(C.shop,'float')+'">Choose a gift card</a></div>');
 b.querySelector('.x').onclick=function(){ss('ygr_b','min');b.classList.remove('on');setTimeout(function(){b.remove();pill()},450)};
 b.querySelector('a').onclick=function(){ss('ygr_b','done')};
 document.body.appendChild(b);if(s==='open')b.classList.add('on');else{ss('ygr_b','open');requestAnimationFrame(function(){requestAnimationFrame(function(){b.classList.add('on')})})}
}
function armB(){
 if(ss('ygr_b'))return floatB();
 if(pv>=2)return setTimeout(floatB,1500);
 setTimeout(floatB,30000);
}
/* C: under the booking panel on item pages */
function itemC(){
 if(!/\/items\//.test(path())||document.getElementById('ygr-c'))return;
 var av=document.querySelector('.react-availability-check');if(!av)return;
 var box=av.parentNode,from=+(av.getAttribute('data-from-amount')||0)/100,amt=0;
 for(var i=0;C.amounts&&i<C.amounts.length;i++)if(C.amounts[i]>=from){amt=C.amounts[i];break}
 var c=el('<a id="ygr-c" href="'+u(C.item||C.shop,'item')+'">'+card(C.plain?'tx':'st')+'<div><div class="t">Give this ritual as a gift</div>'
  +'<div class="s">'+(amt&&from?'A '+cur+amt+' gift card covers it.':'A gift card covers it.')+' They choose the date.</div><span class="l">Gift it</span></div></a>');
 box.parentNode.insertBefore(c,box.nextSibling);

}
/* D: restyle the existing homepage gift section, keeping its title, text and button */
function homeD(){
 var s=document.querySelector('#gift-card-section,#nagomi-gift-section');if(!s||s.getAttribute('data-ygr'))return;
 var t=s.querySelector('.title,h2'),d=s.querySelector('.desc,p'),a=s.querySelector('a');if(!t||!a)return;
 s.setAttribute('data-ygr','1');s.className+=' ygr-d';
 s.innerHTML='<div class="in"><div class="cards" aria-hidden="true">'+card('dk c1')+card('tx c2')+card('st c3')+'</div><div class="tx"><h2>'+t.innerHTML.replace(/(\S*[ĀāĪīŪū]\S*)/g,'<span class="yw">$1</span>')+'</h2>'
  +(d?'<p class="ds">'+d.innerHTML+'</p>':'')
  +'<ul>'+C.types.map(function(x){return '<li><b>'+x[0]+'</b><span>'+x[1]+'</span></li>'}).join('')+'</ul>'
  +'<a class="ygr-btn" href="'+u(a.getAttribute('href').split('?')[0],'home_section')+'">'+a.textContent+'</a></div></div>';
}
function tick(){stripA();itemC();if(home())homeD();var p=path();if(p!==lastPath){lastPath=p;pv++;ss('ygr_pv',pv);floatB()}}
function go(){tick();armB();var n=0,iv=setInterval(function(){tick();if(++n>40)clearInterval(iv)},500);
 if(window.MutationObserver)new MutationObserver(function(){clearTimeout(go.t);go.t=setTimeout(tick,120)}).observe(document.body,{childList:true,subtree:true});}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();

// 강한벌 상단 메뉴: 로고 + 전화상담 · 교체조회 · 작물별 사용법 · 통수계산기
(function(){
  if(document.querySelector('.gb-top'))return;
  var h=document.createElement('header');
  h.className='gb-top';
  h.innerHTML='<div class="gb-top-in">'
    +'<a class="gb-brand" href="index.html" aria-label="강한벌 홈"><img src="assets/logo.jpg" alt="강한벌 로고"><span><b>강한벌</b><span>국산 뒤영벌 수정벌</span></span></a>'
    +'<nav class="gb-nav" aria-label="주요 메뉴">'
    +'<a class="gb-call" href="tel:010-5702-6009">📞 전화상담</a>'
    +'<a href="replacement.html">교체조회</a>'
    +'<a href="index.html#buy-guide">작물별 사용법</a>'
    +'<a href="calculator.html">통수계산기</a><a href="guide.html">자료실</a>'
    +'</nav></div>';
  document.body.insertBefore(h,document.body.firstChild);
  // 실사 사진을 첫 화면에서 크게 보이게 정리 (기존 사진 재사용, 새 사진으로 교체 가능)
  var hero=document.querySelector('.hero .wrap')||document.querySelector('.hero');
  var photo=document.querySelector('img[src*="bee-flower"]');
  if(hero&&photo&&!hero.contains(photo)){
    var fig=photo.closest('figure')||photo;
    fig.style.margin='28px auto 0';fig.style.maxWidth='920px';
    hero.appendChild(fig);
  }
})();
// 모바일 하단 바: 전화 · 카카오 · 주문
(function(){if(document.querySelector('.gb-bottom'))return;var b=document.createElement('nav');b.className='gb-bottom';b.setAttribute('aria-label','빠른 상담');b.innerHTML='<a class="gb-b-call" href="tel:010-5702-6009">📞 전화상담</a><a class="gb-b-kakao" href="https://pf.kakao.com/_rbxfDX/chat" target="_blank" rel="noopener">카카오상담</a><a class="gb-b-order" href="index.html#order">주문하기</a>';document.body.appendChild(b);})();
/* v6 UX90: 첫화면 가격·기준, 중복 삭제, 깨진글자, 교체주기 30/45 통일, 채널소식 카드 */
(function(){
function run(){
var seen={};document.querySelectorAll('link[href*="friendly.css"],script[src*="menu.js"]').forEach(function(el){var k=el.tagName;if(seen[k])el.remove();seen[k]=1;});
var ctas=document.querySelector('.hero-ctas');
if(ctas&&!document.querySelector('.hero-price')){var d=document.createElement('div');d.className='hero-price';d.innerHTML='<span><b>딸기 단동 1통 65,000원</b> 80~100마리</span><span class="hp-sep">·</span><span>딸기 연동·타 작물 120마리 이상 <b>70,000원</b> · 배송비 포함</span><span class="hp-sep">·</span><span>기준 <b>단동200·연동250평당 1통</b> (완숙 단동300·연동350, 과수 노지300, 참외 단동200·연동250)</span><span class="hp-sep">·</span><span>교체 <b>30~45일 오래 사용</b></span><a href="#products">가격·구성 보기</a>';ctas.parentNode.insertBefore(d,ctas);}
document.querySelectorAll('.hero-ctas a').forEach(function(a){var t=a.textContent.replace(/\s+/g,' ').trim();if(t==='작물별 안내')a.textContent='작물별 기준 보기';if(t==='통수 계산기')a.textContent='내 하우스 통수 계산';});
var reps=[[/한 통으로 약 45일, 보통 1\.5~2개월 주기로 교체합니다/g,'한 통은 30~45일 오래 사용합니다'],[/보통 1\.5~2개월 주기로 새 벌통으로 교체합니다/g,'구매 후 30~45일 오래 사용, 45일이 지나면 서둘러 새 벌통으로 교체합니다'],[/보통 1\.5~2개월마다 교체를 권합니다/g,'구매 후 30일 교체를 권하고, 45일이 지나면 오래 사용하세요'],[/약 45일 주기로 교체/g,'구매 후 30~45일 오래 사용 · 45일까지 오래 사용'],[/교체 주기 약 45일/g,'교체 주기 30~45일 오래 사용'],[/약 45일 교체/g,'30~45일 오래 사용 교체'],[/1\.5~2개월/g,'30~45일 오래 사용'],[/\uFFFD/g,'']];
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
nodes.forEach(function(n){var v=n.nodeValue,o=v;reps.forEach(function(r){v=v.replace(r[0],r[1]);});if(v!==o)n.nodeValue=v;});
var seenP={};document.querySelectorAll('p').forEach(function(p){var t=p.textContent.replace(/\s+/g,' ').trim();if(t.length>60){if(seenP[t])p.remove();else seenP[t]=1;}});
var newsHrefs={};document.querySelectorAll('.news-card').forEach(function(c){newsHrefs[c.href]=1;});
document.querySelectorAll('a').forEach(function(a){if(!a.classList.contains('news-card')&&newsHrefs[a.href]&&a.textContent.indexOf('유튜브 쇼츠 보기')>-1)a.remove();});
document.querySelectorAll('h2,h3,p,div,span').forEach(function(el){if(el.children.length===0&&el.textContent.indexOf('새 쇼츠 4편')>-1)el.remove();});
document.querySelectorAll('.news-card').forEach(function(c){var h=c.querySelector('h3');if(h)c.setAttribute('aria-label',h.textContent.trim()+' 보러 가기');var o=c.querySelector('.open');if(o)o.textContent='보러 가기 →';});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* v7 UX90 패치: 실제 .cta에 가격바, 버튼명, 중복 소개·쇼츠 제목 삭제 */
(function(){
function run(){
var cta=document.querySelector('.hero .cta');
if(cta&&!document.querySelector('.hero-price')){var d=document.createElement('div');d.className='hero-price';d.innerHTML='<span><b>딸기 단동 1통 65,000원</b> 80~100마리</span><span class="hp-sep">·</span><span>딸기 연동·타 작물 120마리 이상 <b>70,000원</b> · 배송비 포함</span><span class="hp-sep">·</span><span>기준 <b>단동200·연동250평당 1통</b> (완숙 단동300·연동350, 과수 노지300, 참외 단동200·연동250)</span><span class="hp-sep">·</span><span>교체 <b>30~45일 오래 사용</b></span><a href="#products">가격·구성 보기</a>';cta.parentNode.insertBefore(d,cta);}
if(cta)cta.querySelectorAll('a').forEach(function(a){var href=a.getAttribute('href')||'';if(href.indexOf('calculator')>-1)a.textContent='내 하우스 통수 계산';if(href.indexOf('#buy-guide')>-1)a.textContent='작물별 기준 보기';});
var seenIntro=0;document.querySelectorAll('p').forEach(function(el){var t=el.textContent.replace(/\s+/g,' ').trim();if(t.indexOf('강한벌은 양봉과 작물 수정을')===0&&t.length<300){seenIntro++;if(seenIntro>1)el.remove();}});
document.querySelectorAll('h2,h3,p,span,strong').forEach(function(el){var t=el.textContent.replace(/\s+/g,' ').trim();if(t.indexOf('새 쇼츠 4편')>-1&&t.length<90){var box=el;for(var i=0;i<3&&box.parentElement;i++){if(box.parentElement.textContent.replace(/\s+/g,' ').trim().length<120)box=box.parentElement;else break;}box.remove();}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* v8 중복 소개 문단(수정벌은 시설재배…) 2번째 삭제 */
(function(){function run(){var seen=0;document.querySelectorAll('p').forEach(function(el){var t=el.textContent.replace(/\s+/g,' ').trim();if(t.indexOf('수정벌은 시설재배 작물의 꽃을')===0){seen++;if(seen>1)el.remove();}});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();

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
    +'<a href="calculator.html">통수계산기</a>'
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

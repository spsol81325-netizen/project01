// ...existing code...
(function(){
    const SHOW_AFTER = 200; // 몇 px 이상 스크롤 시 버튼 보이기
    const btn = document.querySelector('.top');

    if (!btn) return;

    // 초기 숨김(이미 CSS에 display:none 되어 있어도 안전하게 설정)
    btn.style.display = 'none';
    btn.style.transition = 'opacity 0.25s ease';

    let visible = false;
    function updateVisibility(){
        const shouldShow = window.scrollY > SHOW_AFTER;
        if (shouldShow && !visible){
            btn.style.display = 'block';
            // 작은 지연으로 CSS transition이 동작하도록 함
            requestAnimationFrame(() => { btn.style.opacity = '1'; });
            visible = true;
        } else if (!shouldShow && visible) {
            btn.style.opacity = '0';
            // fade 아웃 후 display none
            setTimeout(() => { if (!visible) btn.style.display = 'none'; }, 250);
            visible = false;
        }
    }

    // 스크롤 시 표시 토글
    window.addEventListener('scroll', updateVisibility, { passive: true });

    // 버튼 클릭 -> 부드럽게 스크롤 업
    btn.addEventListener('click', function(e){
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 접근성: Enter/Space로 동작
    btn.addEventListener('keydown', function(e){
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    // 초기 상태 계산
    updateVisibility();
})();
// ...existing code...
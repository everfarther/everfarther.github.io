/* 2026-11-15(신규, 사용자 요청): 게임 페이지 전용 터치 보호 — 롱프레스 메뉴(contextmenu)·글자 선택 시작(selectstart)·이미지 끌기(dragstart)를 터치 기기에서 차단.
   입력창/.selectable 안에서는 허용. 데스크톱(마우스)에서는 우클릭/드래그를 건드리지 않음. touch-guard.css와 같이 쓸 것. */
(function () {
    var coarse = window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    function allowed(t) { return !!(t && t.closest && t.closest('input, textarea, [contenteditable], .selectable')); }
    if (coarse) {
        document.addEventListener('contextmenu', function (e) { if (!allowed(e.target)) e.preventDefault(); });
        document.addEventListener('selectstart', function (e) { if (!allowed(e.target)) e.preventDefault(); });
    }
    // 2026-11-15(사용자 제보 — 아이폰 상승 버튼에서 손가락 근처에 둥근 돋보기(루페)가 간헐적으로 뜸): 루페는 iOS가 길게 누름을 글자 선택 제스처로 오인해 선택을 시작할 때 뜨므로,
    // 선택이 생기는 즉시(selectionchange) 지워서 루페를 끊음(입력창/.selectable 안의 선택은 그대로 둠). 터치 기기에서만 동작.
    if (coarse) {
        document.addEventListener('selectionchange', function () {
            var sel = window.getSelection && window.getSelection();
            if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
            var n = sel.anchorNode, el = n && (n.nodeType === 1 ? n : n.parentElement);
            if (allowed(el)) return;
            sel.removeAllRanges();
        });
    }
    document.addEventListener('dragstart', function (e) { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); });
})();

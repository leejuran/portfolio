/* =========================================================
   포트폴리오 스크립트
   규칙: var 대신 const/let, onclick 대신 addEventListener, 인라인 style 금지
   ========================================================= */

// 바닥글 연도를 올해로 자동 표시
const yearEl = document.querySelector('#current-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   다음 단계에서 차례로 채울 기능 목록
   1. 다크모드 버튼 (localStorage에 기억)
   2. 햄버거 메뉴 열고 닫기
   3. 스크롤 기능: 60px 넘으면 머리글 배경, 300px 넘으면 '맨 위로' 버튼,
      IntersectionObserver(threshold 0.2)로 섹션 나타나기 효과
   4. Hero 역할 타이핑 효과
   5. 문의 폼 입력값 검사
   6. GitHub API로 저장소 카드 불러오기 (로딩 / 에러 / 빈 상태)
   --------------------------------------------------------- */

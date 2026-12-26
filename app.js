document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("[data-newsletter-form]");
  if (!form) return;

  const input = form.querySelector('input[type="email"]');
  const status = form.querySelector("[data-newsletter-status]");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = input.value.trim();
    if (!email) return;
    status.textContent = `${email} 주소로 Mong&Berti Baking Studio 뉴스레터 구독이 신청되었습니다.`;
    form.reset();
  });
});
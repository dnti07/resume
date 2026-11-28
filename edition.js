(() => {
  const section = document.querySelector("#credentials");
  const cards = [...section.querySelectorAll(".credential-grid article")];
  const filters = [...section.querySelectorAll("[data-issuer]")];
  const dialog = document.querySelector("#badge-detail");
  const names = cards.map(card => card.querySelector("span").textContent.trim());
  const words = {
    en: ["All", "Issuer", "Close", "View badge"],
    ar: ["الكل", "الجهة المصدرة", "إغلاق", "عرض الشارة"],
    ja: ["すべて", "発行元", "閉じる", "バッジを表示"]
  };
  function labels() {
    const [all, issuer, close, open] = words[document.documentElement.lang] || words.en;
    filters[0].textContent = all;
    filters[0].parentElement.setAttribute("aria-label", issuer);
    dialog.querySelector("button").textContent = close;
    cards.forEach(card => card.querySelector("button").setAttribute("aria-label", open + " — " + card.querySelector("h3").textContent));
  }
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(filter => filter.setAttribute("aria-pressed", String(filter === button)));
    cards.forEach((card, i) => { card.hidden = button.dataset.issuer !== "*" && button.dataset.issuer !== names[i]; });
  }));
  cards.forEach(card => card.querySelector("button").addEventListener("click", () => {
    const art = card.querySelector("img");
    const link = card.querySelector("a");
    const preview = new Image();
    preview.alt = "";
    preview.src = art.currentSrc || art.src;
    dialog.querySelector("h2").before(preview);
    dialog.querySelector("h2").textContent = card.querySelector("h3").textContent;
    dialog.querySelector("a").href = link.href;
    dialog.querySelector("a").textContent = link.textContent;
    dialog.showModal();
  }));
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => dialog.querySelector("img")?.remove());
  labels();
  new MutationObserver(labels).observe(document.documentElement, {attributes:true, attributeFilter:["data-language-ready"]});
})();

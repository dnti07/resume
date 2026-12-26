// Optional enhancements. Each preview is an ordinary JPEG link without JS.
(() => {
  const hero = document.querySelector(".hero");
  const menu = document.getElementById("menu");
  const mobile = document.getElementById("mobile-nav");
  const desktop = matchMedia("(min-width: 971px)");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const pointer = matchMedia("(hover: hover) and (pointer: fine)");

  function closeMenu() {
    mobile.hidden = true;
    menu.setAttribute("aria-expanded", "false");
  }
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !mobile.hidden) {
      closeMenu();
      menu.focus();
    }
  });
  const dismissMenu = event => {
    if (!mobile.hidden && !menu.contains(event.target) && !mobile.contains(event.target)) closeMenu();
  };
  document.addEventListener("pointerdown", dismissMenu);
  document.addEventListener("focusin", dismissMenu);
  desktop.addEventListener("change", closeMenu);

  const viewer = document.getElementById("work-viewer");
  const title = document.getElementById("viewer-title");
  const count = document.getElementById("viewer-position");
  const study = document.getElementById("viewer-link");
  const stage = viewer.querySelector(".viewer-stage");
  const zoom = stage.querySelector(".viewer-zoom");
  const previews = [...document.querySelectorAll(".exhibit-art")];
  let position = 0;
  let swiped = false;
  const direction = () => document.documentElement.dir === "rtl" ? -1 : 1;
  function display(index) {
    position = (index + previews.length) % previews.length;
    const preview = previews[position];
    const record = preview.nextElementSibling;
    const thumbnail = preview.querySelector("img");
    const image = new Image();
    image.alt = thumbnail.alt;
    image.addEventListener("error", () => {
      // The offline shell includes the compact previews. Full screens load on demand.
      if (thumbnail.currentSrc && thumbnail.currentSrc !== image.src) image.src = thumbnail.currentSrc;
    }, {once:true});
    image.src = preview.href;
    image.draggable = false;
    zoom.querySelector("img")?.remove();
    zoom.append(image);
    zoom.setAttribute("aria-pressed", "false");
    stage.scrollTo(0, 0);
    title.textContent = record.querySelector("h3").textContent;
    count.textContent = (position + 1) + " / " + previews.length;
    study.href = record.href;
  }
  // Zoom around the tap target. Keyboard activation centres the image instead.
  zoom.addEventListener("click", event => {
    if (swiped && event.detail) return;
    const expand = zoom.getAttribute("aria-pressed") === "false";
    const rect = stage.getBoundingClientRect();
    const x = event.detail ? event.clientX - rect.left : rect.width / 2;
    const y = event.detail ? event.clientY - rect.top : rect.height / 2;
    zoom.setAttribute("aria-pressed", String(expand));
    stage.scrollTo(expand ? x : 0, expand ? y : 0);
  });
  if (typeof viewer.showModal === "function") {
    previews.forEach((link, i) => {
      link.setAttribute("aria-haspopup", "dialog");
      link.setAttribute("aria-controls", viewer.id);
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        display(i);
        viewer.showModal();
      });
    });
  }
  document.getElementById("previous-work").addEventListener("click", () => display(position - 1));
  document.getElementById("next-work").addEventListener("click", () => display(position + 1));
  viewer.addEventListener("keydown", event => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    display(position + (event.key === "ArrowRight" ? 1 : -1) * direction());
  });
  study.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  let start;
  stage.addEventListener("pointerdown", event => {
    swiped = false;
    if (event.pointerType !== "touch" || zoom.getAttribute("aria-pressed") === "true") return;
    start = event.isPrimary ? {x:event.clientX, y:event.clientY} : null;
  });
  stage.addEventListener("pointercancel", () => { start = null; });
  stage.addEventListener("pointerup", event => {
    if (!start || event.pointerType !== "touch") return;
    const travel = start.x - event.clientX;
    if (Math.abs(travel) > Math.max(48, 1.5 * Math.abs(start.y - event.clientY))) {
      // A horizontal touch gesture may also synthesize a click.
      swiped = true;
      display(position + Math.sign(travel) * direction());
    }
    start = null;
  });

  // No animation loop. Only the engraved layers move, and only in response to input.
  let frame = 0;
  function resetDepth() {
    cancelAnimationFrame(frame);
    hero.style.removeProperty("--dx");
    hero.style.removeProperty("--dy");
  }
  function depth(event) {
    if (event.pointerType === "touch") return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      hero.style.setProperty("--dx", (x * 16).toFixed(2) + "px");
      hero.style.setProperty("--dy", (y * 12).toFixed(2) + "px");
    });
  }
  function updateDepth() {
    resetDepth();
    if (motion.matches && pointer.matches && desktop.matches) hero.addEventListener("pointermove", depth);
    else hero.removeEventListener("pointermove", depth);
  }
  [motion, pointer, desktop].forEach(query => query.addEventListener("change", updateDepth));
  hero.addEventListener("pointerleave", resetDepth);
  updateDepth();

  const bar = document.getElementById("scroll-progress-bar");
  const progress = () => {
    const range = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, scrollY / Math.max(1, range))) + ")";
  };
  addEventListener("scroll", progress, {passive:true});
  addEventListener("resize", progress);
  if (location.hash) requestAnimationFrame(progress);
  if (!("IntersectionObserver" in window)) return;
  const links = [...document.querySelectorAll(".desktop-nav a")];
  const category = {
    "current-status":"academic-path", "iitm-learning":"academic-path", next:"academic-path",
    work:"selected-work", "public-systems":"research", evidence:"credentials", resume:"contact"
  };
  const tracking = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.id;
      for (const link of links) {
        if (link.hash === "#" + (category[id] || id)) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
  }, {rootMargin:"-15% 0px -65% 0px"});
  document.querySelectorAll("main > section[id], #contact").forEach(section => tracking.observe(section));
  // Start transitions when content enters the viewport. Nothing waits hidden offscreen.
  if (motion.matches) {
    const entrance = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (motion.matches && !entry.target.matches(":target")) entry.target.classList.add("entered");
        entrance.unobserve(entry.target);
      }
    });
    document.querySelectorAll(".selected-highlights header,.exhibit,.section-head,.case,.research-card,.path-card,.dpg-media,.guide-shelf header")
      .forEach(element => entrance.observe(element));
  }
})();

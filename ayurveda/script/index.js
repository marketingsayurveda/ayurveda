document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  document.querySelectorAll(".retreat-card__more").forEach((button) => {
    const panel = button.nextElementSibling;
    if (!panel || !panel.classList.contains("retreat-card__toogle")) return;

    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", () => {
      const isOpen = panel.classList.toggle("is-open");
      button.classList.toggle("is-open", isOpen);
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Galerías: el swipe lo resuelve el scroll nativo; aquí solo van las flechas
  // y el contador, sincronizados con la posición real del scroll.
  document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const track = gallery.querySelector(".gallery__track");
    const prev = gallery.querySelector(".gallery__arrow--prev");
    const next = gallery.querySelector(".gallery__arrow--next");
    const counter = gallery.querySelector(".gallery__counter");
    const total = track.children.length;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Destino de las flechas: permite encadenar clics durante la animación.
    let targetIndex = 0;
    let settleTimer;

    const currentIndex = () =>
      track.clientWidth ? Math.round(track.scrollLeft / track.clientWidth) : 0;

    const update = () => {
      const index = currentIndex();
      counter.textContent = `${index + 1} / ${total}`;
      prev.disabled = index === 0;
      next.disabled = index === total - 1;
    };

    const move = (step) => {
      targetIndex = Math.min(Math.max(targetIndex + step, 0), total - 1);
      track.scrollTo({
        left: targetIndex * track.clientWidth,
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
    };

    prev.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    track.addEventListener(
      "scroll",
      () => {
        update();
        // Tras un swipe, las flechas continúan desde la foto visible.
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          targetIndex = currentIndex();
        }, 150);
      },
      { passive: true },
    );
    update();
  });
});

(() => {
  "use strict";

  const previewImg = document.getElementById("preview-image");
  const controlBar = document.getElementById("control-bar");
  const statusEl = document.getElementById("effect-status");
  const buttons = Array.from(controlBar.querySelectorAll(".filter-btn"));

  const EFFECT_CLASSES = buttons.map((btn) => `effect-${btn.dataset.effect}`);

  function applyEffect(selectedBtn) {
    const effectKey = selectedBtn.dataset.effect;
    if (!effectKey) {
      return;
    }

    EFFECT_CLASSES.forEach((cls) => previewImg.classList.remove(cls));
    previewImg.classList.add(`effect-${effectKey}`);

    buttons.forEach((btn) => {
      const isSelected = btn === selectedBtn;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    statusEl.textContent = `Hiệu ứng đang chọn: ${selectedBtn.textContent.trim()}`;
  }

  controlBar.addEventListener("click", (event) => {
    const clickedBtn = event.target.closest(".filter-btn");
    if (!clickedBtn) {
      return;
    }
    applyEffect(clickedBtn);
  });
})();

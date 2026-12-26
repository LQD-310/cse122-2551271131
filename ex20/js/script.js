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

  controlBar.addEventListener("keydown", (event) => {
    const currentIndex = buttons.indexOf(document.activeElement);
    if (currentIndex === -1) {
      return;
    }

    let nextIndex = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = buttons.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      buttons[nextIndex].focus();
      applyEffect(buttons[nextIndex]);
    }
  });
})();

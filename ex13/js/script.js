(function () {
  "use strict";

  const hourTensEl = document.getElementById("hour-tens");
  const hourUnitsEl = document.getElementById("hour-units");
  const minuteTensEl = document.getElementById("minute-tens");
  const minuteUnitsEl = document.getElementById("minute-units");
  const secondTensEl = document.getElementById("second-tens");
  const secondUnitsEl = document.getElementById("second-units");

  const colonHmEl = document.getElementById("colon-hm");
  const colonMsEl = document.getElementById("colon-ms");
  const greetingEl = document.getElementById("greeting-message");
  const srTimeEl = document.getElementById("clock-time-text");

  function setDigitImage(imgEl, digit) {
    const filePath = `images/0${digit}.gif`;
    if (imgEl.getAttribute("src") !== filePath) {
      imgEl.setAttribute("src", filePath);
      imgEl.setAttribute("alt", String(digit));
    }
  }

  function getGreetingByHour(hour) {
    if (hour < 12) {
      return "Chào buổi sáng";
    }
    if (hour <= 17) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const hourTens = Math.floor(hours / 10);
    const hourUnits = hours % 10;
    const minuteTens = Math.floor(minutes / 10);
    const minuteUnits = minutes % 10;
    const secondTens = Math.floor(seconds / 10);
    const secondUnits = seconds % 10;

    setDigitImage(hourTensEl, hourTens);
    setDigitImage(hourUnitsEl, hourUnits);
    setDigitImage(minuteTensEl, minuteTens);
    setDigitImage(minuteUnitsEl, minuteUnits);
    setDigitImage(secondTensEl, secondTens);
    setDigitImage(secondUnitsEl, secondUnits);

    const isDimmed = seconds % 2 === 1;
    colonHmEl.classList.toggle("is-dimmed", isDimmed);
    colonMsEl.classList.toggle("is-dimmed", isDimmed);

    greetingEl.textContent = getGreetingByHour(hours);
    srTimeEl.textContent = `${hourTens}${hourUnits}:${minuteTens}${minuteUnits}:${secondTens}${secondUnits}`;
  }

  updateClock();
  setInterval(updateClock, 1000);
})();

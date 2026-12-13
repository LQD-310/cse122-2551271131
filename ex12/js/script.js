(function () {
  "use strict";

  const formEl = document.getElementById("calendar-form");
  const dayInputEl = document.getElementById("input-day");
  const monthInputEl = document.getElementById("input-month");
  const yearInputEl = document.getElementById("input-year");

  const displayYearEl = document.getElementById("display-year");
  const displayMonthEl = document.getElementById("display-month");
  const displayDayEl = document.getElementById("display-day");
  const displayWeekdayEl = document.getElementById("display-weekday");
  const greetingEl = document.getElementById("greeting-message");
  const feedbackEl = document.getElementById("form-feedback");

  const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
  });

  function getGreetingByHour(hour) {
    if (hour < 12) {
      return "Chào buổi sáng!";
    }
    if (hour <= 17) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function updateGreeting() {
    const currentHour = new Date().getHours();
    greetingEl.textContent = getGreetingByHour(currentHour);
  }

  function formatVietnameseWeekday(date) {
    const rawWeekday = weekdayFormatter.format(date);
    return rawWeekday.charAt(0).toUpperCase() + rawWeekday.slice(1);
  }

  function isValidCalendarDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
      return false;
    }
    if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    const candidate = new Date(year, month - 1, day);
    candidate.setFullYear(year);
    return (
      candidate.getFullYear() === year &&
      candidate.getMonth() === month - 1 &&
      candidate.getDate() === day
    );
  }

  function renderCalendar(day, month, year) {
    const selectedDate = new Date(year, month - 1, day);
    selectedDate.setFullYear(year);

    displayYearEl.textContent = String(year);
    displayMonthEl.textContent = `Tháng ${month}`;
    displayDayEl.textContent = String(day);
    displayWeekdayEl.textContent = formatVietnameseWeekday(selectedDate);
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    const day = Number(dayInputEl.value);
    const month = Number(monthInputEl.value);
    const year = Number(yearInputEl.value);

    if (!isValidCalendarDate(day, month, year)) {
      feedbackEl.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.";
      return;
    }

    feedbackEl.textContent = "";
    renderCalendar(day, month, year);
    updateGreeting();
  }

  formEl.addEventListener("submit", handleFormSubmit);

  // Initialize calendar and greeting on load
  updateGreeting();
  renderCalendar(
    Number(dayInputEl.value),
    Number(monthInputEl.value),
    Number(yearInputEl.value)
  );
})();

(() => {
  "use strict";

  const formEl = document.getElementById("todo-form");
  const inputEl = document.getElementById("task-input");
  const listEl = document.getElementById("todo-list");
  const footerEl = document.getElementById("todo-footer");

  let nextId = 4;
  let tasks = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
  ];

  function updateCounter() {
    const remaining = tasks.filter((task) => !task.done).length;
    footerEl.textContent = `Còn ${remaining} việc chưa hoàn thành`;
  }

  function renderTasks() {
    listEl.innerHTML = "";

    if (tasks.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "empty-state";
      emptyItem.textContent = "Chưa có công việc nào. Hãy thêm việc mới ở phía trên!";
      listEl.appendChild(emptyItem);
      updateCounter();
      return;
    }

    tasks.forEach((task) => {
      const itemEl = document.createElement("li");
      itemEl.className = task.done ? "todo-item is-done" : "todo-item";
      itemEl.dataset.id = String(task.id);

      const checkboxBtn = document.createElement("button");
      checkboxBtn.type = "button";
      checkboxBtn.className = "task-checkbox";
      checkboxBtn.setAttribute("role", "checkbox");
      checkboxBtn.setAttribute("aria-checked", String(task.done));
      checkboxBtn.setAttribute(
        "aria-label",
        task.done
          ? `Bỏ đánh dấu hoàn thành: ${task.text}`
          : `Đánh dấu hoàn thành: ${task.text}`
      );
      if (task.done) {
        const checkMark = document.createElement("span");
        checkMark.setAttribute("aria-hidden", "true");
        checkMark.textContent = "✓";
        checkboxBtn.appendChild(checkMark);
      }

      const labelEl = document.createElement("span");
      labelEl.className = "task-label";
      labelEl.textContent = task.text;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-button";
      deleteBtn.textContent = "Xoá";
      deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.text}`);

      itemEl.append(checkboxBtn, labelEl, deleteBtn);
      listEl.appendChild(itemEl);
    });

    updateCounter();
  }

  function addTask(rawText) {
    const text = rawText.trim();
    if (!text) {
      return;
    }

    tasks.push({
      id: nextId,
      text,
      done: false
    });
    nextId += 1;

    inputEl.value = "";
    inputEl.focus();
    renderTasks();
  }

  function toggleTask(taskId) {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, done: !task.done } : task
    );
    renderTasks();
  }

  function deleteTask(taskId) {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks();
  }

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(inputEl.value);
  });

  listEl.addEventListener("click", (event) => {
    const itemEl = event.target.closest(".todo-item");
    if (!itemEl) {
      return;
    }

    const taskId = Number(itemEl.dataset.id);
    if (event.target.closest(".delete-button")) {
      deleteTask(taskId);
      return;
    }

    toggleTask(taskId);
  });

  renderTasks();
})();

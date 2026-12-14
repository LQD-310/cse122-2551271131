(() => {
  "use strict";

  const formEl = document.getElementById("register-form");
  const fullNameEl = document.getElementById("full-name");
  const emailEl = document.getElementById("email");
  const passwordEl = document.getElementById("password");
  const confirmPasswordEl = document.getElementById("confirm-password");
  const statusEl = document.getElementById("form-status");

  const feedbackMap = {
    fullName: document.getElementById("full-name-feedback"),
    email: document.getElementById("email-feedback"),
    password: document.getElementById("password-feedback"),
    confirmPassword: document.getElementById("confirm-password-feedback")
  };

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldState(inputEl, feedbackEl, isValid, message) {
    inputEl.classList.toggle("is-valid", isValid);
    inputEl.classList.toggle("is-invalid", !isValid);
    inputEl.setAttribute("aria-invalid", String(!isValid));

    feedbackEl.classList.toggle("is-valid", isValid);
    feedbackEl.classList.toggle("is-invalid", !isValid);
    feedbackEl.textContent = isValid ? `✓ ${message}` : `✗ ${message}`;
  }

  function validateFullName() {
    const value = fullNameEl.value.trim();
    if (!value) {
      setFieldState(fullNameEl, feedbackMap.fullName, false, "Họ và tên không được để trống");
      return false;
    }
    if (value.length < 2) {
      setFieldState(fullNameEl, feedbackMap.fullName, false, "Họ và tên phải có ít nhất 2 ký tự");
      return false;
    }
    setFieldState(fullNameEl, feedbackMap.fullName, true, "Hợp lệ");
    return true;
  }

  function validateEmail() {
    const value = emailEl.value.trim();
    if (!value) {
      setFieldState(emailEl, feedbackMap.email, false, "Email không được để trống");
      return false;
    }
    if (!value.includes("@")) {
      setFieldState(emailEl, feedbackMap.email, false, "Email không hợp lệ (thiếu ký tự @)");
      return false;
    }
    if (!EMAIL_REGEX.test(value)) {
      setFieldState(emailEl, feedbackMap.email, false, "Email không hợp lệ (thiếu tên miền)");
      return false;
    }
    setFieldState(emailEl, feedbackMap.email, true, "Hợp lệ");
    return true;
  }

  function validatePassword() {
    const value = passwordEl.value;
    if (!value) {
      setFieldState(passwordEl, feedbackMap.password, false, "Mật khẩu không được để trống");
      return false;
    }
    if (value.length < 6) {
      setFieldState(passwordEl, feedbackMap.password, false, "Mật khẩu phải có ít nhất 6 ký tự");
      return false;
    }
    setFieldState(passwordEl, feedbackMap.password, true, "Hợp lệ");
    return true;
  }

  function validateConfirmPassword() {
    const value = confirmPasswordEl.value;
    if (!value) {
      setFieldState(
        confirmPasswordEl,
        feedbackMap.confirmPassword,
        false,
        "Vui lòng nhập lại mật khẩu xác nhận"
      );
      return false;
    }
    if (value !== passwordEl.value) {
      setFieldState(
        confirmPasswordEl,
        feedbackMap.confirmPassword,
        false,
        "Mật khẩu xác nhận không khớp"
      );
      return false;
    }
    setFieldState(confirmPasswordEl, feedbackMap.confirmPassword, true, "Hợp lệ");
    return true;
  }

  function clearFormStatus() {
    statusEl.textContent = "";
    statusEl.classList.remove("is-success");
  }

  fullNameEl.addEventListener("input", () => {
    clearFormStatus();
    validateFullName();
  });

  emailEl.addEventListener("input", () => {
    clearFormStatus();
    validateEmail();
  });

  passwordEl.addEventListener("input", () => {
    clearFormStatus();
    validatePassword();
    if (confirmPasswordEl.value.length > 0 || confirmPasswordEl.classList.contains("is-invalid")) {
      validateConfirmPassword();
    }
  });

  confirmPasswordEl.addEventListener("input", () => {
    clearFormStatus();
    validateConfirmPassword();
  });

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();

    const checks = [
      { valid: validateFullName(), el: fullNameEl },
      { valid: validateEmail(), el: emailEl },
      { valid: validatePassword(), el: passwordEl },
      { valid: validateConfirmPassword(), el: confirmPasswordEl }
    ];

    const firstInvalid = checks.find((item) => !item.valid);
    if (firstInvalid) {
      clearFormStatus();
      firstInvalid.el.focus();
      return;
    }

    statusEl.textContent = "✓ Đăng ký tài khoản thành công!";
    statusEl.classList.add("is-success");
  });
})();

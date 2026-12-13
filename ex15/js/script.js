(() => {
  "use strict";

  const expressionEl = document.getElementById("expression-display");
  const resultEl = document.getElementById("result-display");
  const keypadEl = document.getElementById("calculator-keypad");

  let expression = "";
  let justEvaluated = false;

  const OPERATORS = new Set(["+", "−", "×", "÷"]);

  function updateDisplay(resultText, isError = false) {
    expressionEl.textContent = expression || "\u00A0";
    resultEl.textContent = resultText;
    resultEl.classList.toggle("is-error", isError);
  }

  function formatNumber(value) {
    if (!Number.isFinite(value)) {
      throw new Error("DIV_ZERO");
    }
    const rounded = Math.round(value * 1e10) / 1e10;
    return String(Object.is(rounded, -0) ? 0 : rounded);
  }

  function tokenize(raw) {
    const normalized = raw
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/\s+/g, "");

    const tokens = [];
    let i = 0;

    while (i < normalized.length) {
      const ch = normalized[i];

      if (/\d|\./.test(ch)) {
        let numStr = "";
        let dotCount = 0;
        while (i < normalized.length && /\d|\./.test(normalized[i])) {
          if (normalized[i] === ".") {
            dotCount += 1;
            if (dotCount > 1) {
              throw new Error("SYNTAX");
            }
          }
          numStr += normalized[i];
          i += 1;
        }
        if (numStr === ".") {
          throw new Error("SYNTAX");
        }
        tokens.push({ type: "number", value: parseFloat(numStr) });
        continue;
      }

      if ("+-*/%()".includes(ch)) {
        tokens.push({ type: "op", value: ch });
        i += 1;
        continue;
      }

      throw new Error("SYNTAX");
    }

    return tokens;
  }

  function evaluateExpression(raw) {
    const tokens = tokenize(raw);
    if (tokens.length === 0) {
      return 0;
    }

    let pos = 0;

    function peek() {
      return tokens[pos];
    }

    function consume() {
      const token = tokens[pos];
      pos += 1;
      return token;
    }

    function parseAddSub() {
      let left = parseMulDiv();
      while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const right = parseMulDiv();
        left = op === "+" ? left + right : left - right;
      }
      return left;
    }

    function parseMulDiv() {
      let left = parseUnary();
      while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
        const op = consume().value;
        const right = parseUnary();
        if (op === "/") {
          if (right === 0) {
            throw new Error("DIV_ZERO");
          }
          left /= right;
        } else {
          left *= right;
        }
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        const op = consume().value;
        const val = parseUnary();
        return op === "-" ? -val : val;
      }
      return parsePostfix();
    }

    function parsePostfix() {
      let val = parsePrimary();
      while (peek() && peek().type === "op" && peek().value === "%") {
        consume();
        val /= 100;
      }
      return val;
    }

    function parsePrimary() {
      const token = peek();
      if (!token) {
        throw new Error("SYNTAX");
      }

      if (token.type === "number") {
        consume();
        return token.value;
      }

      if (token.type === "op" && token.value === "(") {
        consume();
        const inner = parseAddSub();
        if (!peek() || peek().type !== "op" || peek().value !== ")") {
          throw new Error("SYNTAX");
        }
        consume();
        return inner;
      }

      throw new Error("SYNTAX");
    }

    const result = parseAddSub();
    if (pos !== tokens.length) {
      throw new Error("SYNTAX");
    }
    return result;
  }

  function getLastNonSpaceChar() {
    const trimmed = expression.trimEnd();
    return trimmed.length > 0 ? trimmed[trimmed.length - 1] : "";
  }

  function appendValue(value) {
    if (justEvaluated) {
      if (OPERATORS.has(value) || value === "%") {
        const currentResult = resultEl.classList.contains("is-error") ? "" : resultEl.textContent;
        expression = currentResult;
      } else {
        expression = "";
      }
      justEvaluated = false;
    }

    const lastChar = getLastNonSpaceChar();

    if (OPERATORS.has(value)) {
      if (!expression && value !== "−") {
        return;
      }
      if (OPERATORS.has(lastChar)) {
        expression = expression.trimEnd().slice(0, -1).trimEnd();
      }
      expression = expression ? `${expression.trimEnd()} ${value} ` : `${value}`;
    } else if (value === ".") {
      const parts = expression.split(/[\s+\-−×÷()%]+/);
      const currentNumber = parts[parts.length - 1] || "";
      if (currentNumber.includes(".")) {
        return;
      }
      expression += currentNumber === "" ? "0." : ".";
    } else if (value === "%") {
      if (!lastChar || OPERATORS.has(lastChar) || lastChar === "(") {
        return;
      }
      expression += "%";
    } else {
      if (lastChar === ")" || lastChar === "%") {
        expression += ` × ${value}`;
      } else {
        expression += value;
      }
    }

    updateDisplay(resultEl.classList.contains("is-error") ? "0" : resultEl.textContent, false);
  }

  function appendParenthesis() {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }

    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    const lastChar = getLastNonSpaceChar();

    if (openCount > closeCount && lastChar && !OPERATORS.has(lastChar) && lastChar !== "(") {
      expression += ")";
    } else if (lastChar && (/\d/.test(lastChar) || lastChar === ")" || lastChar === "%")) {
      expression += " × (";
    } else {
      expression += "(";
    }

    updateDisplay(resultEl.classList.contains("is-error") ? "0" : resultEl.textContent, false);
  }

  function clearAll() {
    expression = "";
    justEvaluated = false;
    updateDisplay("0", false);
  }

  function calculate() {
    if (!expression.trim()) {
      return;
    }
    try {
      const value = evaluateExpression(expression);
      const formatted = formatNumber(value);
      justEvaluated = true;
      updateDisplay(formatted, false);
    } catch (err) {
      justEvaluated = true;
      const msg = err.message === "DIV_ZERO" ? "Lỗi: Chia cho 0" : "Lỗi cú pháp";
      updateDisplay(msg, true);
    }
  }

  keypadEl.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) {
      return;
    }

    const { action, value } = button.dataset;
    if (action === "clear") {
      clearAll();
    } else if (action === "parenthesis") {
      appendParenthesis();
    } else if (action === "equals") {
      calculate();
    } else if (value) {
      appendValue(value);
    }
  });

  document.addEventListener("keydown", (event) => {
    const key = event.key;
    if (/^\d$/.test(key) || key === "." || key === "%") {
      appendValue(key);
    } else if (key === "+") {
      appendValue("+");
    } else if (key === "-") {
      appendValue("−");
    } else if (key === "*") {
      appendValue("×");
    } else if (key === "/") {
      event.preventDefault();
      appendValue("÷");
    } else if (key === "(" || key === ")") {
      appendParenthesis();
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      calculate();
    } else if (key === "Escape" || key === "Delete") {
      clearAll();
    } else if (key === "Backspace") {
      if (justEvaluated) {
        clearAll();
        return;
      }
      expression = expression.trimEnd().slice(0, -1).trimEnd();
      updateDisplay(expression ? resultEl.textContent : "0", false);
    }
  });
})();

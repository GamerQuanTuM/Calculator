const display = document.getElementById("display");
const buttons = document.querySelectorAll("[data-action]");
let currentValue = "";
let hasEvaluated = false;

function updateDisplay(value) {
  display.textContent = value || "0";
}

function appendDigit(digit) {
  if (hasEvaluated && !/[+\-*/.]/.test(digit)) {
    currentValue = "";
    hasEvaluated = false;
  }

  if (digit === ".") {
    const lastNumber = currentValue.split(/[+\-*/]/).pop();
    if (lastNumber.includes(".")) return;
    if (lastNumber === "") {
      currentValue += "0.";
      updateDisplay(currentValue);
      return;
    }
  }

  currentValue += digit;
  updateDisplay(currentValue);
}

function appendOperator(operator) {
  if (currentValue === "") return;
  if (/[+\-*/]$/.test(currentValue)) {
    currentValue = currentValue.slice(0, -1) + operator;
  } else {
    currentValue += operator;
  }
  hasEvaluated = false;
  updateDisplay(currentValue);
}

function clearAll() {
  currentValue = "";
  hasEvaluated = false;
  updateDisplay("0");
}

function deleteLast() {
  currentValue = currentValue.slice(0, -1);
  updateDisplay(currentValue);
}

function showError() {
  currentValue = "";
  updateDisplay("Error");
  hasEvaluated = false;
}

function calculateResult() {
  if (currentValue === "") return;

  if (/[+\-*/]$/.test(currentValue)) {
    currentValue = currentValue.slice(0, -1);
  }

  try {
    const normalized = currentValue.replace(/×/g, "*").replace(/÷/g, "/");
    const result = Function(`"use strict"; return (${normalized})`)();

    if (!Number.isFinite(result)) {
      showError();
      return;
    }

    currentValue = String(result);
    updateDisplay(currentValue);
    hasEvaluated = true;
  } catch {
    showError();
  }
}

function handleKey(event) {
  const key = event.key;

  if (/^[0-9]$/.test(key)) {
    appendDigit(key);
    return;
  }

  if (key === ".") {
    appendDigit(key);
    return;
  }

  if (key === "+" || key === "-" || key === "*" || key === "/") {
    appendOperator(key);
    return;
  }

  if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculateResult();
    return;
  }

  if (key === "Backspace") {
    deleteLast();
    return;
  }

  if (key === "Escape" || key.toLowerCase() === "c" || key === "Delete") {
    clearAll();
  }
}

buttons.forEach((button) => {
  const action = button.dataset.action;
  const value = button.dataset.value;

  button.addEventListener("click", () => {
    switch (action) {
      case "digit":
        appendDigit(value);
        break;
      case "operator":
        appendOperator(value);
        break;
      case "clear":
        clearAll();
        break;
      case "delete":
        deleteLast();
        break;
      case "equals":
        calculateResult();
        break;
    }
  });
});

document.addEventListener("keydown", handleKey);

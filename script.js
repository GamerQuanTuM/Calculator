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

function calculateResult() {
  if (currentValue === "") return;
  if (/[+\-*/]$/.test(currentValue)) {
    currentValue = currentValue.slice(0, -1);
  }

  try {
    const normalized = currentValue.replace(/×/g, "*").replace(/÷/g, "/");
    const result = Function(`"use strict"; return (${normalized})`)();
    currentValue = String(Number.isFinite(result) ? result : "0");
    updateDisplay(currentValue);
    hasEvaluated = true;
  } catch {
    updateDisplay("Error");
    currentValue = "";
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

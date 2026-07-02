const display = document.getElementById("display");
const buttons = document.querySelectorAll("[data-action]");
let currentValue = "";
let hasEvaluated = false;

function setDisplay(value) {
  display.textContent = value || "0";
}

function resetEvaluationState() {
  hasEvaluated = false;
}

function clearCurrentValue() {
  currentValue = "";
}

function isOperatorKey(key) {
  return ["+", "-", "*", "/"].includes(key);
}

function endsWithOperator(value) {
  return /[+\-*/]$/.test(value);
}

function getLastNumberSegment(value) {
  return value.split(/[+\-*/]/).pop();
}

function normalizeExpression(value) {
  return value.replace(/×/g, "*").replace(/÷/g, "/");
}

function evaluateExpression(expression) {
  return Function(`"use strict"; return (${expression})`)();
}

function appendDigit(digit) {
  if (hasEvaluated && !/[+\-*/.]/.test(digit)) {
    clearCurrentValue();
    resetEvaluationState();
  }

  if (digit === ".") {
    const lastNumber = getLastNumberSegment(currentValue);
    if (lastNumber.includes(".")) return;
    if (lastNumber === "") {
      currentValue += "0.";
      setDisplay(currentValue);
      return;
    }
  }

  currentValue += digit;
  setDisplay(currentValue);
}

function appendOperator(operator) {
  if (currentValue === "") return;

  if (endsWithOperator(currentValue)) {
    currentValue = currentValue.slice(0, -1) + operator;
  } else {
    currentValue += operator;
  }

  resetEvaluationState();
  setDisplay(currentValue);
}

function clearAll() {
  clearCurrentValue();
  resetEvaluationState();
  setDisplay("0");
}

function deleteLast() {
  currentValue = currentValue.slice(0, -1);
  setDisplay(currentValue);
}

function showError() {
  clearCurrentValue();
  resetEvaluationState();
  setDisplay("Error");
}

function calculateResult() {
  if (currentValue === "") return;

  if (endsWithOperator(currentValue)) {
    currentValue = currentValue.slice(0, -1);
  }

  const normalized = normalizeExpression(currentValue);

  try {
    const result = evaluateExpression(normalized);

    if (!Number.isFinite(result)) {
      showError();
      return;
    }

    currentValue = String(result);
    setDisplay(currentValue);
    hasEvaluated = true;
  } catch {
    showError();
  }
}

function handleKeyboardInput(event) {
  const key = event.key;

  if (/^[0-9]$/.test(key) || key === ".") {
    appendDigit(key);
    return;
  }

  if (isOperatorKey(key)) {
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

  if (key === "Escape" || key === "Delete" || key.toLowerCase() === "c") {
    clearAll();
  }
}

function handleButtonAction(action, value) {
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
}

function bindButtonEvents() {
  buttons.forEach((button) => {
    const action = button.dataset.action;
    const value = button.dataset.value;

    button.addEventListener("click", () => handleButtonAction(action, value));
  });
}

bindButtonEvents();
document.addEventListener("keydown", handleKeyboardInput);

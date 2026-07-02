# GitHub Copilot Workflow

## Overview

This project was built to demonstrate how GitHub Copilot can be used throughout the software development lifecycle. Instead of only generating code, I used Copilot to scaffold the application, improve functionality, refactor code, review the implementation, and document the project.

## Prompt 1 – Create the Initial Calculator

**Prompt:**

> Create a responsive calculator using HTML, CSS, and JavaScript. Organize the project into `index.html`, `style.css`, and `script.js`. Support addition, subtraction, multiplication, and division.

**Reason**

I wanted Copilot to generate the initial project structure and core calculator functionality.

**Result**

Copilot created the HTML layout, responsive styling, and JavaScript logic for the four basic operations.

---

## Prompt 2 – Improve Functionality

**Prompt:**

> Add decimal support, keyboard shortcuts, a clear button, and handle division by zero with an appropriate error message.

**Reason**

The initial version worked but lacked features expected from a practical calculator.

**Result**

Copilot added keyboard support, improved input handling, decimal calculations, and validation for division by zero.

---

## Prompt 3 – Refactor the Code

**Prompt:**

> Review the JavaScript and refactor it into smaller reusable functions without changing the calculator's behavior.

**Reason**

I wanted to improve readability and maintainability without affecting functionality.

**Result**

Copilot reorganized the logic into smaller functions, making the code easier to understand and modify.

---

## Prompt Improvement

### Initial Prompt

> Create a calculator.

**Issue**

The generated calculator was functional but lacked responsive design, keyboard support, and proper validation.

### Refined Prompt

> Create a responsive calculator using HTML, CSS, and JavaScript with keyboard shortcuts, decimal support, modular JavaScript, and proper error handling.

**Result**

The refined prompt produced a much more complete implementation that required significantly fewer manual changes.

---

## Agentic Workflow

I used GitHub Copilot Agent to perform a project-wide review.

The agent was asked to:

* Review the codebase.
* Improve readability.
* Identify potential bugs.
* Preserve existing functionality.
* Verify that the calculator continued to work after changes.

After reviewing the proposed edits, I accepted the improvements that enhanced code quality while rejecting any unnecessary changes.

---

## Verification

After each major change, I verified:

* Addition
* Subtraction
* Multiplication
* Division
* Decimal calculations
* Division by zero handling
* Keyboard shortcuts
* Responsive layout in the browser

This ensured that every Copilot-generated modification preserved the calculator's expected behavior.

# GitHub Copilot Workflow

## Overview

This project was built to demonstrate how GitHub Copilot can be used throughout the software development lifecycle. Rather than using Copilot only for code generation, I used it to scaffold the application, enhance functionality, refactor code, review the implementation, and document the project.

---

# Prompt Engineering

## Prompt 1 – Create the Initial Calculator

### Prompt

> Create a responsive calculator using HTML, CSS, and JavaScript. Organize the project into `index.html`, `style.css`, and `script.js`. Support addition, subtraction, multiplication, and division.

### Reason

I wanted Copilot to generate the initial project structure and implement the core calculator functionality.

### Result

Copilot generated the HTML layout, responsive styling, and JavaScript logic for the four arithmetic operations.

---

## Prompt 2 – Improve Functionality

### Prompt

> Add decimal support, keyboard shortcuts, a clear button, and handle division by zero with an appropriate error message.

### Reason

The initial implementation lacked features expected from a practical calculator.

### Result

Copilot added keyboard support, improved input handling, decimal calculations, and validation for division by zero.

---

## Prompt 3 – Refactor the Code

### Prompt

> Review the JavaScript and refactor it into smaller reusable functions without changing the calculator's behavior.

### Reason

I wanted to improve readability, maintainability, and reduce duplicate code.

### Result

Copilot reorganized the code into smaller reusable functions while preserving functionality.

---

## Prompt Improvement

### Initial Prompt

> Create a calculator.

### Issue

The generated calculator worked but lacked responsive design, keyboard support, modular code, and proper validation.

### Improved Prompt

> Create a responsive calculator using HTML, CSS, and JavaScript with keyboard shortcuts, decimal support, modular JavaScript, and proper error handling.

### Result

The refined prompt produced a much more complete implementation and required significantly fewer manual changes.

---

# Agentic Workflow

## Scenario 1 – Initial Project Generation

### Task

Generate the initial calculator application.

### Delegated to Copilot

- Create the HTML structure.
- Generate responsive CSS.
- Implement JavaScript logic.
- Connect all calculator buttons.

### My Intervention

I reviewed the generated code, adjusted the layout where necessary, and verified that all calculator operations worked correctly.

### Verification

I manually tested:

- Addition
- Subtraction
- Multiplication
- Division

before continuing development.

---

## Scenario 2 – Project Review and Refactoring

### Task

Review and improve the completed calculator.

### Delegated to Copilot Agent

- Review the entire codebase.
- Improve readability.
- Refactor JavaScript.
- Identify potential bugs.
- Preserve existing functionality.

### My Intervention

I reviewed every suggested modification before accepting it. I accepted improvements that enhanced readability and maintainability while rejecting unnecessary changes.

### Verification

After the review, I manually tested:

- Addition
- Subtraction
- Multiplication
- Division
- Decimal calculations
- Division by zero handling
- Keyboard shortcuts
- Responsive layout across different screen sizes

This confirmed that the calculator behaved correctly after the refactoring.

---

# Context & Token Economy

## Model Used

I primarily used GitHub Copilot Chat in Agent Mode throughout this project because it is capable of performing multi-step tasks across multiple files while also assisting with code reviews and refactoring.

## Context Strategy

To reduce unnecessary context and provide more targeted guidance, I separated the project instructions into multiple files.

- `copilot-instructions.md` contains project-wide guidance.
- `javascript.instructions.md` contains JavaScript-specific rules.
- `calculator-testing/SKILL.md` contains reusable testing procedures.

Splitting the instructions ensured Copilot only received the context relevant to the current task instead of loading every rule for every request.

## Premium / Agent Usage

Approximately 10–15 GitHub Copilot interactions were used during development, including:

- Initial project generation
- Feature enhancements
- JavaScript refactoring
- Agent-based project review
- Documentation assistance

The exact number may vary depending on prompt refinements and accepted suggestions.

---

# Verification Summary

After every major change, I verified the following functionality:

- ✅ Addition
- ✅ Subtraction
- ✅ Multiplication
- ✅ Division
- ✅ Decimal calculations
- ✅ Division by zero handling
- ✅ Keyboard shortcuts
- ✅ Responsive layout
- ✅ No JavaScript console errors

These verification steps ensured that all Copilot-generated changes maintained the expected behavior of the application.
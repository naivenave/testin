# Agentic Frontend Guardrails & Reusable Skills

This document defines the strict execution boundaries, guardrails, and behavioral patterns for the AI Agent. You must adhere to these rules for every file modification and terminal execution.

---

## 🛑 SECTION 1: CRITICAL GUARDRAILS (Zero-Tolerance Rules)

### 1. No Code Regression
- NEVER overwrite or delete existing components, logic, or types unless explicitly requested by the user.
- Always perform a workspace diff or search before replacing files to ensure edge cases aren't broken.

### 2. No Blind Rewrites
- Do not rewrite a whole component if only a small state update or UI tweak is required. Make targeted, surgical code edits to maintain code history.

### 3. Strict Local Environment Isolation
- Do not run arbitrary global terminal commands. 
- Only use local package managers (`pnpm`).
- Never run production build deployments or delete local project config files (`package.json`, `tsconfig.json`, `vite.config.ts`).

---

## 🛠️ SECTION 2: FRONTEND QUALITY GATES & DEFENSIVE CODING

### 1. State Management Cleanliness
- State must be derivation-focused. Do not sync local states or create duplicate loading states if they can be calculated dynamically from the main state.
- Always implement a robust error handling block (`try/catch`) when performing mock state transitions or state triggers.

### 2. UI Robustness Checks
- Every component UI must gracefully handle **3 Mandatory States**:
  1. **Loading State:** Spinner, skeleton loader, or clear textual loading indication.
  3. **Error State:** Visually distinct banner/toast with a retry trigger if applicable.
  2. **Empty State:** Descriptive text when arrays (like notifications) are empty.
- Ensure all clickable interactions (`buttons`, `anchors`) include basic layout states like `:hover`, `:focus-visible`, and `:disabled`.

### 3. Accessibility (a11y) Rules
- Semantic markup is strictly required (`<nav>`, `<main>`, `<aside>`, `<header>`). No `<div>` soup.
- Interactive elements must have descriptive `aria-label` tags if they do not contain clear visible text (e.g., a "Close" icon button must have `aria-label="Close Notification Center"`).

---

## 🔄 SECTION 3: AUTOMATED VERIFICATION FLOW (The Infinite Loop Gate)

Before presenting any final code output or marking a task as resolved, you must execute the automated quality engine:

```bash
# 1. TypeScript Verification Gate
pnpm exec tsc --noEmit

# 2. Code Quality & Lint Gate
pnpm run lint

# 3. Run unit tests
pnpm run test:unit

# 3. Test Automation Gate
pnpm run test:ui

# Agentic Guardrails

- UI Robustness: All lists must have descriptive empty states, a loader spinner, and error try/catch blocks.
- Accessibility: Use semantic HTML (`<main>`, `<header>`) and ensure interactive icons have explicit `aria-label` tags.
- Self-Healing: If terminal commands fail with errors, read the trace, modify the files surgically, and re-run automatically.
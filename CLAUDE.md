@AGENTS.md
# Project AI Development Rules

## 1. Keep Features Focused

Keep frontend features small and focused on their stated requirements. Do not introduce unrelated functionality, unnecessary abstractions, or additional dependencies.

## 2. Reuse Existing Project Patterns

Before creating new components, utilities, or styles, inspect the existing project structure and reuse established patterns whenever they are appropriate.

## 3. Forms Must Be Accessible

All forms must use properly associated labels, visible focus states, keyboard-accessible controls, and accessible validation feedback. Use appropriate ARIA attributes when needed.

## 4. Validate User Input Explicitly

Required text fields must reject empty and whitespace-only values. Validation rules should be explicit, predictable, and covered by relevant verification scenarios.

## 5. Verify Changes Before Finishing

After implementing a feature, run the available lint, TypeScript, and production build checks. Also manually verify important user-facing behavior in the browser.

## 6. Avoid Unnecessary Dependencies

Do not install a new library when the existing project capabilities can solve the requirement adequately.

## 7. Do Not Modify Unrelated Code

Keep changes limited to files required for the requested feature and avoid unnecessary changes to unrelated application functionality.
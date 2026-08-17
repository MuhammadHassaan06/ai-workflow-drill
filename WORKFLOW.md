# AI-Assisted Workflow Drill

## Feature

The selected feature was a small frontend Settings form containing Full Name, Email, and Theme fields. The form includes client-side validation, accessible feedback, keyboard navigation, and a successful submission message.

## Round 1 — Vague Prompt

### Prompt

"Add a settings form to the application with validation. Make it clean, accessible, and consistent with the existing UI. Use the existing project patterns where appropriate."

### Result

The AI produced a generally functional implementation. Required fields were validated, invalid email input was rejected, short names were rejected, valid submission worked, keyboard navigation worked, and accessibility was good during manual review.

However, the vague prompt did not explicitly define important edge cases. During manual testing, a whitespace-only Full Name was accepted as valid input. This demonstrated that asking for "validation" without defining specific validation rules can leave important behavior to the AI's assumptions.

## Round 2 — Precise Prompt

Round 2 started from the same clean `main` baseline. Before coding, the AI explored the repository and identified the Next.js structure, Tailwind CSS setup, existing pages, available scripts, and lack of a testing framework.

The AI was then given a precise specification covering the exact fields, validation rules, accessibility requirements, scope restrictions, acceptance tests, and verification commands.

The prompt explicitly required Full Name to contain at least two non-whitespace characters and to reject whitespace-only input. It also specified valid Theme options, email validation, keyboard accessibility, visible focus states, accessible error messages, and restrictions against unnecessary dependencies or unrelated functionality.

## Comparison

Round 2 performed better on the identified edge case. Round 1 accepted whitespace-only input, while Round 2 correctly rejected it because the requirement and acceptance test were explicitly stated.

Round 2 also followed a clearer workflow:

**Explore → Plan → Specify → Implement → Test → Verify → Review**

The AI explored the project before coding, used project-specific file paths, and was given concrete acceptance criteria.

## Verification

Round 2 passed:

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`

Manual testing also passed for empty fields, short names, whitespace-only names, leading/trailing whitespace, invalid email, valid submission, keyboard navigation, and accessibility.

## Lessons Learned

The experiment showed that AI-assisted development is more reliable when requirements are specific and testable. A vague prompt can produce working code but may miss edge cases. Precise prompts reduce ambiguity by defining constraints, expected behavior, acceptance tests, and verification steps.

Human review is still necessary because AI-generated code should be tested rather than assumed to be correct.
---
name: add-frontend-component
description: Create a new UI component or layout in the React frontend using strict Red-Green Test-Driven Development (TDD). Use this skill whenever the user asks to add a new React component, layout, page, or UI element in the frontend. It uses vitest and React Testing Library.
---

# Add Frontend Component (Red-Green TDD)

This skill guides you through creating a new React component or layout strictly adhering to Red-Green Test-Driven Development (TDD) principles in the frontend codebase.

## Prerequisites

- The frontend uses `React`, `Vitest`, `@testing-library/react`, and `tailwindcss`.
- Components are primarily located in `frontend/src/components/`, pages in `frontend/src/pages/`, and layouts in `frontend/src/layouts/`.
- Test files should be colocated with the components, e.g., `ComponentName.test.tsx` next to `ComponentName.tsx`.

## Workflow Overview

You MUST follow these exact steps sequentially. Do not write the implementation before the tests.

1. **Understand Requirements:** Identify the component's API (props), its required behaviors, and where it should reside.
2. **Setup Component File (Empty):** Create a skeleton implementation of the component so it can be imported.
3. **Write Failing Tests (RED phase):** Write comprehensive tests for the component's behaviors in a `.test.tsx` file.
4. **Run Tests to verify failure:** Run the tests using `npm run test` or `npx vitest run <path_to_test>` in the `frontend/` directory to prove they fail.
5. **Implement Component (GREEN phase):** Write the actual code to make the tests pass.
6. **Run Tests to verify success:** Run the tests again to prove they now pass.
7. **Refactor & Style (REFACTOR phase):** Apply standard styling and Tailwind classes if applicable, ensuring tests still pass.

## Detailed Steps

### Step 1: Blank Skeleton

Create a minimal boilerplate for the component you are about to test.
Example:

```tsx
// frontend/src/components/ui/MyNewComponent.tsx
import React from "react";

export interface MyNewComponentProps {
  // define props here
}

export const MyNewComponent: React.FC<MyNewComponentProps> = (props) => {
  return null; // Empty implementation for now
};
```

### Step 2: Write Failing Tests

Create `frontend/src/components/ui/MyNewComponent.test.tsx`.
Write tests that cover:

- Rendering the component in different states (empty, loading, error).
- Conditional rendering based on props and edge cases (e.g., missing or empty arrays).
- User interactions (typing into forms, clicking submit, selecting dropdowns). **Crucially: Simulate realistic user input, not perfect programmatic data.**
- **Integration Boundaries:** If the component has an `onSave` or `onSubmit` callback that sends data to an API, you MUST assert the exact shape and data types of the payload passed to the callback. This prevents contract mismatches (e.g., sending strings instead of numbers, or `"acc-1"` instead of `1`).
- Accessibility standards (using roles, alt text, etc.).

Example:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MyNewComponent } from "./MyNewComponent";

describe("MyNewComponent", () => {
  it("should render correctly", () => {
    render(<MyNewComponent title="Test Title" />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });
});
```

### Step 3: Verify the RED Phase

Use the `run_command` tool to execute vitest for your specific module.
Directory: `frontend`
Command: `npx vitest run src/components/.../MyNewComponent.test.tsx`
Wait for the command to fail. DO NOT PROCEED to implement the component until you see the test failure in the terminal output.

### Step 4: Write the Implementation

Now modify the skeletal file. Fill it with the logic required to pass the tests.
Use Tailwind utility classes for styling if needed.

### Step 5: Verify the GREEN Phase

Run the test command again:
Directory: `frontend`
Command: `npx vitest run src/components/.../MyNewComponent.test.tsx`
Confirm that all tests pass.

### Step 6: Refactoring and Edge Cases

If you missed some edge cases or the styling is not perfect, update the tests and the implementation iteratively in smaller Red-Green cycles until you are fully satisfied.

## Rules

- NEVER create the full implementation before the test. This undermines TDD.
- **Test Realism**: Do not write overly shallow tests that just check if a button exists. Simulate clicking the button and verifying the exact callback arguments. If you parse a number from a string, verify `NaN` isn't inadvertently sent to the backend.
- ALWAYS use `npx vitest run` and specify the exact test file path to execute the tests quickly.
- Component code should prefer TypeScript and use functional components.
- Make sure to export the component and any necessary TypeScript interfaces.
- Use web-design-guidelines skill to review the UI code for Web Interface Guidelines compliance.

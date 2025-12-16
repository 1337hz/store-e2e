## Lean Page Object Model

Page Objects are intentionally minimal and action-oriented. They expose only elements and behaviors required by scenarios. Assertions are kept **in tests** (single rule enforced) to avoid coupling Page Objects to specific expectations and to keep failures localized and readable.

## Explicit Navigation Responsibility

Pages with stable URLs expose `open()` and are navigated explicitly from tests. Actions like `submit()`, `fillForm()`, `update()`, `addToCart()` perform interaction only and do **not** implicitly assert navigation or success. Where navigation is expected, tests assert it via `toHaveURL` (typically regex).

## Registration Flow Design

Registration is split into `fillForm()` + `submit()` (and optionally `registerValid()` for the happy path). This avoids branching logic in the Page Object and supports both:
- positive registration → assert `/registerresult/{id}`
- negative registration → assert error message + still on `/register`

## Validation Scenarios as Separate Tests

Success and validation failure cases (e.g. password confirmation mismatch) are implemented as separate tests. Each test verifies a single outcome to improve clarity and failure diagnostics.

## Login & Session Scope

Login and logout are tested as separate scenarios. I did not introduce `storageState` reuse or shared authenticated state because the assignment scope did not require cross-suite reuse. This remains a straightforward future improvement for speed and stability if the suite grows.

## Search & Product Discovery Abstraction

For Search + Filter scenarios, results are handled at the page level without introducing additional listing abstractions (e.g. ProductGrid / ProductCard) beyond what the suite needs. This keeps the model small and avoids abstraction that isn’t reused.

## Selector Strategy

Selectors prioritize stability and direct mapping to nopCommerce DOM: IDs, name attributes, and structural selectors. I avoided over-indexing on `getByRole` / `getByLabel` for this assignment because the DOM is stable and accessibility semantics aren’t consistently present.

## Options Objects over Positional Parameters

Complex flows (search with advanced filters, optional price range, category selection) use an options object rather than positional arguments. This improves readability, prevents brittle method signatures, and makes test intent self-describing.

## Money Formatting Consistency

Money parsing and formatting are centralized in a shared helper (`money.ts`) to avoid scattered `toFixed(2)` usage. Page Objects return numeric values for prices and totals and format numbers only when filling inputs (UI boundary).

## Avoid Storing Wrappers Across Major Rerenders

Component wrappers (e.g. `CartItem`) are not stored across actions that cause full page refreshes or major rerenders (cart update, navigation). Tests reacquire wrappers after such actions to avoid stale locator issues.

## Synchronization Philosophy

The store is fast and simple, so I avoided artificial sleeps. Synchronization relies on:
- Playwright’s auto-waiting for visibility and enabled states
- targeted waits at known async boundaries using `await Promise.all([waitForURL / waitForResponse, click()])`
- assertions on observable behavior (notifications, URLs, totals) rather than timing assumptions

## Add-to-Cart Setup Tradeoff

Add-to-Cart and Cart mutation scenarios currently reach a product page via browsing and category flow for realism and reuse. A more isolated setup would open a specific product directly (stable product URL) to reduce dependency on listing state and avoid issues like unstable product ordering. This optimization was intentionally skipped due to timeboxing and limited scope.

## Deliberate Complexity Considerations

Potential sources of flakiness in larger e-commerce suites (and how they would be handled) include:
- **Asynchronous loading of results or listings** → wait for stable UI anchors (grid rows count, headings) or specific network boundaries
- **Unstable ordering of products** → avoid relying on exact order; assert counts and select deterministic targets
- **Dynamic or responsive layouts** → prefer semantic locators and IDs over positional selectors
- **Cart updates via background requests** → synchronize with `waitForResponse` and assert post-update UI state
- **Conditional checkout steps** → model explicitly in tests, not hidden inside Page Objects
- **Uniqueness of test data** → generate unique users via `accountFactory`

In this store, speed and stability allowed minimal targeted waits instead of many explicit waits, keeping tests readable and robust.

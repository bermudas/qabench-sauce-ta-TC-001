# Testing

- **Framework:** playwright
- **Run command:** `npx playwright test`
- **Locator strategy:** role → testid → label → text → css (last resort)
- **Merge gate:** 1 consecutive green independent run before merge (qabench is cost-capped; real projects raise this)

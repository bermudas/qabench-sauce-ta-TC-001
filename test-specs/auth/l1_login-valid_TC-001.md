# Test Case: Login with valid standard_user credentials

## Metadata
- **TMS ID**: TC-001
- **Linked Story**: none
- **Priority**: l1 (critical)
- **Environment Explored**: production (https://www.saucedemo.com)
- **Analyst**: qa-engineer agent
- **Status**: ready-for-automation

---

## Preconditions
- Browser is open with a fresh session (no existing cookies / local storage for saucedemo.com)
- User is NOT logged in (navigating to `/inventory.html` before login redirects back to `/`)

---

## Test Data

### Existing (re-use)
- `${SAUCE_USERNAME}` = `standard_user` (static test account; hardcoded in the app's credential hint panel — safe to use as env var key)
- `${SAUCE_PASSWORD}` = `secret_sauce` (static password for all accounts; use env var so secrets don't appear in code)
- `${BASE_URL}` = `https://www.saucedemo.com` (from `.agents/profile.md`)

### Must Generate (in test setup)
- None — no dynamic data required for this case.

### Must Clean Up (in teardown)
- None — teardown not required per case. The test ends on the Products page. Subsequent tests that need a clean state should navigate to `/` and clear storage, or use a fresh browser context.

---

## Test Steps

1. Navigate to `${BASE_URL}`
   - **Verify**: Page URL is `https://www.saucedemo.com/` (or `/`)
   - **Verify**: Username input is visible (`data-test="username"`)
   - **Verify**: Password input is visible (`data-test="password"`)
   - **Verify**: Login button is visible (`data-test="login-button"`)

2. Fill `${SAUCE_USERNAME}` into the Username field (`data-test="username"`)
   - **Verify**: Field value equals `standard_user`

3. Fill `${SAUCE_PASSWORD}` into the Password field (`data-test="password"`)
   - **Verify**: Field type is `password` (value is masked in the UI — no assertion on display needed)

4. Click the Login button (`data-test="login-button"`)
   - **Verify**: Page URL becomes `${BASE_URL}/inventory.html`
   - **Verify**: `data-test="title"` element contains text `Products`
   - **Verify**: `data-test="inventory-container"` is present
   - **Verify**: `data-test="inventory-item"` count is 6
   - **Verify**: `data-test="error"` is NOT present

---

## Expected Results
- URL after login: `https://www.saucedemo.com/inventory.html`
- Page heading text: `Products` (rendered in `<span data-test="title">`)
- Inventory shows exactly 6 product items
- No error message visible (no element with `data-test="error"`)
- No JS console errors attributable to the product (see Network Behavior note)

---

## Cleanup
None — teardown not required per case. Leave browser on Products page.

If the test runner re-uses browser contexts across tests, add teardown:
1. Click `data-test="open-menu"` → click `data-test="logout-sidebar-link"` to log out, OR
2. Clear browser storage and reload — `localStorage.clear(); sessionStorage.clear(); location.href = '/'`

---

## Stable Selectors (discovered during live DOM inspection)

### Login Page (`/`)

| Element | Primary Locator | Fallback | Notes |
|---|---|---|---|
| Username input | `page.getByTestId('username')` | `getByPlaceholder('Username')` | `INPUT[type=text][data-test="username"]` |
| Password input | `page.getByTestId('password')` | `getByPlaceholder('Password')` | `INPUT[type=password][data-test="password"]` |
| Login button | `page.getByTestId('login-button')` | `getByRole('button', { name: 'Login' })` | **Important:** This is `INPUT[type=submit]`, NOT a `<button>`. `getByRole('button')` still resolves it in Playwright (input[type=submit] maps to role=button), but `getByTestId` is more precise. |
| Error message | `page.getByTestId('error')` | `locator('.error-message-container')` | Only present on failed login — not exercised in this case |
| Login container | `page.getByTestId('login-container')` | — | Wrapper div; useful for scoping assertions |

### Products Page (`/inventory.html`)

| Element | Primary Locator | Fallback | Notes |
|---|---|---|---|
| Page title "Products" | `page.getByTestId('title')` | `getByText('Products')` | `SPAN[data-test="title"]` |
| Inventory container | `page.getByTestId('inventory-container')` | `locator('#inventory_container')` | Top-level products wrapper |
| Inventory list | `page.getByTestId('inventory-list')` | — | Direct parent of all item cards |
| Inventory items (all) | `page.locator('[data-test="inventory-item"]')` | — | Returns 6 elements — use `.count()` to assert |
| Shopping cart link | `page.getByTestId('shopping-cart-link')` | — | `A[data-test="shopping-cart-link"]`; no badge when cart is empty |
| Primary header | `page.getByTestId('primary-header')` | — | Top nav bar |
| Secondary header | `page.getByTestId('secondary-header')` | — | "Products" heading row |
| Burger menu button | `page.locator('#react-burger-menu-btn')` | `getByRole('button', { name: 'Open Menu' })` | No `data-test` attribute — use id or role+name |

---

## Network Behavior

Login is handled client-side (SPA with hardcoded credential check). No XHR/fetch login request fires.

**Observed network activity on login flow:**
- No API call for authentication
- `POST https://events.backtrace.io/api/unique-events/submit` → 401 (third-party analytics; pre-existing; not a product defect)
- `POST https://events.backtrace.io/api/summed-events/submit` → 401 (same)

**Automation guidance:** Do not wait on a network response for login — there is none. After clicking Login, wait for URL to change to `/inventory.html`:
```
await page.waitForURL('**/inventory.html')
```
or wait for the title element to appear:
```
await page.getByTestId('title').waitFor()
```

---

## Known Defects Found During Exploration
None. The happy-path login flow completed without errors. The two `backtrace.io` 401 responses are pre-existing third-party analytics failures unrelated to the product under test.

---

## Blocked Steps
None — all four steps executed to completion.

---

## Automation Hints
- **Framework**: Playwright (confirmed from `.agents/testing.md`)
- **Page objects**: None discovered in this project yet (qabench baseline). Implementer should create `LoginPage` and `InventoryPage` page objects if the framework grows.
- **Login button caveat**: It is an `INPUT[type=submit]`, not a `<button>`. Playwright resolves it via role=button, but be aware if migrating to another framework.
- **No auth API**: Login is client-side only. `storageState` / cookie injection won't work to bypass the login step — the full UI login flow must run, OR `localStorage` can be pre-seeded with the session token if one exists (not investigated in this pass).
- **Console noise**: `backtrace.io` 401 errors appear on every page load. If the test suite fails on console errors, these should be filtered: `url.includes('backtrace.io')`.
- **Inventory item count**: Exactly 6 items are shown for `standard_user` in the default sort order (Name A→Z). Assert count = 6.

---

## Evidence
- Screenshot (login page): `test-results/screenshots/TC-001-step1-login-page.png`
- Screenshot (products page, full page): `test-results/screenshots/TC-001-step4-products-page.png`

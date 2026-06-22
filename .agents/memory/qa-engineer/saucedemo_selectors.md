---
name: SauceDemo Selectors
description: Stable data-test selectors discovered on saucedemo.com login and inventory pages
type: project
---

## Login page (/)
- `data-test="login-container"` — outer wrapper div
- `data-test="username"` — INPUT[type=text], placeholder "Username"
- `data-test="password"` — INPUT[type=password], placeholder "Password"
- `data-test="login-button"` — INPUT[type=submit] (NOT a button element)
- `data-test="error"` — error message container (only present on failed login)
- `data-test="login-credentials-container"` — hints panel
- `data-test="login-credentials"` — usernames hint
- `data-test="login-password"` — password hint

## Inventory page (/inventory.html)
- `data-test="primary-header"` — top nav bar
- `data-test="secondary-header"` — Products heading row
- `data-test="title"` — SPAN with text "Products"
- `data-test="shopping-cart-link"` — cart icon link
- `data-test="inventory-container"` — main wrapper (id="inventory_container")
- `data-test="inventory-list"` — list container
- `data-test="inventory-item"` — repeated for each product (6 items for standard_user)
- `data-test="inventory-item-description"` — item description wrapper
- `data-test="inventory-item-name"` — product name DIV
- `data-test="inventory-item-desc"` — product description text
- `data-test="inventory-item-price"` — price DIV
- `data-test="open-menu"` — IMG in burger button (no data-test on the BUTTON itself; use id="react-burger-menu-btn")
- `data-test="logout-sidebar-link"` — logout link in side nav
- `data-test="footer"` — FOOTER element

## Notes
- Login is client-side only — no XHR on authentication. Wait for URL change to /inventory.html.
- backtrace.io 401 console errors appear on every page load — pre-existing analytics noise, not product defects. Filter in console assertions.

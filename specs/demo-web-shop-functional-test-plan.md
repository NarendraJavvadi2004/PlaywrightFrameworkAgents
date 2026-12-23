# Demo Web Shop Functional Test Plan

## Application Overview

Comprehensive functional test plan for demowebshop.tricentis.com. Live homepage, registration, login, categories, product detail, cart, and checkout entry points were explored with Playwright; proposed scenarios are not assumed to have passed. No account was registered, no order was placed, and no Playwright automation code was generated.

## Test Scenarios

### 1. Registration

**Seed:** `tests/seed.spec.ts`

#### 1.1. REG-001 - Positive registration with complete valid details

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Use a unique, unused email address and start at /register.
    - expect: Registration heading and required fields are visible.
  2. Select gender, enter a valid first name and last name, email, password, and matching confirmation password.
    - expect: All values are accepted in the fields.
  3. Submit Register.
    - expect: Registration completes successfully; a confirmation is shown and the session reflects a logged-in account.

#### 1.2. REG-002 - Negative registration with empty required fields

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /register with a fresh browser session.
    - expect: Registration page loads.
  2. Leave required fields empty and submit Register.
    - expect: Inline validation is displayed for missing required values and no account is created.

#### 1.3. REG-003 - Negative password and confirmation mismatch

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /register and enter a unique email and valid required text.
    - expect: Fields accept valid input.
  2. Enter a valid password and a different confirmation password, then submit.
    - expect: Mismatch validation is shown and registration is not completed.

#### 1.4. REG-004 - Boundary password length

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /register.
    - expect: Registration form is visible.
  2. Repeat the registration flow with a password shorter than the minimum, exactly at the minimum, and longer than the minimum.
    - expect: Short password is rejected, while minimum-length and longer valid passwords follow the corresponding application validation rules.

#### 1.5. REG-005 - Negative duplicate and malformed email

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Use an existing account email and a known malformed email value.
    - expect: Test data is prepared.
  2. Submit registration once with malformed email, then once with an existing account email using otherwise valid data.
    - expect: Malformed email is rejected; duplicate email is rejected and no duplicate account is created.

#### 1.6. REG-006 - Registration accessibility and field locators

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /register.
    - expect: H1 heading, Male/Female radios, First name, Last name, Email, Password, Confirm password, and Register button are exposed through the accessibility tree.

### 2. Login and Logout

**Seed:** `tests/seed.spec.ts`

#### 2.1. AUTH-001 - Positive login with valid registered credentials

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: A valid registered account exists.
    - expect: Account credentials are available from test data.
  2. Open /login, enter valid email and password, and submit Log in.
    - expect: User is authenticated and sees the logged-in header/account state.

#### 2.2. AUTH-002 - Negative login with invalid password

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: A valid account exists.
    - expect: Known email and invalid password are prepared.
  2. Open /login and submit the valid email with an invalid password.
    - expect: Authentication is rejected with an error and the session remains logged out.

#### 2.3. AUTH-003 - Negative login with empty fields

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /login.
    - expect: Email and Password fields are visible.
  2. Submit without entering credentials, then submit email only and password only.
    - expect: Required-field or credentials validation appears and login is not completed.

#### 2.4. AUTH-004 - Boundary credentials and whitespace

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /login.
    - expect: Login form is visible.
  2. Test blank passwords, whitespace-only inputs, and a maximum/overlong email or password value.
    - expect: Invalid or overlong values are rejected consistently without server or UI corruption.

#### 2.5. AUTH-005 - Remember me behavior

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: A valid account exists.
    - expect: Login form is visible.
  2. Log in with Remember me checked, end the browser session according to test setup, and reopen the application.
    - expect: Persistent-session behavior matches the implementation; an unchecked login does not persist.

#### 2.6. AUTH-006 - Forgot password entry point

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /login.
    - expect: Forgot password link is accessible.
  2. Open Forgot password and submit valid/invalid email scenarios.
    - expect: The recovery flow provides appropriate success or validation feedback.

#### 2.7. AUTH-007 - Positive logout

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: User is logged in.
    - expect: Log out link is visible.
  2. Select Log out.
    - expect: Session is cleared, header returns to Register and Log in, and protected account pages require authentication.

#### 2.8. AUTH-008 - Protected pages after logout

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Log out after a successful login.
    - expect: User is anonymous.
  2. Navigate directly to account, orders, addresses, wishlist, or checkout-related protected URLs.
    - expect: Application redirects or prevents access according to authentication rules.

### 3. Product Categories

**Seed:** `tests/seed.spec.ts`

#### 3.1. CAT-001 - All top-level category links navigate correctly

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open the homepage.
    - expect: Seven top-menu categories and seven sidebar categories are visible.
  2. Open Books, Computers, Electronics, Apparel & Shoes, Digital downloads, Jewelry, and Gift Cards one at a time.
    - expect: Each URL and heading correspond to the selected category and only relevant products are displayed.

#### 3.2. CAT-002 - Sidebar category parity

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open any category page.
    - expect: Sidebar category navigation is present.
  2. Compare every sidebar href with the top-menu category href.
    - expect: Names and destinations match for all seven categories.

#### 3.3. CAT-003 - Sorting options

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /books.
    - expect: Category sorting, display, and view-as comboboxes are visible.
  2. Exercise available sort and display options.
    - expect: Products reorder or paginate as specified and no records are duplicated or lost.

#### 3.4. CAT-004 - Price filter boundaries

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /books.
    - expect: Under 25.00, 25.00 - 50.00, and Over 50.00 filters are visible.
  2. Apply each price range and verify boundary prices where available.
    - expect: Only products within the selected range appear; exact boundary behavior is consistent.

#### 3.5. CAT-005 - Manufacturer navigation and empty category

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open the homepage.
    - expect: Tricentis manufacturer link is visible.
  2. Open the manufacturer and navigate to an intentionally empty or no-result category/filter combination.
    - expect: Manufacturer filtering shows matching products; no-result views show a clear empty-state message.

### 4. Product Search

**Seed:** `tests/seed.spec.ts`

#### 4.1. SRC-001 - Positive exact product search

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open the homepage.
    - expect: Search textbox and Search button are visible.
  2. Search for Computing and Internet.
    - expect: Relevant product or products are returned and the exact product can be opened.

#### 4.2. SRC-002 - Case-insensitive and partial search

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open the homepage.
    - expect: Search is ready.
  2. Search with mixed case and a partial term for a known product.
    - expect: Matching results are returned according to search behavior.

#### 4.3. SRC-003 - Negative unknown and special-character search

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open the homepage.
    - expect: Search is ready.
  2. Search for a random unknown string and for special characters such as !@#$%.
    - expect: No-match/validation feedback is shown and application remains usable.

#### 4.4. SRC-004 - Empty search boundary

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open the homepage.
    - expect: Search value is initially Search store.
  2. Submit with the placeholder value and with an empty textbox.
    - expect: Application validation prevents an empty search and prompts for a keyword.

#### 4.5. SRC-005 - Search minimum length and autocomplete

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open the homepage.
    - expect: Autocomplete is enabled after enough characters.
  2. Type 1, 2, 3, and several characters of a known product.
    - expect: Behavior is consistent with the minimum-length rule; after threshold, relevant suggestions may appear and selecting a suggestion opens the correct product.

#### 4.6. SRC-006 - Search data-driven matrix

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Prepare a dataset with exact names, partial names, uppercase/lowercase values, unknown values, long strings, and special characters.
    - expect: Dataset is reusable across browsers/environments.
  2. Execute each search row and verify result count and expected product IDs/names.
    - expect: Actual results match each row's expected classification without UI regressions.

### 5. Product Details

**Seed:** `tests/seed.spec.ts`

#### 5.1. PDT-001 - Positive product detail rendering

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open /computing-and-internet.
    - expect: Product name, image, price/details, quantity, Add to cart, review, email, compare, tags, and related products are available as applicable.
  2. Verify title and key controls.
    - expect: Displayed product metadata is complete and consistent with its category and search/listing entry.

#### 5.2. PDT-002 - Quantity minimum and boundary values

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open a standard in-stock product.
    - expect: Quantity defaults to 1.
  2. Test quantity values: 0, negative, 1, 2, a large valid integer, decimal, text, whitespace, and overlong value.
    - expect: Invalid values are rejected; 1 and valid positive quantities can be added; large/invalid values do not corrupt totals or add negative items.

#### 5.3. PDT-003 - Positive add to cart

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open a product with a fresh cart.
    - expect: Cart initially shows zero items.
  2. Set quantity to 2 and submit Add to cart.
    - expect: Confirmation appears and header cart count/total increase by the selected quantity.

#### 5.4. PDT-004 - Review entry and negative review submission

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open a product detail page.
    - expect: Add your review link is visible.
  2. Open review form and submit empty or invalid values, then valid values if test account rules permit.
    - expect: Required validation prevents invalid review submission; valid review behavior matches authentication rules.

#### 5.5. PDT-005 - Email friend and compare controls

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open a product detail page.
    - expect: Email a friend and Add to compare list controls are visible.
  2. Exercise invalid/valid email-friend fields and add the product to compare.
    - expect: Validation and success behavior are correct; compare list contains the selected product.

### 6. Shopping Cart

**Seed:** `tests/seed.spec.ts`

#### 6.1. CART-001 - Cart is initially empty

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Start with a fresh anonymous session and no cart items.
    - expect: Fresh session has no remembered cart data.
  2. Open /cart.
    - expect: Empty-cart message is shown and Checkout is unavailable or not actionable.

#### 6.2. CART-002 - Update quantity and totals

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Add one standard product to the cart.
    - expect: Cart quantity is 1 and totals are displayed.
  2. Change quantity to 3 and choose Update shopping cart.
    - expect: Line quantity, subtotal, and header/cart totals update consistently.

#### 6.3. CART-003 - Remove cart item

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Cart contains at least one product.
    - expect: Remove checkbox and Update shopping cart are visible.
  2. Check Remove and update cart.
    - expect: Item is removed and empty-cart state or remaining items are shown correctly.

#### 6.4. CART-004 - Invalid cart quantity boundaries

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Cart contains at least one product.
    - expect: Quantity textbox is visible.
  2. Update with 0, negative, decimal, text, extremely large integer, and whitespace values.
    - expect: Invalid values are rejected safely and totals remain accurate; valid boundary quantities update correctly.

#### 6.5. CART-005 - Coupon and gift card negative/positive cases

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Cart contains one or more products.
    - expect: Coupon and gift card controls are visible.
  2. Submit empty, unknown, malformed, and valid test coupon/gift-card values.
    - expect: Invalid codes show appropriate errors; valid test codes update discounts/balance consistently.

#### 6.6. CART-006 - Shipping estimate fields

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Cart contains a shippable product.
    - expect: Country, State/province, Zip, and Estimate shipping controls are visible.
  2. Submit empty/invalid postal data, valid combinations, and boundary postal values.
    - expect: Validation or shipping estimates respond correctly and do not alter cart items.

#### 6.7. CART-007 - Terms of service gate

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Cart contains a product.
    - expect: Terms of service checkbox and Checkout button are visible.
  2. Click Checkout without accepting terms, then accept terms and checkout.
    - expect: Unaccepted terms block checkout; accepted terms proceed to checkout.

#### 6.8. CART-008 - Cart persistence across navigation and refresh

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Add one or more products to the cart.
    - expect: Cart count reflects the item.
  2. Navigate to categories/search, refresh, and reopen /cart.
    - expect: Cart content and quantities remain consistent within the intended session.

### 7. Checkout

**Seed:** `tests/seed.spec.ts`

#### 7.1. CHK-001 - Guest checkout happy path

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Add a standard shippable product and accept terms.
    - expect: Cart and checkout entry are ready.
  2. Enter complete valid billing fields and continue through Shipping address, Shipping method, Payment method, Payment information, and Confirm order.
    - expect: Each checkout step advances correctly; final confirmation screen is shown only after confirmation.

#### 7.2. CHK-002 - Registered checkout happy path

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Valid logged-in account exists and cart contains a product.
    - expect: Saved account data is available.
  2. Proceed through checkout using a saved address or enter a new address, select valid shipping/payment options, and confirm.
    - expect: Order is created with the selected address and payment/shipping choices.

#### 7.3. CHK-003 - Required billing fields and malformed email

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open checkout billing address.
    - expect: Required billing fields are identified.
  2. Submit empty fields, omit required values, and enter malformed email/phone/postal combinations.
    - expect: Invalid fields are blocked with inline validation and no checkout stage advances.

#### 7.4. CHK-004 - Country/state/postal boundary matrix

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Open billing/shipping address.
    - expect: Country and state controls are available.
  2. Test countries with states, countries without states, valid/invalid postal codes, and long address values.
    - expect: State choices update, validation is correct, and address data is retained consistently.

#### 7.5. CHK-005 - Shipping address and method selection

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Billing address is valid.
    - expect: Shipping address and shipping method sections become available.
  2. Test same-as-billing, alternate address, no selection, and all available shipping options.
    - expect: Address selection works; missing or invalid method selection is blocked; selected method is carried to confirmation.

#### 7.6. CHK-006 - Payment method and information negative cases

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Reach payment method in checkout.
    - expect: Payment options are visible.
  2. Try no method, known demo methods, invalid card/payment fields, and valid demo data.
    - expect: No-method and invalid information are blocked; supported demo payment proceeds appropriately.

#### 7.7. CHK-007 - Back navigation and data retention

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Enter valid data across checkout stages.
    - expect: Checkout fields contain entered values.
  2. Navigate back/forward or reopen previous accordion sections.
    - expect: Previously entered data persists and confirmation cannot use stale or contradictory selections.

#### 7.8. CHK-008 - Checkout safety with empty cart or modified session

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Start with an empty cart or remove the cart item in another tab/session.
    - expect: Cart state is synchronized.
  2. Attempt direct navigation to /checkout or /onepagecheckout.
    - expect: Checkout is blocked or redirects safely to cart/home with no order creation.

#### 7.9. CHK-009 - Confirmation double-submit prevention

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Reach Confirm order with valid checkout data.
    - expect: Confirm button is available.
  2. Submit confirmation once and rapidly repeat the action or refresh the confirmation flow.
    - expect: Only one order is created and duplicate submission is blocked or safely deduplicated.

### 8. Order Confirmation

**Seed:** `tests/seed.seed.spec.ts`

#### 8.1. ORD-001 - Order confirmation details

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: A valid guest or registered checkout has been confirmed.
    - expect: Checkout reaches the confirmation result stage.
  2. Verify order number, success text, order details link, and account/order visibility for registered users.
    - expect: Confirmation and order details are consistent with the purchased items, quantity, totals, address, shipping, and payment selections.

#### 8.2. ORD-002 - Registered order history

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Logged-in account completes or has completed an order.
    - expect: Account is authenticated.
  2. Open My account > Orders and match the latest order to checkout confirmation.
    - expect: Latest order appears once with correct status, item, address, and total details.

#### 8.3. ORD-003 - Confirmation refresh and browser back

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: An order confirmation page is displayed.
    - expect: Order number and confirmation content are visible.
  2. Refresh and use browser Back.
    - expect: A duplicate order is not created; stale checkout state is handled safely and the user is not prompted to repurchase accidentally.

#### 8.4. ORD-004 - Anonymous confirmation and direct access

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Complete guest checkout or create a clean anonymous session.
    - expect: Guest order flow is available.
  2. Verify guest confirmation and attempt direct access to order URLs without authorization/session context.
    - expect: Guest confirmation exposes only appropriate data; unauthorized order access is blocked or protected.

### 9. End-to-End Journeys

**Seed:** `tests/seed.spec.ts`

#### 9.1. E2E-001 - Anonymous search to checkout journey

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Fresh anonymous session and no cart items.
    - expect: Homepage is reachable.
  2. Search for a product, open details, set quantity, add to cart, update quantity, accept terms, complete guest billing and checkout, and confirm.
    - expect: One order is created with the selected product/quantity and confirmation details match.

#### 9.2. E2E-002 - Registered category purchase journey

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Valid registered account, known address, and test payment data.
    - expect: Account credentials and data are prepared.
  2. Log in, browse a category, open a product, add quantity, checkout using saved address, confirm, log out, and verify logged-out protected access.
    - expect: Purchase and logout succeed and order history reflects the order.

#### 9.3. E2E-003 - Negative journey recovery

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Fresh cart and test checkout data.
    - expect: Application can be reached from the homepage.
  2. Add a product, intentionally cause a cart quantity validation error, correct it, attempt terms bypass, return, complete valid checkout, then verify confirmation.
    - expect: The user can recover at every validation point without duplicate items or orders.

#### 9.4. E2E-004 - Back and refresh resilience journey

**File:** `specs/demo-web-shop-functional-test-plan.md`

**Steps:**
  1. Precondition: Valid registered or guest session with a cart.
    - expect: Cart has one or more products.
  2. Enter checkout, use browser Back/refresh across billing and confirmation, and continue or stop at each stage.
    - expect: Cart and order state remain consistent; no duplicate order or invalid price/address is created.

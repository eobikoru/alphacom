# AlphaCom Mobile

**Product specification and user stories**

| | |
|---|---|
| Product | AlphaCom Mobile |
| Parent product | AlphaCom Online — https://www.alphacomonline.com |
| Store | No 3 Adepele Street, off Medical Road, Computer Village, Ikeja, Lagos |
| Document status | Draft for build |
| Platform | iOS and Android, one codebase (Expo / React Native) |
| Backend | Existing API at `https://api.alphacomonline.com` |
| Design | Figma file **AlphaCom Mobile** |
| Version | 1.0 |
| Date | 4 December 2026 |

---

## 1. Purpose

AlphaCom Online already sells genuine technology from Computer Village: customers browse the catalogue, hold a cart, pay by card (Paystack) or bank transfer, and track an order. The website is a Next.js storefront. The mobile app is the same shop, built for a phone: faster to open, easier to reorder, and close enough to the store that a customer can call, message WhatsApp, or get directions without leaving the purchase.

This document defines who the app is for, what the first release must do, and the user stories the build is accepted against. It does not replace the API. The app is a client of the API the website already uses.

## 2. Product summary

AlphaCom is a premium technology retailer in Computer Village, Lagos. The promise on the shop floor and on the site is the same: genuine products, warranty, and a real store a customer can visit.

The app should feel like that promise. Quiet, editorial, and specific to this store. Burgundy `#8E1B2C` is the only strong colour. Backgrounds are warm stone (`#F6F4F1`). Type is large and calm. Prices are in Nigerian naira. The wordmark is **ALPHACOM**, with the location line **Computer Village / Lagos**.

Featured houses already on the website, and the ones the mobile home should recognise by name, are Logitech, Anker, Aicon, Micropack, and SanDisk.

## 3. Goals

1. A customer can find a genuine product and place an order on a phone in one sitting, without creating an account.
2. A customer who pays by transfer can see the Zenith account, copy it, and send proof on WhatsApp with the order number already in the message.
3. A customer can track an order with the order number and the email used at checkout.
4. A signed-in customer can check out with fewer fields and return to the same account later.
5. The app and the website sell the same catalogue, at the same prices, through the same orders API.

## 4. Non-goals for the first release

These exist on the website or in later ideas. They are not required to ship version 1.

- Blog
- The promotional tablet landing pages and their thank-you flows
- The browser game at `/trace`
- Admin tools
- A second catalogue or a separate mobile-only inventory
- In-app chat other than a handoff to the existing WhatsApp number
- Push-notification campaigns (the app may request permission later; campaigns are out of this release)
- Syncing the on-device cart with the website cart

## 5. Users

### 5.1 Primary customer

Lives in Lagos or orders into Nigeria. Knows Computer Village, or was sent by someone who does. Wants a named brand (a Logitech mouse, a SanDisk drive, an Anker charger) and wants to know it is genuine and under warranty. Often pays by bank transfer. Will message the store on WhatsApp if anything is unclear. May also walk into No 3 Adepele Street.

### 5.2 Guest buyer

Will purchase once without registering. Must still receive an order number and a way to track the order with email plus that number.

### 5.3 Returning customer

Has an account (username, email, password). Expects sign-in, a shorter checkout, and a place to see past orders when the API provides them. Can reset a forgotten password by email.

### 5.4 Store team

Does not use the app as a work tool. Feels the app when customers arrive with an order number, a transfer receipt on WhatsApp (`+234 702 638 4967`), or a question about hours and the Adepele Street address.

## 6. Release scope

### Version 1 — required

| Area | What ships |
|---|---|
| Home | Location, search, hero, categories, featured products, brand row |
| Catalogue | Categories, subcategories, brand shelves, product grid, search |
| Product | Images, price, compare-at price, stock, description, add to cart |
| Cart | Add, change quantity, remove, persist on the device, empty state |
| Checkout | Guest and signed-in; delivery or collect at Adepele Street; order breakdown (subtotal, tax, shipping, total) |
| Payment | Paystack, and bank transfer with copy and WhatsApp proof |
| Orders | Track with order number and email; signed-in order history; payment verification when returning from Paystack |
| Account | Register, sign in, sign out, forgot password. Password must be at least 8 characters, stated on the register screen |
| Store | Address, hours, call, directions, WhatsApp |
| Trust | Warranty, returns, privacy, and terms as readable pages |
| Appearance | Light and dark, matching the website, with a control in the app |
| Quality | Loading, empty, offline, and error states on every shopping screen |

### Version 1.1 — after the shop is stable

Wishlist saved on the device, flash sales and top sales as their own shelves, biometric unlock of an existing session, and a share sheet on a product.

## 7. Experience principles

- The first screen is the shop, not a tutorial.
- A customer can add to cart and reach checkout without an account. Account is offered, never required, until a signed-in-only action.
- Prices always show the naira symbol and use the currency returned by the API.
- Out-of-stock products stay visible and cannot be added.
- Transfer instructions use the same bank details as the website: Zenith Bank, account name **Alphacom investment company Nigeria**, account number **1011019407**.
- WhatsApp handoff uses `+234 702 638 4967` and includes the order number when one exists.
- Store hours match the website: Monday–Wednesday and Friday 9:00–18:00, Thursday 10:00–18:00, Saturday 10:00–16:00, Sunday closed.
- Checkout offers two ways to receive the order: delivery to an address, or collection at No 3 Adepele Street.
- A signed-in customer can open a list of their own orders. A guest can still track with an order number and email.
- The register screen states the password rule used on the website: at least 8 characters. If the API rejects a password, the screen shows that message.
- The app ships in light and dark. Light uses the warm stone ground. Dark follows the website: near-black ground, light text, burgundy accent. The customer can switch, and the app starts from the phone’s appearance setting.
- Design follows the Figma file **AlphaCom Mobile**: iPhone frames, burgundy accent, warm stone ground in light mode, serif headlines, small uppercase labels. Dark mode is part of version 1 even though the first Figma frames are light.

## 8. Information architecture

```
Home
├── Search
├── Category
│   └── Subcategory
├── Brand
├── Product
├── Cart
│   └── Checkout
│       ├── Delivery or collect at Adepele Street
│       ├── Paystack (in-app browser or system browser)
│       ├── Payment result
│       └── Bank transfer + WhatsApp
├── Track order
├── Account
│   ├── Sign in
│   ├── Create account
│   ├── Forgot password
│   └── My orders
├── Store
└── Policies
    ├── Warranty
    ├── Returns
    ├── Privacy
    └── Terms
```

Bottom navigation on shopping screens: **Home**, **Shop**, **Cart**, **Account**. Cart shows the item count. Checkout, product detail, payment, and policies are pushed above that bar, not extra tabs.

## 9. Business rules carried over from the website

These are already true in the API and the web client. The app must not invent different rules.

- Catalogue, prices, stock, and order totals come from the API. The app does not calculate tax or shipping itself. It asks `POST /api/v1/orders/breakdown` and displays `subtotal`, `tax`, `shipping`, and `total`.
- Guest checkout is `POST /api/v1/orders/checkout/guest` with `mode` of `paystack` or `transfer`, contact fields, line items (`product_id`, `quantity`), and a shipping address (`street`, `city`, `state`, `phone`).
- Signed-in checkout is `POST /api/v1/orders/checkout` with items and shipping address. The access token identifies the customer.
- Card payment returns `payment_url`, `reference`, `order_number`, and `amount`. The app opens the payment URL and then confirms with `GET /api/v1/orders/verify/{reference}`.
- Tracking is `POST /api/v1/orders/track` with `order_number` and `email`. The response includes status, payment status, total, timeline, items, and an estimated delivery when the API sends one.
- Sign-in is username and password against `POST /api/v1/users/login` (form-encoded, `grant_type=password`). The API returns an access token and a refresh token. Registration is username, email, and password at `POST /api/v1/users/register`.
- The cart on the website lives on the device (`localStorage`), not on the server. The app does the same with on-device storage. Quantity increments when the same product is added again.
- A product line in the cart stores id, name, price, image, brand, category, and quantity.

## 10. User stories

Stories use this form.

> As a **role**, I want **behaviour**, so that **outcome**.

Acceptance criteria are the conditions that make the story done. Priority is **Must** (version 1) or **Should** (version 1.1).

### Epic A — Arrive and browse

#### A1. Open the shop

**Must.** As a customer, I want the app to open on the shop, so that I can start looking without an account or an introduction.

- The first screen shows the ALPHACOM wordmark, Computer Village / Lagos, a search field, a primary message, categories, and featured products.
- Featured products show name, brand, image, and price in naira.
- A product that is out of stock is marked and is not sold as available.
- If the catalogue request fails, the screen explains that and offers a retry. It does not show a blank page.
- While data loads, the layout holds its shape (skeletons or equivalent), so the screen does not jump.

#### A2. Search the catalogue

**Must.** As a customer, I want to search by product or brand name, so that I can reach a known item without walking the categories.

- Search starts after two characters, matching the website.
- Results update as the query changes, and a short delay avoids a request on every keystroke.
- Each result shows image, name, brand, and price, and opens the product.
- An empty result states that nothing matched and keeps the query visible so it can be edited.
- Underscores and hyphens are treated as the same mark, consistent with website search.

#### A3. Browse a category

**Must.** As a customer, I want to open a category and its subcategories, so that I can narrow a wide catalogue.

- Categories come from the API, including product counts.
- Opening a category shows its products and its subcategories.
- Opening a subcategory shows that subcategory’s products.
- A category with no products says so, and still shows subcategories when they exist.

#### A4. Shop by brand

**Must.** As a customer, I want a brand shelf for the houses AlphaCom stocks, so that I can stay inside Logitech, Anker, SanDisk, Aicon, or Micropack.

- Home exposes those brands.
- A brand screen lists that brand’s products from the catalogue.
- A brand with no current products says so, rather than showing other brands’ goods.

#### A5. Read a product

**Must.** As a customer, I want the full product, so that I can judge price, stock, and what I am buying before I commit.

- The screen shows the image gallery, name, brand, price, original price and discount when the API sends them, stock status, and description.
- Out-of-stock blocks Add to cart and says the item is unavailable.
- In-stock Add to cart adds one unit and confirms it, with a path to the cart.
- The price on the product matches the price later shown in the cart for that add.

#### A6. See a promotion shelf

**Should.** As a customer, I want flash sales and top sales when the store is running them, so that I can see what is moving without hunting.

- Each shelf is a list of real catalogue products, with the same product screen as everywhere else.
- A shelf with no items is omitted, not shown empty.

### Epic B — Cart

#### B1. Build a cart

**Must.** As a customer, I want to collect products before I pay, so that I can buy more than one thing in a single order.

- Add to cart from a product creates a line or increases quantity if that product is already in the cart.
- The cart shows each line’s image, name, brand, unit price, quantity, and line total.
- The cart shows item count and goods total.
- The tab icon shows the item count when the cart is not empty.

#### B2. Edit the cart

**Must.** As a customer, I want to change quantities or remove a line, so that the order matches what I mean to buy.

- Increasing and decreasing quantity updates the line and the totals immediately.
- Decreasing at quantity 1 removes the line, or a separate remove control does. Either way, the line can leave the cart in one clear action.
- Removing the last line shows an empty cart with a way back to the shop.
- The cart is still there after the app is closed and opened again.

#### B3. Empty cart

**Must.** As a customer, I want a clear empty state, so that I know I have not started an order.

- An empty cart does not show a checkout button.
- It offers a single action back to Home or Shop.

### Epic C — Checkout and payment

#### C1. Review the real total

**Must.** As a customer, I want the total from the store, including delivery and tax, so that I am not surprised on the payment step.

- Before payment, the app sends the cart lines to the breakdown endpoint.
- The screen shows each line, subtotal, tax, shipping, and total from that response.
- If the breakdown fails, checkout does not invent a total. It shows the error and lets the customer retry.

#### C2. Check out as a guest

**Must.** As a guest, I want to place an order with my name, email, phone, and delivery address, so that I can buy without registering.

- The customer chooses delivery or collection before the address.
- Delivery requires street, city, and state. Collection uses the store address, No 3 Adepele Street, off Medical Road, Computer Village, Ikeja, Lagos, and does not ask for a street. The order notes record “Collect at store”.
- Required for both: name, email, and phone. Notes stay optional.
- Email and phone are validated before the order is sent. A Nigerian phone number is accepted in local and international form.
- The customer chooses Paystack or bank transfer before the order is created.
- On success, the app shows the order number and continues into the chosen payment path.
- The cart is cleared only after the order is accepted by the API. A failed request leaves the cart intact.

#### C3. Check out while signed in

**Must.** As a signed-in customer, I want checkout to use my account, so that I do not retype who I am.

- Name and email are taken from the account when the API has them.
- The customer still confirms phone, and chooses delivery or collection the same way a guest does.
- The order is created with the authenticated checkout endpoint, not the guest endpoint.
- If the session has expired, the app asks the customer to sign in again and then returns them to checkout with the cart still intact.

#### C4. Pay with Paystack

**Must.** As a customer who chose card, I want to pay through Paystack and land back on a clear result, so that I know whether the order was paid.

- The app opens the `payment_url` returned for the order.
- When control returns, the app verifies the `reference`.
- A successful verification shows the order number, amount, and payment status, and a way to track the order.
- A failed or abandoned payment shows that the order exists and is unpaid, and offers retry. It does not tell the customer the order was paid.
- Closing the payment sheet without paying is treated as unpaid, not as success.

#### C5. Pay by bank transfer

**Must.** As a customer who pays by transfer, I want the account details and a way to send proof, so that the store can match my payment to my order.

- The screen shows bank name Zenith Bank, account name Alphacom investment company Nigeria, account number 1011019407, the amount, and the order number.
- The account number can be copied in one tap, with a confirmation that it copied.
- WhatsApp opens to `+234 702 638 4967` with a message that includes the amount and the order number, asking the store to receive proof of payment.
- The screen states that the order is placed and awaiting confirmation of transfer. It does not mark the order paid.

#### C6. Leave checkout and come back

**Must.** As a customer, I want the address I already typed to survive if I leave checkout, so that a phone call or a comparison trip does not make me start again.

- Name, contact, and address stay on the device until the order succeeds or the customer clears them.
- They are not sent to the server until the customer places the order.

### Epic D — Orders

#### D1. Track an order

**Must.** As a customer, I want to track with my order number and email, so that I can see status without signing in.

- Both fields are required. The email is the one used at checkout.
- A match shows order number, status, payment status, total, items, timeline, and estimated delivery when the API includes it.
- A tracking number is shown when the API includes one.
- A mismatch or unknown order says the details do not match, and does not reveal whether the order number exists on its own.
- The form can be opened from the success screen with the order number already filled.

#### D2. See payment status after Paystack

**Must.** As a customer returning from Paystack, I want the verified status, so that I do not have to guess from the bank SMS alone.

- Verification runs once for the reference on the return route.
- The result distinguishes paid from unpaid.
- A network failure during verification offers retry and does not claim success.

#### D3. See my orders

**Must.** As a signed-in customer, I want a list of my orders, so that I do not have to remember an order number.

- The account screen lists that customer’s orders: order number, date when the API sends one, status, payment status, and total.
- Opening a row shows the same detail as tracking: items, timeline, and estimated delivery when the API includes them.
- An account with no orders says so and offers a way into the shop.
- Guests do not see this list. They still track with order number and email.
- The list is loaded from the signed-in customer’s orders on the API. It is not typed in by hand and it is not limited to the orders placed on this phone.

### Epic E — Account

#### E1. Create an account

**Must.** As a new customer, I want to register with a username, email, and password, so that later orders can sit on my account.

- All three fields are required. Email must be a valid address.
- The register screen states the rule before the customer submits: the password must be at least 8 characters, the same rule as the website. Confirmation must match.
- If the API rejects the password, the screen shows the API’s message.
- Success signs the customer in, or takes them to sign-in if the API does not return a session. The cart is kept either way.
- An email or username already in use is explained in plain language.

#### E2. Sign in

**Must.** As a returning customer, I want to sign in with my username and password, so that checkout and my account recognise me.

- Failed credentials show a single clear error. The password is not echoed.
- Success stores the access token and refresh token securely on the device, not in a place other apps can read casually.
- The customer lands where they were (checkout, account, or home), not on a dead end.

#### E3. Stay signed in

**Must.** As a signed-in customer, I want the app to refresh my session, so that I am not asked to log in on every launch.

- An expired access token is refreshed with the refresh token before the customer sees a failure.
- If refresh fails, the app signs them out locally and asks them to sign in again. The cart remains.

#### E4. Sign out

**Must.** As a signed-in customer, I want to sign out, so that a shared phone does not keep my account.

- Sign-out removes tokens from the device.
- The cart remains on the device. Signing out does not delete someone else’s goods.

#### E5. Reset a password

**Must.** As a customer who forgot a password, I want a reset email, so that I can get back in without the store resetting it by hand.

- The customer submits the account email.
- The screen confirms that a message will be sent if the account exists, without revealing whether the email is registered.
- The reset itself continues through the link in that email, then a new password and confirmation, matching the website’s reset contract.

### Epic F — Store and trust

#### F1. Visit or call the store

**Must.** As a customer, I want the Ikeja store’s address, hours, phone, and a map direction, so that I can pick up, ask, or walk in.

- Address: No 3 Adepele Street, off Medical Road, Computer Village, Ikeja, Lagos.
- Both phone numbers are tappable: `+234 702 638 4967` and `+234 813 733 1005`.
- Email `alphacomonline@gmail.com` opens a mail draft.
- Directions open Apple Maps or Google Maps at that address.
- Hours match section 7, including Sunday closed.
- Services listed on the website are listed here: in-store pickup, tech support, product consultation, warranty service, returns and exchange.

#### F2. Reach the store on WhatsApp

**Must.** As a customer, I want WhatsApp from the app, so that I can ask a question the way I already talk to the store.

- A persistent entry opens WhatsApp to `+234 702 638 4967`.
- From a product, the draft message names the product.
- From a transfer, the draft message names the order and the amount.

#### F3. Read the policies

**Must.** As a customer, I want warranty, returns, privacy, and terms in the app, so that I can check them before I pay.

- Each policy is a readable screen, with the same substance as the website page.
- Checkout links to them without losing the form.

### Epic G — Quality on a phone

#### G1. Use the app on a poor connection

**Must.** As a customer on mobile data in Lagos, I want failures to be obvious and recoverable, so that a timeout does not look like an empty shop.

- Every list and the product screen has a loading state, an empty state, and an error state with retry.
- Buttons that place an order or pay disable while the request is in flight, so a double tap cannot create two orders.
- Prices never show as a blank or as a raw API error.

#### G2. Use it one-handed

**Must.** As a customer, I want the main actions in reach, so that checkout works on a phone held in one hand.

- Add to cart, quantity, checkout, and place order sit in the lower portion of the screen.
- Type size and tap targets meet common mobile guidelines (targets at least 44 points).
- The app respects the system text-size setting without clipping prices or the primary button.

#### G3. Look like AlphaCom

**Must.** As a customer who knows the website, I want the app to be the same shop, so that I trust it is not a different seller.

- Burgundy `#8E1B2C`, charcoal text, naira prices, and the ALPHACOM wordmark match the Figma file.
- Light mode uses the warm stone background `#F6F4F1`. Dark mode uses a near-black ground and light text, with the same burgundy accent, matching the website.
- A control switches light and dark. On first launch the app follows the phone’s appearance. The choice is remembered.
- Product photography is the catalogue image, not a decorative substitute, whenever the API provides one.
- There is no second logo, no other accent colour used as a brand colour, and no marketplace chrome (stars from other sellers, sponsored slots).

## 11. Primary flows

### 11.1 Guest buys with a card

1. Open Home, search or open a category, open a product.
2. Add to cart. Adjust quantity.
3. Open checkout. Enter name, email, phone, and Lagos address.
4. Choose Paystack. Place the order.
5. Complete Paystack. Return to the app.
6. See a verified paid result and the order number.
7. Track later with that number and the same email.

### 11.2 Guest pays by transfer

1. Same path through the cart.
2. Choose bank transfer and place the order.
3. Copy the Zenith account number. Transfer the stated amount.
4. Open WhatsApp. The message already names the order number and the amount. Attach the receipt.
5. The order stays awaiting payment until the store confirms it. Tracking shows that payment status.

### 11.3 Signed-in customer returns

1. Sign in with username and password.
2. Cart from the device is still there.
3. Checkout skips re-entering identity. The customer chooses delivery or collection at Adepele Street.
4. Pay by either method.
5. Open My orders and see that order in the list.
6. Switch between light and dark. The choice stays after the app is closed.
7. Sign out on a shared phone. Tokens are gone. Cart remains.

## 12. Screen list

The Figma file is the visual source. This is the screen inventory the build must cover.

| Screen | Story |
|---|---|
| Home | A1, A4, A6 |
| Search | A2 |
| Shop / category / subcategory | A3 |
| Brand | A4 |
| Product | A5, F2 |
| Cart | B1, B2, B3 |
| Checkout | C1, C2, C3, C6, F3 |
| Paystack handoff and result | C4, D2 |
| Bank transfer | C5, F2 |
| Track order | D1 |
| My orders | D3 |
| Sign in, register, forgot password | E1, E2, E5 |
| Account | E3, E4, D1, D3, G3 |
| Store | F1, F2 |
| Warranty, returns, privacy, terms | F3 |

## 13. How it is built

| Choice | Decision |
|---|---|
| App | Expo (React Native), TypeScript |
| Why not a second language | The website is already React and TypeScript. API types, request shapes, and validation can be shared. Screens are new. |
| Data | TanStack Query against the existing API |
| Session | Access and refresh tokens in secure storage |
| Cart and checkout draft | On-device storage, same fields as the website |
| Forms | The same field rules as checkout and auth on the web |
| iOS | Xcode 26, iPhone simulator |
| Android | Existing SDK, `Medium_Phone_API_36.1` and `Pixel_6` emulators |
| Distribution | EAS Build when the first release is ready for TestFlight and an internal Play track |

The app does not add a new backend and does not invent prices, stock, or totals. Signed-in order history reads that customer’s orders from the API. A row is not shown unless the API returned it.

Environment:

| Name | Use |
|---|---|
| API base URL | `https://api.alphacomonline.com` in production |

One base URL is used everywhere. The website currently also tolerates a second variable; the app should not repeat that split.

## 14. Non-functional requirements

- Cold start to an interactive Home on a mid-range Android phone, on a normal 4G connection, within a few seconds. The catalogue may still be loading; the frame of the screen is up.
- Product images are sized for a phone, not downloaded at desktop dimensions.
- Tokens are not written to logs.
- Payment URLs are opened only when they come from the checkout response.
- The app declares a privacy summary that matches what it stores: account tokens, cart, checkout draft, and the requests it sends to the AlphaCom API and to Paystack.
- VoiceOver and TalkBack can reach search, add to cart, checkout fields, and place order. Images that are products have names.

## 15. Acceptance of the release

Version 1 is accepted when a person who is not the developer can, on both iOS and Android:

1. Find a real in-stock product from the live catalogue and add it to the cart.
2. Place a guest order and reach Paystack, then see a verified result on return.
3. Place a guest order by transfer, copy the Zenith account number, and open WhatsApp with the order number in the message.
4. Track that order with the order number and email.
5. Register, sign in, sign out, and request a password reset.
6. Open the store card and start a phone call or directions to Adepele Street.
7. Kill the app mid-cart and find the same cart on the next launch.
8. See a readable error, not a crash, when the phone is offline on Home and on checkout.
9. Choose collection at Adepele Street and place the order without typing a delivery street.
10. Sign in and see that customer’s orders, then open one.
11. Register with a password shorter than 8 characters and be stopped, with the rule visible on the screen.
12. Switch to dark mode and find the same shop, readable, after relaunching the app.

## 16. Document history

| Version | Date | Note |
|---|---|---|
| 1.0 | 4 December 2026 | First specification for the Expo app, written from the live website, its API client, and the AlphaCom Mobile Figma file. |
| 1.0 revised | 4 December 2026 | Signed-in order history, collection at Adepele Street, the 8-character password rule, and dark mode are part of the first release. |

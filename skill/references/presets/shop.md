# Preset: shop

E-commerce: catalogs, product pages, cart and checkout.

## Users and goal

- Shoppers browse or search, compare products, and buy.
- They want clear prices, real photos, stock and delivery facts, and a
  checkout with no surprises.
- Every extra step or hidden cost in checkout loses orders.

## Layout and navigation

- Header: logo, search (wide, always visible on desktop), categories,
  account, cart with item count. On phones: search under the header, menu
  button for categories.
- Catalog: filters in a left column (240 to 280 px) on desktop, in a bottom
  sheet or drawer on phones. Sort select and result count above the grid.
- Product grid: 2 columns on phones, 3 to 4 on desktop. Image, name, price,
  rating if real. The whole tile is one link.
- Product page: image gallery left, buying box right (name, price, options,
  quantity, add to cart, delivery). Details and reviews below.
- Checkout: its own simple layout. Hide the main nav. Show the order summary
  beside the form (below it on phones).
- Breadcrumbs on catalog and product pages.

## Density and type scale

- Base size 16 px. Line height 1.5.
- Scale steps: 12, 14, 16, 20, 24, 32 px. Price at 20 to 24 px, bold.
- Spacing scale 4, 8, 16, 24, 32, 48 px. Grid gap 16 to 24 px.
- Touch targets 48 px on product options, quantity and add to cart.

## Color

- Neutral surfaces so product photos carry the color.
- One brand color from the project for the primary action (add to cart,
  pay) and links.
- Semantic colors for stock and errors: "In stock", "Only 2 left",
  "Out of stock", always as text.
- Sale prices: show the old price struck through and the new price with a
  text label, not color only.
- Meet WCAG 2.2 AA for all text, also prices on images.

## Key screens

- **Catalog.** Filter groups with counts [`mat-checkbox`, `mat-chip-listbox`],
  sort [`mat-select`], active filters with "Clear all", "Load more" or
  pagination with the page in the URL.
- **Product.** Gallery with thumbnails and zoom, option pickers as visible
  buttons or radio groups [`mat-button-toggle-group`, `mat-radio-group`],
  quantity, primary "Add to cart", delivery and returns facts, reviews.
- **Cart.** Line items with image, options, quantity, remove. Subtotal,
  shipping estimate, total. One primary "Check out".
- **Checkout.** Steps: contact, delivery, payment, review [`mat-stepper`, or
  separate routes]. Guest checkout. Address lookup. Errors at the field.
  Final "Place order" shows the total to pay.
- **Order confirmation.** Order number, summary, delivery date, email sent.
- Product images: `NgOptimizedImage` with fixed aspect ratio to stop layout
  shift. Real `alt` text.

## Real-world references

Study these for the pattern, not the brand:
- Shopify Polaris and Shopify checkout: checkout steps and order summary.
- Baymard Institute research: product list, product page and checkout UX.
- Large retailers with mature search and filters (for example IKEA, John
  Lewis, Zalando): filter panels, product pages.
- Material 3: chips, bottom sheets, steppers.

## Do not

- Do not hide shipping cost or taxes until the last step.
- Do not force account creation before checkout.
- Do not use hover-lift or scale on product tiles.
- Do not show fake reviews, fake ratings or fake "12 people are viewing".
- Do not use countdown timers that are not real.
- Do not put the cart or checkout in a modal dialog.
- Do not use color alone for stock or sale status.

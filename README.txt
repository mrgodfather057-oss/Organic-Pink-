ORGANIC PINK WEBSITE — ANDROID / ACODE / GITHUB PAGES

FILES
- index.html : website structure
- style.css  : responsive design
- script.js  : products, cart and WhatsApp order flow

BEFORE PUBLISHING
1. Open script.js in Acode.
2. WhatsApp number is currently set to 8801830720790. Change it in script.js if needed.
3. bKash number is currently set to 01830720790. It is not shown publicly by this template; share payment details with customers after confirming the order.
   Current checkout asks customers to wait for your confirmation before payment.
4. Edit PRODUCTS in script.js:
   - Confirm each product is currently available.
   - Replace price: null with your actual selling price, or keep null for "Price on request".
   - Replace descriptions/images as needed. Product photos are remote demo images; replace them with your own authorized product photos.
5. Test the order flow on your phone. Submit a test order to your own WhatsApp number.

ORDER / PAYMENT FLOW
- Customer adds products to bag and submits name, phone and address.
- Website opens WhatsApp with the order details.
- You confirm stock, delivery fee and final amount.
- Customer pays using bKash only after your confirmation.
- You manually verify payment in your bKash account before confirming dispatch.

IMPORTANT LIMITATION
This is a static GitHub Pages website. It does not automatically verify bKash payments, store orders in a database, or send orders to an admin dashboard. Never put bKash API secrets, passwords or OTPs in these files. For automated bKash checkout and order management, a secure backend and approved merchant integration are required.

PUBLISH WITH GITHUB PAGES
1. Create a PUBLIC repository on GitHub.
2. Upload index.html, style.css and script.js to the repository root.
3. Repository Settings > Pages.
4. Source: Deploy from a branch.
5. Branch: main ; Folder: / (root) ; Save.
6. Wait for GitHub Pages to publish, then open the displayed site URL.

MOBILE TEST
Open index.html in Acode preview. Test navigation, search, category filters, cart and WhatsApp checkout.

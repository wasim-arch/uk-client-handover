# UK client handover

This JavaScript template creates an agency planning sheet for a new standard .com with one to five independent 15 GB inboxes.

* Use the semantic HTML in index.html, print and screen rules in style.css, UI state in main.js and the read-only supplier adapter in quote.js. Vite is the only development dependency.
* Request a price only on the user's explicit action. Send only the inbox count and fixed builder label. Keep credentials, referrers, identifiers, tracking and client input out of requests. Do not automatically call the API on visits.
* Keep prices in integer pence until display. Show the supplier, date, first year, renewal terms, two-year estimate and pre-launch limitations. If the response changes or fails, hide totals and offer the pinned supplier link. Render external data as text.
* Keep the checklist separate from verified results. No domain lookup, DNS changes, mailbox creation, ordering or payment. The printed sheet must retain the limitations and omit controls.
* Run npm test and npm run build after changes. Tests use synthetic responses.

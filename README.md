# UK domain and email handover

A printable planning sheet for agencies handing over a website to a UK business. It covers a **new** standard .com with one to five separate 15 GB inboxes. For a domain the client already owns, skip this estimate.

## Run

Import this folder as an app in Dyad, or use Node.js 22.12+ with npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Choose the mailbox count and click **Get estimate**. Use **Print / save PDF** to share the plan and blank checks. You can print the checklist without fetching a price. Use your browser's print command if the preview blocks the print dialog.

Run `npm test` for offline checks and `npm run build` for a static build in `dist/`. No server keys or runtime dependencies. Keep this on your own device or behind your own access controls. Publishing the static build does not provide authentication.

## Data and scope

The estimate button requests a public JSON file at `https://dot-and-inbox.wasimt.chatgpt.site/api/v1/quotes/{n}.json?via=builder`. Only the selected count and fixed source label are supplied by the app. The host can observe ordinary HTTP metadata. The supplier brief opens separately if selected. No client identifiers, cookies, local storage or analytics scripts are used by the template.

Dot & Inbox supplies a non-binding pre-launch estimate. Orders are closed. No availability, email or DNS checks are performed. Confirm the final price and terms separately. Renewal needs new approval. A changed offer or unavailable service hides prices. Do not treat a printed plan as evidence of setup.

MIT licensed. Retain LICENSE when redistributing.

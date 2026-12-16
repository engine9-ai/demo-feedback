# demo-feedback

A plain HTML website with Folio's **Report a problem** button, at **https://demo-feedback.engine9.io**.

It shows that any site can send bug reports to Folio with one script tag: no engine9 core, no build step, no server
code and no keys. The site is the Department of Second Opinions, a made-up government department that solicits
feedback but can never reach a consensus. Its four pages (Home, Our Departments, Findings & Opinions, Have Your Say)
have a few imperfections left in on purpose and not labelled, so there is something to report: misspellings (the
award on Home, the footer's department name), a crooked picture on top of its text, a broken photo and unfilled
placeholders in the Minister's message, impossible dates, a pink Comic Sans heading, repeated reference numbers, an
upside-down office, a missing third office, an empty chair as "Our Director of Decisions", a chart with a fifth
quarter that adds up to 124%, figures that contradict each other, a huge gap, a "Pending Approval" button that never
approves, an unreadable accessibility notice and a long-winded paragraph about brevity.

The cookie notice and Instant Second Opinion are jokes too: the site sets no cookies and sends nothing typed there.

## What makes the button work

- **One tag on every page**, before `</body>`:
  ```html
  <script src="https://folio.engine9.io/embed/feedback.js" data-site="fbs-xxxxxxxx" data-label="Have your say" async></script>
  ```
  `data-label` renames the button. The calls to action on Have Your Say (and a few elsewhere, marked
  `data-open-feedback`) press that button from `public/site.js`, because the embed has no API to open its panel.
- **The site's Content-Security-Policy** (`public/_headers`) allows `https://folio.engine9.io` in `script-src` and
  `frame-src`. Nothing else is needed.

Everything else happens in Folio: people sign in there with one click on Log in with Google in the panel (the tab goes
through Delegate and comes back to the page), Folio checks they have access to the site's folder,
and each report becomes a new folio there. The site never sees who signed in or what they wrote.

## Setting it up

An agent connected to Folio with admin permission does all of it (Folio skill `site-reports`):

1. Create the folder the reports go into (Folio `create_folder`), e.g. `test/Feedback demo`.
2. Register the site (Folio `add_report_site`): address `https://demo-feedback.engine9.io`, that folder.
3. Put the site id it returns into every page: `npm run set-site fbs-xxxxxxxx`, commit and push.
4. Share the folder at level `client` with each tester (Folio `set_access`).
5. Deploy: `npm install`, then `npm run deploy` (Cloudflare Workers static assets; the custom domain is in
   `wrangler.jsonc`).

The only step for a person is signing in when they send a report.

## Files

- `public/*.html`: the pages. Each has the same header, footer and Folio tag; there is no template.
- `public/styles.css`, `public/site.js` (opens the feedback panel from calls to action, and runs the jokes), `public/*.svg` (the crest
  and illustrations).
- `public/_redirects`: the old garden pages (`/plots`, `/events`) go to their nearest replacements.
- `public/_headers`: the security headers, including the Content-Security-Policy.
- `wrangler.jsonc`: static files only, no Worker code.

To try it locally: `npm run dev` serves it at http://localhost:8787. The button works there only if the site is
also registered in Folio with the address `http://localhost:8787`.

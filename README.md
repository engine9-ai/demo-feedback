# demo-feedback

A plain HTML website with Folio's **review tool**, at **https://demo-feedback.engine9.io**.

It shows that any site can be reviewed in Folio with one script tag: no engine9 core, no build step, no server
code and no keys. The site is the Department of Second Opinions, a made-up government department that solicits
feedback but can never reach a consensus. Its four pages (Home, Our Departments, Findings & Opinions, Have Your Say)
have a few imperfections left in on purpose and not labelled, so there is something to report: misspellings (the
award on Home, the footer's department name), a crooked picture on top of its text, a broken photo and unfilled
placeholders in the Minister's message, impossible dates, a pink Comic Sans heading, repeated reference numbers, an
upside-down office, a missing third office, an empty chair as "Our Director of Decisions", a chart with a fifth
quarter that adds up to 124%, figures that contradict each other, a huge gap, a "Pending Approval" button that never
approves, an unreadable accessibility notice and a long-winded paragraph about brevity.

The cookie notice and Instant Second Opinion are jokes too: the site sets no cookies and sends nothing typed there.

## What makes the review tool work

- **One tag on every page**, before `</body>`:
  ```html
  <script src="https://folio.engine9.io/embed/review.js" data-site="fbs-xxxxxxxx" data-start="always" async></script>
  ```
  `data-start="always"` shows the review bar on every page to every visitor, so nobody has to know how to start a
  review. A live site leaves it out: then the bar appears only once a review starts, from a page opened with
  `?folio_review` or a review link Folio makes for a named reviewer. The calls to action on Have Your Say (and a few
  elsewhere, marked `data-open-feedback`) still open their page with `?folio_review` (`public/site.js`), so they work
  either way.
- **The site's Content-Security-Policy** (`public/_headers`) allows `https://folio.engine9.io` in `script-src` and
  `connect-src`, and `https://delegate.network` plus `'unsafe-inline'` styles for the Login widget. Nothing else.

Then a bar at the bottom of the page offers **What do you think?** (Love it, Not sure, Not for me) and **Comment**
(click the element a comment is about). Reviewers log in with the standard engine9 Login widget on the bar (the tab
goes through Delegate to Google and back). Folio checks who they are and that they may review, and each comment
becomes a new folio, with the element it is about; numbered pins show where. The page only holds a review token that
can file comments for this site as that reviewer, never a Folio sign-in.

## Setting it up

An agent connected to Folio with admin permission does all of it (Folio skill `site-reports`):

1. Create the folder the reports go into (Folio `create_folder`), e.g. `test/Feedback demo`.
2. Register the site (Folio `add_report_site`): address `https://demo-feedback.engine9.io`, that folder.
3. Put the site id it returns into every page: `npm run set-site fbs-xxxxxxxx`, commit and push.
4. Let testers in: share the folder at level `client` with each (Folio `set_access`) and send them
   https://demo-feedback.engine9.io/?folio_review, or make each a review link (Folio `make_review_link`) and send that.
5. Deploy: `npm install`, then `npm run deploy` (Cloudflare Workers static assets; the custom domain is in
   `wrangler.jsonc`).

The only step for a person is logging in on the bar.

## Files

- `public/*.html`: the pages. Each has the same header, footer and Folio tag; there is no template.
- `public/styles.css`, `public/site.js` (starts a review from calls to action, and runs the jokes), `public/*.svg` (the crest
  and illustrations).
- `public/_redirects`: the old garden pages (`/plots`, `/events`) go to their nearest replacements.
- `public/_headers`: the security headers, including the Content-Security-Policy.
- `wrangler.jsonc`: static files only, no Worker code.

To try it locally: `npm run dev` serves it at http://localhost:8787. The review tool works there only if the site is
also registered in Folio with the address `http://localhost:8787`.

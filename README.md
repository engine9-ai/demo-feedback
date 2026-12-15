# demo-feedback

A plain HTML website with Folio's **Report a problem** button, at **https://demo-feedback.engine9.io**.

It shows that any site can send bug reports to Folio with one script tag: no engine9 core, no build step, no server
code and no keys. The site is a made-up community garden with four pages and a few problems left in on purpose (see
`public/about-this-demo.html`), so there is something to report.

## What makes the button work

- **One tag on every page**, before `</body>`:
  ```html
  <script src="https://folio.engine9.io/embed/feedback.js" data-site="fbs-xxxxxxxx" async></script>
  ```
- **The site's Content-Security-Policy** (`public/_headers`) allows `https://folio.engine9.io` in `script-src` and
  `frame-src`. Nothing else is needed.

Everything else happens in Folio: people sign in there (Delegate), Folio checks they have access to the site's folder,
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
- `public/styles.css`, `public/site.js` (the plot form, with its planted problem), `public/*.svg` (images).
- `public/_headers`: the security headers, including the Content-Security-Policy.
- `wrangler.jsonc`: static files only, no Worker code.

To try it locally: `npm run dev` serves it at http://localhost:8787. The button works there only if the site is
also registered in Folio with the address `http://localhost:8787`.

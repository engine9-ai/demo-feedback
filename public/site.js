// Calls to action that open Folio's feedback panel. Folio's embed has no API to open it, so these press the
// button the embed adds to the end of <body>. If it has not loaded yet, a link just goes where it points and a
// button says so in the nearest status line.
const folioButton = () => [...document.querySelectorAll('body > button[aria-haspopup="dialog"]')].pop();

document.addEventListener('click', (event) => {
  const cta = event.target.closest('[data-open-feedback]');
  if (!cta) return;
  const button = folioButton();
  if (button) {
    event.preventDefault();
    button.click();
    return;
  }
  const status = document.getElementById('say-status');
  if (cta.tagName === 'BUTTON' && status) {
    status.textContent = 'The feedback tool has not loaded yet. Please try again in a moment.';
  }
});

// Instant Second Opinion (Home). Runs entirely in the page: nothing typed is sent or stored.
const rulings = [
  (d) => `“${d}” was reviewed by two specialists. One laughed. The other has asked to be moved.`,
  (d) => `“${d}”? At your age?`,
  (d) => `We showed “${d}” to your mother. She isn’t angry.`,
  (d) => `Approved. Sorry, wrong form. “${d}” is absolutely out of the question.`,
  (d) => `Legal has asked us to describe “${d}” as “brave”.`,
  (d) => `“${d}” is exactly what the last one said. We still get letters from the family.`,
  (d) => `We have no objection to “${d}”, and would like you to think about why.`,
  (d) => `We gave “${d}” our full attention for almost four seconds. No.`,
  (d) => `Have you considered the opposite of “${d}”? Everyone who loves you has.`,
];
let ruling = Math.floor(Math.random() * rulings.length);
document.getElementById('instant-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const decision = document.getElementById('decision').value.trim();
  document.getElementById('ruling').textContent = decision
    ? rulings[ruling++ % rulings.length](decision)
    : 'You have decided nothing. You may have a future here.';
  event.currentTarget.querySelector('button').textContent = 'Appeal';
});

// The Pending Approval button (Findings) never approves anything, and grows tired of being asked.
const pendingLabels = ['Still Pending', 'Pending Harder', 'Please Stop', 'Gary Has Been Told', 'Denied', 'Pending Approval'];
let pendingClicks = 0;
document.getElementById('pending')?.addEventListener('click', (event) => {
  event.currentTarget.textContent = pendingLabels[pendingClicks++ % pendingLabels.length];
});

// The cookie notice. The site sets no cookies; the notice only remembers, for this tab, that it was closed.
// Decline argues twice, then gives in.
const consent = document.getElementById('consent');
const objections = ['Your refusal has been noted and overruled.', 'Are you sure? Gary baked them himself.'];
const closed = () => { try { return sessionStorage.getItem('consent') === 'closed'; } catch { return false; } };
if (consent && !closed()) {
  let refusals = 0;
  consent.hidden = false;
  consent.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-consent]')?.dataset.consent;
    if (!choice) return;
    if (choice === 'decline' && refusals < objections.length) {
      document.getElementById('consent-text').textContent = objections[refusals++];
      event.target.textContent = refusals === 1 ? 'Decline Again' : 'Decline, Firmly';
      return;
    }
    consent.hidden = true;
    try { sessionStorage.setItem('consent', 'closed'); } catch { /* storage is blocked: it comes back next page */ }
  });
}

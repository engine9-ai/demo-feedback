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
